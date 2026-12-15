package scan

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/config"
	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

func (m *Manager) verifyEgress(ctx context.Context, scan model.Scan, candidates []candidate, results []model.NodeResult) *model.ScanWarning {
	scan.Request.VerifyAllEgress = true
	return m.verifyScanEgress(ctx, scan, candidates, results, "", config.ProbeProfile{}, nil)
}

func egressScope(req model.ScanRequest, profile config.ProbeProfile, current string, minRate float64, results []model.NodeResult) []*model.NodeResult {
	all := req.Mode != "stable" || profile.RequireRegion || req.VerifyAllEgress
	explicit := make(map[string]bool, len(req.Nodes))
	for _, name := range req.Nodes {
		explicit[name] = true
	}
	pending := make([]*model.NodeResult, 0, len(results))
	for i := range results {
		r := &results[i]
		r.VerifiedRegion, r.EgressEvidenceSource = "", ""
		if !all && r.Name != current && !explicit[r.Name] && !successfulRefinement(r, minRate) {
			r.EgressError = "未进入本轮出口验证范围"
			continue
		}
		r.EgressError = probeSelectionMessage("probe_selector_unconfirmed")
		pending = append(pending, r)
	}
	return pending
}

func successfulRefinement(r *model.NodeResult, minRate float64) bool {
	if r.Stage != "refined" || r.SuccessRate < minRate || r.SuccessRate <= 0 {
		return false
	}
	// Staged probes append refinement samples after screening.
	for _, sample := range r.Samples[max(0, len(r.Samples)-r.RefinementSamples):] {
		if sample.Error == "" && sample.DelayMS > 0 {
			return true
		}
	}
	return false
}

func (m *Manager) verifyScanEgress(ctx context.Context, scan model.Scan, candidates []candidate, results []model.NodeResult, current string, profile config.ProbeProfile, progress func(done, total int)) (warning *model.ScanWarning) {
	cfg := m.currentConfig()
	pending := egressScope(scan.Request, profile, current, cfg.Scanner.MinSuccessRate, results)
	if progress == nil {
		progress = func(int, int) {}
	}
	next := 0
	defer func() {
		if errors.Is(context.Cause(ctx), errEarlySelection) {
			for _, r := range pending[next:] {
				r.EgressError = "已按手动选择结束可选出口验证"
			}
		}
	}()
	if len(pending) == 0 || ctx.Err() != nil {
		progress(0, 0)
		return nil
	}
	verification := cfg.EgressVerification
	proxyURL, err := url.Parse(verification.ProxyURL)
	if err != nil {
		for _, r := range pending {
			r.EgressError = "configured probe listener URL is invalid"
		}
		progress(0, 0)
		return nil
	}
	source := egressSourcePrimary
	var isolated *isolatedEgressCandidates
	if m.egressClient != nil {
		source = egressSourceIsolated
		isolated = newIsolatedEgressCandidates(scan.Request.TargetGroup, candidates)
	}
	session, pending, code := m.preflightEgress(ctx, verification.SelectorGroup, isolated, pending)
	if code != "" {
		for _, r := range pending {
			r.EgressError = probeSelectionMessage(code)
		}
		progress(0, 0)
		return nil
	}
	progress(0, len(pending))
	if ctx.Err() != nil {
		return nil
	}
	if len(pending) == 0 {
		return &model.ScanWarning{Code: "egress_no_match", Phase: "egress", Group: verification.SelectorGroup, Message: "独立探测核心没有匹配的候选节点，已跳过出口验证"}
	}
	defer func() { warning = session.restore("egress") }()
	httpClient := &http.Client{
		Timeout: time.Duration(cfg.Scanner.TimeoutMS+1000) * time.Millisecond,
		Transport: &http.Transport{
			DisableKeepAlives: true, Proxy: http.ProxyURL(proxyURL),
			DialContext: (&net.Dialer{Timeout: time.Duration(cfg.Scanner.TimeoutMS) * time.Millisecond}).DialContext,
		},
	}
	defer httpClient.CloseIdleConnections()
	verifyOne := func(result *model.NodeResult) bool {
		if code := session.selectCandidateWith(ctx, result.Name, isolated); code != "" {
			if errors.Is(context.Cause(ctx), errEarlySelection) {
				return false
			}
			result.EgressError = probeSelectionMessage(code)
			if code == "candidate_not_in_probe_selector" || code == "egress_identity_unconfirmed" {
				return true
			}
			return false
		}
		request, err := http.NewRequestWithContext(ctx, http.MethodGet, verification.TraceURL, nil)
		if err != nil {
			result.EgressError = "could not create egress probe request"
			return true
		}
		response, requestErr := httpClient.Do(request)
		var body []byte
		var readErr error
		if requestErr == nil {
			body, readErr = io.ReadAll(io.LimitReader(response.Body, 64<<10))
			response.Body.Close()
		}
		// Keep the region local until readback. A response with no usable
		// region needs only the ordinary selector check.
		region := ""
		if requestErr == nil && readErr == nil && response.StatusCode == http.StatusOK {
			for _, line := range strings.Split(string(body), "\n") {
				key, value, found := strings.Cut(line, "=")
				if found && key == "loc" && len(value) == 2 {
					region = strings.ToUpper(value)
				}
			}
		}
		postCheck := isolated
		if region == "" {
			postCheck = nil
		}
		if code := session.confirmCandidateWith(ctx, result.Name, postCheck); code != "" {
			if errors.Is(context.Cause(ctx), errEarlySelection) {
				return false
			}
			result.EgressError = probeSelectionMessage(code)
			if code == "egress_identity_unconfirmed" {
				return true
			}
			return false
		}
		if requestErr != nil {
			result.EgressError = "egress trace request failed"
			return true
		}
		if readErr != nil || response.StatusCode != http.StatusOK {
			result.EgressError = "egress trace response was not usable"
			return true
		}
		if region == "" {
			result.EgressError = "egress trace did not include a country code"
		} else {
			result.VerifiedRegion, result.EgressEvidenceSource, result.EgressError = region, source, ""
		}
		copy := *result
		m.publish(scan.ID, Event{Kind: "egress-verified", Message: "egress verification completed: " + result.Name, At: time.Now().UTC(), Result: &copy})
		return true
	}
	for next < len(pending) && ctx.Err() == nil {
		keepGoing := verifyOne(pending[next])
		if ctx.Err() != nil && pending[next].VerifiedRegion == "" {
			return nil
		}
		next++
		progress(next, len(pending))
		if !keepGoing {
			break
		}
	}
	return nil
}

// verifyStrict uses only the dedicated selector. Status/body evidence is
// committed after every response has passed a fresh Controller identity check.
func (m *Manager) verifyStrict(ctx context.Context, profile config.ProbeProfile, results []model.NodeResult, scanID string) (warning *model.ScanWarning) {
	if len(profile.StrictProbes) == 0 || len(results) == 0 {
		return nil
	}
	verification := m.currentConfig().Scanner.StrictVerification
	for i := range results {
		results[i].StrictChecks = nil
		results[i].StrictVerificationStatus = "probe_selector_unconfirmed"
		results[i].RestrictionStatus = "not_checked"
	}
	if !verification.Enabled {
		for i := range results {
			results[i].StrictVerificationStatus = "not_configured"
		}
		return nil
	}
	rankNodes(results)
	for i := verification.MaxCandidates; i < len(results); i++ {
		results[i].StrictVerificationStatus = "not_run_limit"
	}
	results = results[:min(len(results), verification.MaxCandidates)]
	proxyURL, err := url.Parse(verification.ProxyURL)
	if err != nil {
		for i := range results {
			results[i].StrictVerificationStatus = "probe_proxy_invalid"
		}
		return nil
	}
	session, code := m.beginProbeSelector(ctx, verification.SelectorGroup)
	if code != "" {
		for i := range results {
			results[i].StrictVerificationStatus = code
		}
		return nil
	}
	defer func() { warning = session.restore("strict") }()
	transport := &http.Transport{
		Proxy: http.ProxyURL(proxyURL), DisableKeepAlives: true,
		DialContext: (&net.Dialer{Timeout: time.Duration(m.currentConfig().Scanner.TimeoutMS) * time.Millisecond}).DialContext,
	}
	client := &http.Client{Timeout: time.Duration(m.currentConfig().Scanner.TimeoutMS+1000) * time.Millisecond, Transport: transport}
	defer transport.CloseIdleConnections()
	for i := range results {
		m.postProgress(scanID, "strict", i, len(results))
		result := &results[i]
		if ctx.Err() != nil {
			return nil
		}
		if code := session.selectCandidate(ctx, result.Name); code != "" {
			result.StrictVerificationStatus = code
			if code == "candidate_not_in_probe_selector" {
				continue
			}
			return nil
		}
		checks := make([]model.StrictCheck, 0, len(profile.StrictProbes))
		for _, probe := range profile.StrictProbes {
			if ctx.Err() != nil {
				return nil
			}
			// Every strict request gets a fresh pre-check, even after switch readback.
			if code := session.confirmCandidate(ctx, result.Name); code != "" {
				result.StrictVerificationStatus = code
				return nil
			}
			check := m.runStrictCheck(ctx, client, probe)
			if code := session.confirmCandidate(ctx, result.Name); code != "" {
				result.StrictVerificationStatus = code
				return nil
			}
			checks = append(checks, check)
		}
		result.StrictChecks = checks
		applyStrictOutcome(result)
		copy := *result
		m.publish(scanID, Event{Kind: "strict-verified", Message: "strict service verification completed: " + result.Name, At: time.Now().UTC(), Result: &copy})
	}
	m.postProgress(scanID, "strict", len(results), len(results))
	return nil
}

func (m *Manager) runStrictCheck(parent context.Context, client *http.Client, probe config.StrictProbe) model.StrictCheck {
	check := model.StrictCheck{Probe: probe.Name, ExpectedStatus: probe.ExpectedStatus, Status: "failed"}
	ctx, cancel := context.WithTimeout(parent, time.Duration(m.currentConfig().Scanner.TimeoutMS+500)*time.Millisecond)
	defer cancel()
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, probe.URL, nil)
	if err != nil {
		check.Error = "could not create strict probe request"
		return check
	}
	response, err := client.Do(request)
	if err != nil {
		check.Error = "strict probe request failed"
		return check
	}
	body, readErr := io.ReadAll(io.LimitReader(response.Body, 64<<10))
	response.Body.Close()
	check.ObservedStatus = response.StatusCode
	if readErr != nil {
		check.Error = "could not read strict probe response"
		return check
	}
	expected, _ := strconv.Atoi(probe.ExpectedStatus)
	if containsStatus(probe.RestrictedStatusCodes, response.StatusCode) {
		check.Status = "restricted"
		return check
	}
	if response.StatusCode != expected {
		check.Error = fmt.Sprintf("expected HTTP %d, received %d", expected, response.StatusCode)
		return check
	}
	if probe.BodyContains != "" {
		matched := strings.Contains(string(body), probe.BodyContains)
		check.BodyMatched = &matched
		if !matched {
			check.Error = "expected response content was not present"
			return check
		}
	}
	check.Status = "passed"
	return check
}

func applyStrictOutcome(result *model.NodeResult) {
	if len(result.StrictChecks) == 0 {
		return
	}
	passed := true
	for _, check := range result.StrictChecks {
		if check.Status == "restricted" {
			result.StrictVerificationStatus = "restricted"
			result.RestrictionStatus = "restricted"
			return
		}
		if check.Status != "passed" {
			passed = false
		}
	}
	if passed {
		result.StrictVerificationStatus = "passed"
		result.RestrictionStatus = "not_restricted"
		return
	}
	result.StrictVerificationStatus = "failed"
	result.RestrictionStatus = "unknown"
}

func assessResult(result *model.NodeResult, profile config.ProbeProfile, strictEnabled bool) {
	switch {
	case result.SuccessRate >= 1:
		result.ReachabilityStatus = "available"
	case result.SuccessRate > 0:
		result.ReachabilityStatus = "partial"
	default:
		result.ReachabilityStatus = "unavailable"
	}
	if len(profile.StrictProbes) == 0 {
		result.StrictVerificationStatus = "not_requested"
		result.RestrictionStatus = "not_checked"
	} else if !strictEnabled && result.StrictVerificationStatus == "" {
		result.StrictVerificationStatus = "not_configured"
		result.RestrictionStatus = "not_checked"
	}
	if len(profile.ExpectedRegions) == 0 {
		result.RegionVerificationStatus = "not_configured"
	} else if result.VerifiedRegion == "" {
		result.RegionVerificationStatus = "unverified"
	} else if containsFold(profile.ExpectedRegions, result.VerifiedRegion) {
		result.RegionVerificationStatus = "matched"
	} else {
		result.RegionVerificationStatus = "mismatch"
	}
	if profile.TransportScope == "" {
		result.TransportStatus = "latency_only"
	} else {
		result.TransportStatus = profile.TransportScope
	}
}
