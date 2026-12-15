package scan

import (
	"context"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"reflect"
	"sync"
	"testing"
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/config"
	"github.com/Uddoo/mihomo-smart-selector/internal/history"
	"github.com/Uddoo/mihomo-smart-selector/internal/mihomo"
	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

// Block the real HTTP trace until explicitly released. A successful early
// choice must cancel it, restore the probe group, then persist before PUT.
func TestSelectionDuringEgress(t *testing.T) {
	for _, mode := range []string{"optional", "required-region", "required-strict", "stop", "expired", "restore-conflict", "removed", "changed-type", "pending", "finish-ok", "finish-conflict"} {
		t.Run(mode, func(t *testing.T) {
			ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
			defer cancel()
			started, release := make(chan struct{}), make(chan struct{})
			var once sync.Once
			proxy := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				once.Do(func() { close(started) })
				select {
				case <-release:
					_, _ = w.Write([]byte("loc=JP\n"))
				case <-r.Context().Done():
				case <-ctx.Done():
				}
			}))
			defer proxy.Close()
			defer close(release)
			cfg := config.Defaults()
			cfg.EgressVerification = config.EgressConfig{Enabled: true, SelectorGroup: "probe", ProxyURL: proxy.URL, TraceURL: "http://trace.invalid/"}
			cfg.Scanner.ProbeProfiles = append(cfg.Scanner.ProbeProfiles, config.ProbeProfile{ID: "fixture", Label: "Fixture", Probes: []config.Probe{{Name: "trace", URL: "https://example.com", ExpectedStatus: "200"}}, RequireRegion: mode == "required-region", ExpectedRegions: []string{"JP"}, RequireStrict: mode == "required-strict"})
			client := &manualEgressController{proxies: map[string]mihomo.Proxy{
				"probe": {Name: "probe", Type: "Selector", All: []string{"old", "node", "external"}, Now: "old"},
				"work":  {Name: "work", Type: "Selector", All: []string{"old", "node"}, Now: "old"},
				"node":  {Name: "node", Type: "VLESS"}, "old": {Name: "old", Type: "VLESS"},
			}}
			store, err := history.Open(filepath.Join(t.TempDir(), "scan.db"))
			if err != nil {
				t.Fatal(err)
			}
			defer store.Close()
			wrapper := &precheckController{manualEgressController: client}
			m := NewManager(cfg, wrapper, store)
			s, err := m.Start(model.ScanRequest{TargetGroup: "work", ProfileID: "fixture", Mode: "stable", Nodes: []string{"node"}})
			if err != nil {
				t.Fatal(err)
			}
			defer func() { cancel(); m.workers.Wait() }()
			select {
			case <-started:
			case <-ctx.Done():
				state, _ := m.Get(context.Background(), s.ID)
				t.Fatalf("did not reach verification: %+v", state)
			}
			live, err := m.Get(ctx, s.ID)
			required := mode == "required-region" || mode == "required-strict"
			if err != nil || live.Progress.Stage != "egress" || live.Progress.SelectionReady == required || len(live.Results) != 1 || (live.Results[0].SelectionReason == "") == required {
				t.Fatal(err, live)
			}
			if _, err = m.Select(ctx, s.ID, "missing"); err == nil {
				t.Fatal("unknown node accepted")
			}
			if _, err = m.Select(ctx, s.ID, ""); err == nil {
				t.Fatal("implicit choice before final ranking")
			}
			if mode == "expired" {
				m.mu.Lock()
				m.active[s.ID].Results[0].MeasuredAt = time.Now().Add(-24 * time.Hour)
				m.mu.Unlock()
			}
			if mode == "restore-conflict" || mode == "finish-conflict" {
				client.mu.Lock()
				p := client.proxies["probe"]
				p.Now = "external"
				client.proxies["probe"] = p
				client.mu.Unlock()
			}
			if _, err := m.Stop(s.ID, true); err == nil {
				t.Fatal("batch stop accepted during verification")
			}
			if mode == "removed" || mode == "changed-type" {
				client.mu.Lock()
				p := client.proxies["work"]
				if mode == "removed" {
					p.All = []string{"old"}
				} else {
					p.Type = "URLTest"
				}
				client.proxies["work"] = p
				client.mu.Unlock()
			}
			if mode == "pending" {
				_, err = store.RecordSwitch(ctx, model.SwitchEvent{ScanID: s.ID, ControllerScope: m.bindingScope(), Group: "work", Selected: "node", Previous: "old", CreatedAt: time.Now().UTC(), Status: "pending", RequestID: "unresolved"})
				if err != nil {
					t.Fatal(err)
				}
			}
			if required || mode == "expired" || mode == "stop" || mode == "removed" || mode == "changed-type" || mode == "pending" {
				if mode != "stop" {
					if _, err = m.Select(ctx, s.ID, "node"); err == nil {
						t.Fatal("premature selection")
					}
				}
				if !required && !m.progressSnapshot(s.ID).SelectionReady {
					t.Fatal("rejected choice interrupted verification")
				}
				if _, err = m.Stop(s.ID, false); err != nil {
					t.Fatal(err)
				}
				m.workers.Wait()
				got, err := m.Get(ctx, s.ID)
				if err != nil || got.Status != model.ScanCancelled || got.Progress.SelectionReady || !reflect.DeepEqual(client.writes, []string{"probe/node", "probe/old"}) {
					t.Fatal(err, got.Status, client.writes)
				}
				return
			}
			if mode == "finish-ok" || mode == "finish-conflict" {
				wrapper.guard.Lock()
				wrapper.beforeRead = func() {
					select {
					case release <- struct{}{}:
					case <-ctx.Done():
						t.Fatal("trace release timeout")
					}
					m.workers.Wait()
				}
				wrapper.guard.Unlock()
			}
			event, err := m.SelectRequest(ctx, s.ID, "node", "manual")
			m.workers.Wait()
			if mode == "restore-conflict" || mode == "finish-conflict" {
				if err == nil || !reflect.DeepEqual(client.writes, []string{"probe/node"}) {
					t.Fatal("unconfirmed restore must block early selection", err, client.writes)
				}
				return
			}
			if err != nil || event.Status != "confirmed" || !reflect.DeepEqual(client.writes, []string{"probe/node", "probe/old", "work/node"}) {
				t.Fatal(err, event, client.writes)
			}
			if mode == "finish-ok" {
				return
			}
			got, err := store.GetScan(ctx, s.ID)
			if err != nil || got.Status != model.ScanComplete || got.Progress.Stage != "finalizing" || got.Progress.SelectionReady || len(got.Warnings) != 1 || got.Warnings[0].Code != "optional_egress_stopped" || got.Results[0].VerifiedRegion != "" {
				t.Fatal(err, got)
			}
			if _, err = m.SelectRequest(ctx, s.ID, "node", "manual"); err != nil || len(client.writes) != 3 {
				t.Fatal("retry must not write twice")
			}
		})
	}
}

type delayedProbeWrite struct {
	*manualEgressController
	cancel context.CancelCauseFunc
	lost   bool
}

func (c *delayedProbeWrite) Select(ctx context.Context, group, name string) error {
	if name == "node" {
		c.cancel(errEarlySelection)
		if ctx.Err() != nil {
			return ctx.Err()
		}
		if _, bounded := ctx.Deadline(); !bounded || c.lost {
			return context.DeadlineExceeded
		}
	}
	return c.manualEgressController.Select(ctx, group, name)
}

func TestEarlySelectionDuringProbeWrite(t *testing.T) {
	for _, lost := range []bool{false, true} {
		ctx, cancel := context.WithCancelCause(context.Background())
		client := &delayedProbeWrite{manualEgressController: &manualEgressController{proxies: map[string]mihomo.Proxy{
			"probe": {Name: "probe", Type: "Selector", Now: "old", All: []string{"old", "node"}},
		}}, cancel: cancel, lost: lost}
		session := &probeSelectorSession{client: client, group: "probe", previous: "old", expected: "old"}
		code := session.selectCandidate(ctx, "node")
		w := session.restore("egress")
		if lost {
			if code == "" || w == nil || w.Code != "probe_restore_unconfirmed" {
				t.Fatal("unseen PUT incorrectly cleared", code, w)
			}
		} else if code != "" || w != nil || !reflect.DeepEqual(client.writes, []string{"probe/node", "probe/old"}) {
			t.Fatal(code, w, client.writes)
		}
		cancel(nil)
	}
}

type precheckController struct {
	*manualEgressController
	guard      sync.Mutex
	beforeRead func()
}

func (c *precheckController) ListProxies(ctx context.Context) (map[string]mihomo.Proxy, error) {
	c.guard.Lock()
	before := c.beforeRead
	c.beforeRead = nil
	c.guard.Unlock()
	if before != nil {
		before()
	}
	return c.manualEgressController.ListProxies(ctx)
}
