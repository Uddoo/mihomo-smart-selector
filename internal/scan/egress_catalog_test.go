package scan

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"slices"
	"testing"
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/config"
	"github.com/Uddoo/mihomo-smart-selector/internal/mihomo"
	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

func mismatchFixture(n int) (*Manager, *manualEgressController, *manualEgressController, model.Scan, []candidate, []model.NodeResult) {
	b, p := &manualEgressController{proxies: map[string]mihomo.Proxy{}}, &manualEgressController{proxies: map[string]mihomo.Proxy{}}
	names := []string{"old"}
	cs, rs := make([]candidate, n), make([]model.NodeResult, n)
	for i := range cs {
		name := fmt.Sprintf("n%d", i)
		names = append(names, name)
		cs[i] = candidate{Name: name, Protocol: "VLESS"}
		rs[i] = model.NodeResult{Name: name}
		b.proxies[name] = mihomo.Proxy{Name: name, Type: "VLESS"}
		p.proxies[name] = mihomo.Proxy{Name: name, Type: "Trojan"}
	}
	b.proxies["work"] = mihomo.Proxy{Name: "work", Type: "Selector", All: names, Now: "old"}
	p.proxies["probe"] = mihomo.Proxy{Name: "probe", Type: "Selector", All: names, Now: "old"}
	cfg := config.Defaults()
	cfg.EgressVerification = config.EgressConfig{Enabled: true, SelectorGroup: "probe", ProxyURL: "http://127.0.0.1:1", TraceURL: "http://trace.invalid/"}
	return NewManager(cfg, b, nil).WithEgressController(p), b, p, model.Scan{Request: model.ScanRequest{TargetGroup: "work", Mode: "quick"}}, cs, rs
}

type delayedCatalog struct{ *manualEgressController }

func (c delayedCatalog) ListProxies(ctx context.Context) (map[string]mihomo.Proxy, error) {
	time.Sleep(time.Millisecond)
	return c.manualEgressController.ListProxies(ctx)
}
func (c delayedCatalog) ListProviders(ctx context.Context) ([]mihomo.Provider, error) {
	time.Sleep(time.Millisecond)
	return c.manualEgressController.ListProviders(ctx)
}
func TestEgressMismatchCost(t *testing.T) {
	for _, n := range []int{38, 309} {
		m, b, p, s, cs, rs := mismatchFixture(n)
		m.client = delayedCatalog{b}
		m.WithEgressController(delayedCatalog{p})
		start := time.Now()
		warning := m.verifyEgress(context.Background(), s, cs, rs)
		t.Logf("n=%d elapsed=%v business=%d/%d isolated=%d/%d warning=%v", n, time.Since(start), b.proxyReads, b.providerReads, p.proxyReads, p.providerReads, warning)
		if warning == nil || warning.Code != "egress_no_match" || warning.Message != "独立探测核心没有匹配的候选节点，已跳过出口验证" || b.proxyReads != 1 || b.providerReads != 1 || p.proxyReads != 1 || p.providerReads != 1 {
			t.Fatal("expected one read per catalog and a no-match warning")
		}
		if len(b.writes)+len(p.writes) != 0 {
			t.Fatal("unexpected write")
		}
	}
}

func TestEgressScope(t *testing.T) {
	rs := []model.NodeResult{
		{Name: "current"}, {Name: "explicit"}, {Name: "screened", SuccessRate: 1, VerifiedRegion: "JP", EgressEvidenceSource: "old"},
		{Name: "pass", Stage: "refined", SuccessRate: .95, RefinementSamples: 1, Samples: []model.ProbeSample{{DelayMS: 1}}},
		{Name: "low", Stage: "refined", SuccessRate: .94, RefinementSamples: 1, Samples: []model.ProbeSample{{DelayMS: 1}}},
		{Name: "failed", Stage: "refined", SuccessRate: .95, RefinementSamples: 1, Samples: []model.ProbeSample{{DelayMS: 1}, {Error: "timeout"}}},
	}
	req := model.ScanRequest{Mode: "stable", Nodes: []string{"explicit"}}
	got := egressScope(req, config.ProbeProfile{}, "current", .95, rs)
	if !slices.Equal(got, []*model.NodeResult{&rs[0], &rs[1], &rs[3]}) {
		t.Fatalf("scope: %+v", rs)
	}
	for _, i := range []int{2, 4, 5} {
		if rs[i].EgressError != "未进入本轮出口验证范围" || rs[i].VerifiedRegion != "" || rs[i].EgressEvidenceSource != "" {
			t.Fatal(rs[i])
		}
	}
	for _, mode := range []string{"quick", "required", "all"} {
		req.Mode = "stable"
		if mode == "quick" {
			req.Mode = "quick"
		}
		req.VerifyAllEgress = mode == "all"
		if len(egressScope(req, config.ProbeProfile{RequireRegion: mode == "required"}, "", .95, rs)) != len(rs) {
			t.Fatal(mode)
		}
	}
}

func TestEgressPreflightProgress(t *testing.T) {
	for _, mode := range []string{"none", "mixed", "changed", "cancel"} {
		t.Run(mode, func(t *testing.T) {
			m, b, p, s, cs, rs := mismatchFixture(3)
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { fmt.Fprintln(w, "loc=JP") }))
			defer server.Close()
			cfg := m.currentConfig()
			cfg.EgressVerification.ProxyURL = server.URL
			m = NewManager(cfg, b, nil).WithEgressController(p)
			if mode != "none" {
				for _, name := range []string{"n0", "n2"} {
					p.proxies[name] = b.proxies[name]
				}
			}
			ctx, cancel := context.WithCancelCause(context.Background())
			defer cancel(nil)
			var steps [][2]int
			warning := m.verifyScanEgress(ctx, s, cs, rs, "", config.ProbeProfile{}, func(done, total int) {
				steps = append(steps, [2]int{done, total})
				if mode == "changed" && done == 0 {
					delete(b.proxies, "n0")
				}
				if mode == "cancel" && done == 1 {
					g := p.proxies["probe"]
					g.Now = "n1"
					p.proxies["probe"] = g
					cancel(errEarlySelection)
				}
			})
			want := [][2]int{{0, 2}, {1, 2}, {2, 2}}
			writes := []string{"probe/n0", "probe/n2", "probe/old"}
			switch mode {
			case "none":
				want = [][2]int{{0, 0}}
				writes = nil
				if warning == nil || warning.Code != "egress_no_match" {
					t.Fatal(warning)
				}
			case "cancel":
				want = want[:2]
				writes = writes[:1]
				if warning == nil || warning.Code != "probe_restore_conflict" || rs[0].VerifiedRegion != "JP" || rs[2].EgressError != "已按手动选择结束可选出口验证" {
					t.Fatal(warning, rs)
				}
			default:
				if mode == "changed" {
					writes = writes[1:]
				}
				if warning != nil || rs[2].VerifiedRegion != "JP" || rs[1].EgressError == "" {
					t.Fatal(warning, rs)
				}
			}
			if !slices.Equal(steps, want) || !slices.Equal(p.writes, writes) || len(b.writes) != 0 {
				t.Fatal(steps, p.writes, b.writes)
			}
		})
	}
}
