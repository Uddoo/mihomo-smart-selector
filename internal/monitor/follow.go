package monitor

import (
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

// A followed leaf is a source of failure evidence only, never a switch target.
// Callers hold the task lock. Never inherit evidence across changes of identity.
func (m *TaskRuntime) setFollowed(next *model.MonitorNode) {
	if old := m.followed; old != nil {
		if next != nil && model.SameMonitorNode(*old, *next) {
			return
		}
		delete(m.states, old.ID)
		delete(m.egress, old.ID)
		delete(m.slots, old.ID+"/current")
		delete(m.slots, old.ID+"/confirmation")
	}
	m.followed = next
	if next != nil {
		m.states[next.ID] = model.MonitorState{Status: "unknown"}
	}
}

func currentOutsidePlan(plan model.MonitorPlan, nodes []model.MonitorNode, current string) *model.MonitorNode {
	if !plan.FollowCurrent || current == "" {
		return nil
	}
	var leaf *model.MonitorNode
	for _, n := range nodes {
		if n.Name != current {
			continue
		}
		if leaf != nil || n.ID == "" {
			return nil
		}
		leaf = &n
	}
	if leaf == nil {
		return nil
	}
	for _, n := range plan.Nodes {
		if n.Name == current || n.ID == leaf.ID {
			return nil
		}
	}
	return leaf
}

// Share the existing current/confirmation cadence and per-task request budget.
func (m *TaskRuntime) followedDue(now time.Time) string {
	if m.followed == nil {
		return ""
	}
	id := m.followed.ID
	s := m.states[id]
	elapsed := now.Sub(s.LastAt)
	kind := "current"
	if (s.Status == "suspect" || s.Status == "recovering") && elapsed >= 10*time.Second {
		kind = "confirmation"
	} else if elapsed < 30*time.Second {
		return ""
	}
	if last, ok := m.slots[id+"/"+kind]; ok && last >= now.Unix()/30 {
		return ""
	}
	return kind
}
