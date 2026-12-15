package monitor

import (
	"context"
	"encoding/json"
	"testing"
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

func TestFollowOnlyPreservesMissingCandidates(t *testing.T) {
	m, _, f, _ := setup(t)
	old := clonePlan(m.plan)
	f.nodes = nil
	off := false
	p, err := m.Save(context.Background(), model.MonitorRequest{Revision: old.Revision, Enabled: true, FollowCurrent: &off})
	if err != nil || p.FollowCurrent || p.ID != old.ID || p.Nodes[0] != old.Nodes[0] || p.ProfileHash != old.ProfileHash {
		t.Fatal(p, err)
	}
}

func TestFailurePairMustBothBeRecent(t *testing.T) {
	now := time.Now()
	failed := func(s model.MonitorState, at time.Time) model.MonitorState {
		return transition(s, model.MonitorSample{Outcome: "failure", At: at})
	}
	s := failed(model.MonitorState{}, now.Add(-120*time.Second))
	s = failed(s, now)
	if confirmedFailure(s, now) {
		t.Fatal("stale first failure")
	}
	s = failed(s, now.Add(time.Second))
	if !confirmedFailure(s, now.Add(time.Second)) || confirmedFailure(s, now.Add(91*time.Second)) {
		t.Fatal("incorrect failure window")
	}
}

func TestFollowOutsideFailureSwitchesOnlyToCandidate(t *testing.T) {
	m, f, now := failoverFixture(t)
	ctx := context.Background()
	id, rev := m.plan.ID, m.plan.Revision
	f.current = "Outside"
	f.failNode = f.current
	f.nodes = append(f.nodes, model.MonitorNode{ID: "outside", Name: f.current})
	*now = now.Add(18 * time.Second)
	m.refresh(ctx, *m.plan, *now)
	m.step(ctx, *now)
	if m.states["outside"].Status != "suspect" {
		t.Fatal(m.states)
	}
	m.failover(ctx, *now)
	if len(f.switches) != 0 {
		t.Fatal("premature switch")
	}
	*now = now.Add(11 * time.Second)
	if !m.ready(*now) {
		t.Fatal("confirmation not scheduled")
	}
	m.step(ctx, *now)
	o, err := m.Overview(ctx)
	if err != nil || o.Followed == nil || o.Followed.State.Status != "unavailable" || len(o.Rows) != 3 || len(o.Events) < 2 {
		t.Fatal(err, o.Followed, len(o.Rows), len(o.Events))
	}
	m.failover(ctx, *now)
	if len(f.switches) != 1 || f.switches[0] != "B" || m.followed != nil || m.plan.ID != id || m.plan.Revision != rev || len(m.plan.Nodes) != 3 {
		t.Fatal(f.switches, m.plan)
	}
}

func TestFollowWithoutAutoSwitchOnlyObserves(t *testing.T) {
	m, f, now := failoverFixture(t)
	ctx := context.Background()
	p, err := m.SetAutoSwitch(ctx, m.plan.Revision, false)
	if err != nil {
		t.Fatal(err)
	}
	f.current = "Outside"
	f.failNode = f.current
	f.nodes = append(f.nodes, model.MonitorNode{ID: "outside", Name: f.current})
	*now = now.Add(18 * time.Second)
	m.step(ctx, *now)
	*now = now.Add(11 * time.Second)
	m.step(ctx, *now)
	m.failover(ctx, *now)
	if m.states["outside"].Status != "unavailable" || len(f.switches) != 0 {
		t.Fatal(m.states, f.switches)
	}
	off := false
	_, err = m.Save(ctx, model.MonitorRequest{Revision: p.Revision, Enabled: true, FollowCurrent: &off})
	if err != nil || m.followed != nil || m.states["outside"].Failures != 0 {
		t.Fatal(err, m.followed, m.states)
	}
}

func TestFollowCurrentIndependentAndPersistent(t *testing.T) {
	ctx := context.Background()
	m, store, f, now := setup(t)
	var legacy model.MonitorPlan
	if err := json.Unmarshal([]byte(`{"auto_switch":true}`), &legacy); err != nil || legacy.FollowCurrent || !legacy.AutoSwitch {
		t.Fatal("legacy defaults")
	}
	if !m.plan.FollowCurrent || m.plan.AutoSwitch {
		t.Fatal("new task defaults")
	}
	f.nodes = append(f.nodes, model.MonitorNode{ID: "b", Name: "B"}, model.MonitorNode{ID: "c", Name: "C"})
	f.current = "B"
	*now = now.Add(20 * time.Second)
	m.step(ctx, *now)
	if m.followed == nil || m.states["b"].Status != "healthy" || f.calls != 1 {
		t.Fatal(m.followed, m.states, f.calls)
	}
	f.current = "C"
	*now = now.Add(31 * time.Second)
	m.step(ctx, *now)
	if _, ok := m.states["b"]; ok || m.followed == nil || m.followed.ID != "c" || len(m.plan.Nodes) != 1 {
		t.Fatal(m.states, m.followed)
	}
	f.current = "A"
	m.refresh(ctx, *m.plan, *now)
	if m.followed != nil {
		t.Fatal("duplicate probe")
	}
	off, on := false, true
	p, err := m.Save(ctx, model.MonitorRequest{Revision: 1, Enabled: true, FollowCurrent: &off, AutoSwitch: &on})
	if err != nil {
		t.Fatal(err)
	}
	f.current = "B"
	restarted, err := New(store, f)
	if err != nil {
		t.Fatal(err)
	}
	restarted.refresh(ctx, *p, *now)
	if restarted.followed != nil || restarted.plan.FollowCurrent || !restarted.plan.AutoSwitch {
		t.Fatal(restarted.plan)
	}
	p, err = restarted.Save(ctx, model.MonitorRequest{Revision: p.Revision, Enabled: false, FollowCurrent: &on})
	if err != nil || !p.FollowCurrent || !p.AutoSwitch || p.Enabled {
		t.Fatal(err, p)
	}
	p, err = restarted.Save(ctx, model.MonitorRequest{Revision: p.Revision, Enabled: true})
	if err != nil {
		t.Fatal(err)
	}
	restarted.refresh(ctx, *p, *now)
	if restarted.followed == nil || restarted.followed.ID != "b" {
		t.Fatal(restarted.followed)
	}
	f.current = "Nested"
	restarted.refresh(ctx, *p, *now)
	if restarted.followed != nil {
		t.Fatal("unresolved node followed")
	}
}
