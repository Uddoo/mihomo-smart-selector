package scan

import (
	"context"
	"fmt"
	"github.com/Uddoo/mihomo-smart-selector/internal/mihomo"
	"github.com/Uddoo/mihomo-smart-selector/internal/model"
	"maps"
	"strings"
	"sync"
	"time"
)

func (m *Manager) run(ctx context.Context, scan model.Scan) {
	defer m.finishOptional(scan.ID)
	results, warnings, err := m.scan(ctx, scan)
	scan.Warnings = warnings
	completed := time.Now().UTC()
	scan.Progress = m.progressSnapshot(scan.ID)
	scan.Progress.SelectionReady = false
	scan.Progress.ElapsedSeconds = int(completed.Sub(scan.StartedAt).Seconds())
	if err == errScanStopped || err == context.Canceled {
		scan.Status = model.ScanCancelled
		scan.Error = "scan stopped before final ranking"
		for index := range results {
			// Partial results have no final score ordering, but they still need a
			// stable unique storage key when the cancelled scan is persisted.
			results[index].Rank = index + 1
		}
		scan.Results = results
	} else if err != nil {
		scan.Status = model.ScanFailed
		scan.Error = err.Error()
	} else {
		scan.Status = model.ScanComplete
		scan.Progress.EstimatedRemainingSeconds = 0
		scan.Progress.StageCompleted = 1
		scan.Results = results
	}
	scan.CompletedAt = &completed
	if persistErr := m.store.CompleteScan(context.Background(), scan); persistErr != nil {
		scan.Status = model.ScanFailed
		scan.Error = "could not persist scan results; selection is unavailable"
		m.setActive(scan)
		m.publish(scan.ID, Event{Kind: "error", Message: "scan completed but could not persist results", At: completed})
		return
	}
	m.removeActive(scan.ID)
	kind, message := "completed", "scan completed"
	if err != nil {
		kind, message = "error", "scan failed: "+err.Error()
	}
	m.publish(scan.ID, Event{Kind: kind, Message: message, At: completed})
}

func (m *Manager) scan(ctx context.Context, scan model.Scan) ([]model.NodeResult, []model.ScanWarning, error) {
	profile, err := m.profileFor(scan.Request)
	if err != nil {
		return nil, nil, err
	}
	candidates, err := m.discoverCandidates(ctx, scan.Request)
	if err != nil {
		return nil, nil, err
	}
	proxies, err := m.client.ListProxies(ctx)
	if err != nil {
		return nil, nil, fmt.Errorf("discover proxies for egress verification: %w", err)
	}
	if len(candidates) > m.currentConfig().Scanner.MaxTotalCandidates {
		return nil, nil, fmt.Errorf("%d candidates exceed scanner.max_total_candidates (%d); narrow regions or providers", len(candidates), m.currentConfig().Scanner.MaxTotalCandidates)
	}

	allResults, err := m.stagedProbes(ctx, scan, profile, candidates, proxies[scan.Request.TargetGroup].Now)
	if err != nil {
		return allResults, nil, err
	}
	// Close batch-stop admission atomically with the last stop check.
	m.mu.Lock()
	stop := m.stopAfterBatch[scan.ID]
	delete(m.stopAfterBatch, scan.ID)
	m.mu.Unlock()
	if stop {
		return allResults, nil, errScanStopped
	}
	rankNodes(allResults)

	var warnings []model.ScanWarning
	recordWarning := func(warning *model.ScanWarning) {
		if warning == nil {
			return
		}
		warnings = append(warnings, *warning)
		m.mu.Lock()
		if active := m.active[scan.ID]; active != nil {
			active.Warnings = append(active.Warnings, *warning)
		}
		m.mu.Unlock()
		m.publish(scan.ID, Event{Kind: "warning", Message: warning.Message, At: time.Now().UTC()})
	}
	cfg := m.currentConfig()
	strict := cfg.Scanner.StrictVerification
	strictActive := strict.Enabled && len(profile.StrictProbes) > 0
	if cfg.EgressVerification.Enabled {
		verifyCtx := ctx
		optional := !profile.RequireRegion && !profile.RequireStrict && !strictActive
		if optional {
			verifyCtx = m.beginOptional(ctx, scan.ID, allResults)
		}
		m.postProgress(scan.ID, "egress_preflight", 0, 0)
		recordWarning(m.verifyScanEgress(verifyCtx, scan, candidates, allResults, proxies[scan.Request.TargetGroup].Now, profile, func(done, total int) {
			m.postProgress(scan.ID, "egress", done, total)
		}))
		if optional && m.endOptional(scan.ID, len(warnings) > 0 && strings.HasPrefix(warnings[0].Code, "probe_restore_")) {
			recordWarning(&model.ScanWarning{Code: "optional_egress_stopped", Phase: "egress", Message: "已按手动选择结束可选出口验证"})
		}
		for index := range allResults {
			calculateMetrics(&allResults[index], m.currentConfig().Scanner)
		}
	}
	if strictActive && ctx.Err() == nil {
		m.postProgress(scan.ID, "strict", 0, min(len(allResults), strict.MaxCandidates))
	}
	if len(warnings) > 0 && strings.HasPrefix(warnings[0].Code, "probe_restore_") && strict.Enabled && warnings[0].Group == strict.SelectorGroup {
		// An unresolved cleanup must not be hidden by reusing the same group
		// and treating its temporary selection as a new restoration baseline.
		for index := range allResults {
			allResults[index].StrictVerificationStatus = "probe_verification_stopped"
			allResults[index].RestrictionStatus = "not_checked"
		}
	} else if ctx.Err() == nil {
		recordWarning(m.verifyStrict(ctx, profile, allResults, scan.ID))
	}
	if err := ctx.Err(); err != nil {
		return allResults, warnings, err
	}
	m.postProgress(scan.ID, "finalizing", 0, 1)
	for index := range allResults {
		assessResult(&allResults[index], profile, m.currentConfig().Scanner.StrictVerification.Enabled)
	}
	rankNodes(allResults)
	return allResults, warnings, nil
}

func (m *Manager) discoverCandidates(ctx context.Context, request model.ScanRequest) ([]candidate, error) {
	read := readCatalog(ctx, m.client.ListProxies, m.client.ListProviders)
	group, proxies, providerByNode, err := m.membershipFrom(request, read)
	if err != nil {
		return nil, err
	}
	candidates := m.filterCandidates(group, proxies, providerByNode, request)
	if len(candidates) == 0 {
		return nil, fmt.Errorf("%w matched the requested filters", errNoCandidates)
	}
	if m.egressClient != nil && m.currentConfig().EgressVerification.Enabled && group.Name == request.TargetGroup {
		freezeEgressIdentities(candidates, read)
	}
	return candidates, nil
}

// catalogRead holds the two Controller catalog responses a membership lookup
// needs. Their errors stay separate: an unreachable provider listing only
// matters when the request actually filters by provider.
type catalogRead struct {
	proxies     map[string]mihomo.Proxy
	providers   []mihomo.Provider
	proxyErr    error
	providerErr error
}

// Both catalog reads can run concurrently and report their errors independently.
func readCatalog(ctx context.Context,
	listProxies func(context.Context) (map[string]mihomo.Proxy, error),
	listProviders func(context.Context) ([]mihomo.Provider, error),
) catalogRead {
	var read catalogRead
	var wg sync.WaitGroup
	wg.Add(2)
	go func() {
		defer wg.Done()
		read.proxies, read.proxyErr = listProxies(ctx)
	}()
	go func() {
		defer wg.Done()
		read.providers, read.providerErr = listProviders(ctx)
	}()
	wg.Wait()
	return read
}

// preflightMembership is read-only: a preview never needs membership fresher
// than the cached catalog snapshot. Scans and selection read fresh membership.
func (m *Manager) preflightMembership(ctx context.Context, request model.ScanRequest) (mihomo.Proxy, map[string]mihomo.Proxy, map[string]string, error) {
	return m.membershipFrom(request, readCatalog(ctx, m.catalogProxies, m.catalogProviders))
}

func (m *Manager) membershipFrom(request model.ScanRequest, read catalogRead) (mihomo.Proxy, map[string]mihomo.Proxy, map[string]string, error) {
	if read.proxyErr != nil {
		return mihomo.Proxy{}, nil, nil, fmt.Errorf("discover proxies: %w", read.proxyErr)
	}
	// Provider enrichment belongs to this scan, not the controller's shared snapshot.
	proxies := maps.Clone(read.proxies)
	group, exists := proxies[request.TargetGroup]
	if !exists || !strings.EqualFold(group.Type, "Selector") {
		return mihomo.Proxy{}, nil, nil, fmt.Errorf("target group %q is not a Mihomo Selector", request.TargetGroup)
	}
	providerByNode := map[string]string{}
	if read.providerErr == nil {
		for _, provider := range read.providers {
			for _, proxy := range provider.Proxies {
				providerByNode[proxy.Name] = provider.Name
				// Some controller builds list provider-owned leaf nodes only under
				// /providers/proxies, while selector.all still references them by
				// name. Merge that metadata so those legitimate members remain
				// scannable; selector membership is revalidated before selection.
				if _, exists := proxies[proxy.Name]; !exists {
					proxy.ProviderName = provider.Name
					proxies[proxy.Name] = proxy
				}
			}
		}
	} else if len(request.Providers) > 0 {
		return mihomo.Proxy{}, nil, nil, fmt.Errorf("discover providers for selected provider filter: %w", read.providerErr)
	}
	return group, proxies, providerByNode, nil
}
