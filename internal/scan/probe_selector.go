package scan

import (
	"context"
	"strings"
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/mihomo"
	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

// Controller reads are observations, not a lock against external clients.
// Track only the last confirmed selection and the last attempted write so
// cleanup does not knowingly overwrite a different client's selection.
type probeSelectorSession struct {
	manager          *Manager
	client           mihomo.Client
	group            string
	previous         string
	expected         string
	lastAttempt      string
	writeUnconfirmed bool
}

func (m *Manager) readProbeSelector(ctx context.Context, name string) (mihomo.Proxy, string) {
	return readProbeSelectorUsing(ctx, m.client, name)
}

func readProbeSelectorUsing(ctx context.Context, client mihomo.Client, name string) (mihomo.Proxy, string) {
	group, _, code := readProbeSelectorCatalog(ctx, client, name)
	return group, code
}

func readProbeSelectorCatalog(ctx context.Context, client mihomo.Client, name string) (mihomo.Proxy, map[string]mihomo.Proxy, string) {
	proxies, err := client.ListProxies(ctx)
	if err != nil {
		return mihomo.Proxy{}, nil, "probe_selector_unconfirmed"
	}
	group, ok := proxies[name]
	if !ok || !strings.EqualFold(group.Type, "Selector") {
		return mihomo.Proxy{}, nil, "probe_selector_unavailable"
	}
	return group, proxies, ""
}

func (m *Manager) beginProbeSelector(ctx context.Context, name string) (*probeSelectorSession, string) {
	return m.beginProbeSelectorUsing(ctx, m.client, name)
}

func (m *Manager) beginEgressProbeSelector(ctx context.Context, name string) (*probeSelectorSession, string) {
	return m.beginProbeSelectorUsing(ctx, m.egressProbeClient(), name)
}

func (m *Manager) beginProbeSelectorUsing(ctx context.Context, client mihomo.Client, name string) (*probeSelectorSession, string) {
	group, code := readProbeSelectorUsing(ctx, client, name)
	if code != "" {
		return nil, code
	}
	if group.Now == "" || !contains(group.All, group.Now) {
		return nil, "probe_selector_unconfirmed"
	}
	return &probeSelectorSession{manager: m, client: client, group: name, previous: group.Now, expected: group.Now}, ""
}

func (s *probeSelectorSession) selectCandidate(ctx context.Context, name string) string {
	return s.selectCandidateWith(ctx, name, nil)
}

func (s *probeSelectorSession) selectCandidateWith(ctx context.Context, name string, isolated *isolatedEgressCandidates) string {
	group, code := s.readCandidateSelector(ctx, name, isolated)
	if code != "" {
		return code
	}
	if group.Now != s.expected {
		return "probe_selector_changed"
	}
	if !contains(group.All, name) {
		return "candidate_not_in_probe_selector"
	}
	if ctx.Err() != nil {
		return "probe_selector_unconfirmed"
	}
	// A cancelled PUT can take effect after cleanup. Finish this one write
	// and its readback independently, without starting another probe.
	writeCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), 10*time.Second)
	defer cancel()
	s.lastAttempt = name
	s.writeUnconfirmed = true
	if err := s.client.Select(writeCtx, s.group, name); err != nil {
		return "probe_selector_switch_failed"
	}
	if code := s.confirmCandidate(writeCtx, name); code != "" {
		return code
	}
	s.writeUnconfirmed = false
	s.expected = name
	return ""
}

func (s *probeSelectorSession) confirmCandidate(ctx context.Context, name string) string {
	return s.confirmCandidateWith(ctx, name, nil)
}

func (s *probeSelectorSession) confirmCandidateWith(ctx context.Context, name string, isolated *isolatedEgressCandidates) string {
	group, code := s.readCandidateSelector(ctx, name, isolated)
	if code != "" {
		return code
	}
	if group.Now != name || !contains(group.All, name) {
		return "probe_selector_changed"
	}
	return ""
}

func (s *probeSelectorSession) restore(phase string) *model.ScanWarning {
	if s.lastAttempt == "" {
		return nil
	}
	warning := func(code, message string) *model.ScanWarning {
		return &model.ScanWarning{Code: code, Phase: phase, Group: s.group, Message: message}
	}
	unconfirmed := func() *model.ScanWarning {
		return warning("probe_restore_unconfirmed", "无法确认探测组已恢复，请到 Controller 核对当前选择。")
	}
	// Cleanup must still run after cancellation, with its own bounded lifetime.
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	group, code := readProbeSelectorUsing(ctx, s.client, s.group)
	if code != "" {
		return unconfirmed()
	}
	// An unseen write may still arrive, even if the original node is visible.
	unseen := s.writeUnconfirmed && group.Now != s.lastAttempt && s.lastAttempt != s.previous
	if group.Now == s.previous {
		if unseen {
			return unconfirmed()
		}
		return nil
	}
	if group.Now != s.expected && group.Now != s.lastAttempt {
		return warning("probe_restore_conflict", "探测组已被其他操作改选，已跳过恢复，请核对当前选择。")
	}
	if !contains(group.All, s.previous) {
		return warning("probe_restore_failed", "未能恢复探测组，请到 Controller 核对当前选择。")
	}
	// Readback determines success even if the write response was lost.
	selectErr := s.client.Select(ctx, s.group, s.previous)
	group, code = readProbeSelectorUsing(ctx, s.client, s.group)
	if code != "" {
		return unconfirmed()
	}
	if group.Now != s.previous {
		if selectErr != nil {
			return warning("probe_restore_failed", "恢复探测组请求失败，请到 Controller 核对当前选择。")
		}
		return warning("probe_restore_failed", "未能恢复探测组，请到 Controller 核对当前选择。")
	}
	if unseen {
		return unconfirmed()
	}
	return nil
}

func probeSelectionMessage(code string) string {
	switch code {
	case "candidate_not_in_probe_selector":
		return "候选未加入专用选择器"
	case "egress_identity_unconfirmed":
		return "无法核实业务节点与独立出口节点身份，未采信地区证据"
	case "probe_selector_unavailable":
		return "专用选择器不可用"
	case "probe_selector_switch_failed":
		return "专用选择器切换失败"
	case "probe_selector_changed":
		return "探测期间选择发生变化，验证证据已丢弃"
	default:
		return "无法确认专用选择器当前节点，验证已停止"
	}
}
