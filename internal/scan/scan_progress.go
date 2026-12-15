package scan

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/Uddoo/mihomo-smart-selector/internal/model"
)

var errEarlySelection = errors.New("explicit selection ended optional egress verification")

// The worker owns the probe selector until cleanup and persistence finish.
// A manual choice can interrupt optional work, never the parent scan.
type optionalVerification struct {
	cancel        context.CancelCauseFunc
	done          chan struct{}
	interrupted   bool
	restoreFailed bool
}

func (m *Manager) beginOptional(ctx context.Context, id string, results []model.NodeResult) context.Context {
	m.mu.Lock()
	defer m.mu.Unlock()
	active := m.active[id]
	if active == nil || active.Status != model.ScanRunning || ctx.Err() != nil {
		return ctx
	}
	child, cancel := context.WithCancelCause(ctx)
	if m.optional == nil {
		m.optional = make(map[string]*optionalVerification)
	}
	m.optional[id] = &optionalVerification{cancel: cancel, done: make(chan struct{})}
	// Keep an immutable ranked snapshot separate from ongoing verification.
	active.Results = cloneScan(model.Scan{Results: results}).Results
	m.indexResults(*active)
	active.Progress.SelectionReady = true
	active.Progress.Stage = "egress_preflight"
	active.Progress.StageCompleted, active.Progress.StageTotal = 0, 0
	return child
}

func (m *Manager) endOptional(id string, restoreFailed bool) bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	v := m.optional[id]
	if v == nil {
		return false
	}
	v.cancel(nil)
	v.cancel = nil
	v.restoreFailed = restoreFailed
	if active := m.active[id]; active != nil {
		active.Progress.SelectionReady = false
	}
	return v.interrupted
}

func (m *Manager) finishOptional(id string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if v := m.optional[id]; v != nil {
		if v.cancel != nil {
			v.cancel(nil)
		}
		delete(m.optional, id)
		close(v.done)
	}
}

// SelectRequest holds settingsMu. The worker never needs that lock.
// Reject invalid choices before interrupting an otherwise useful verification.
func (m *Manager) interruptOptional(ctx context.Context, id, node string) error {
	if node == "" {
		return nil
	}
	// Check external state without holding the scan lock. SelectRequest
	// repeats this check after cleanup and before recording the switch.
	m.mu.Lock()
	active, optional := m.active[id], m.optional[id]
	var target string
	if active != nil && optional != nil && optional.cancel != nil {
		target = active.Request.TargetGroup
	}
	m.mu.Unlock()
	if target != "" {
		if _, err := m.selectionTarget(ctx, target, node); err != nil {
			return err
		}
		if err := m.requestEarlySelection(ctx, id, node, optional); err != nil {
			return err
		}
	}
	if optional == nil {
		return nil
	}
	// The worker can finish during the external check. Even after removal
	// from the active map, this request must observe that session's cleanup.
	select {
	case <-optional.done:
		if optional.restoreFailed {
			return errors.New("无法确认探测组已恢复，请到 Controller 核对当前选择。")
		}
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func (m *Manager) requestEarlySelection(ctx context.Context, id, node string, v *optionalVerification) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	active := m.active[id]
	if m.optional[id] != v || active == nil {
		return nil
	}
	if v.cancel != nil {
		idx, ok := m.resultIndex[id][node]
		if !ok {
			return fmt.Errorf("requested node is not a result of scan %q", id)
		}
		p, err := m.currentConfig().ProbeProfileByID(active.Request.ProfileID)
		if err != nil {
			return err
		}
		if reason := m.selectionReason(*active, active.Results[idx], selectionPolicyFor(p), time.Now()); reason != "" {
			return errors.New(reason)
		}
		if err := ctx.Err(); err != nil {
			return err
		}
		v.interrupted = true
		v.cancel(errEarlySelection)
		active.Progress.SelectionReady = false
	}
	return nil
}

func (m *Manager) postProgress(id, stage string, done, total int) {
	m.mu.Lock()
	active := m.active[id]
	if active == nil {
		m.mu.Unlock()
		return
	}
	now := time.Now().UTC()
	p := &active.Progress
	p.Stage, p.StageCompleted, p.StageTotal = stage, done, total
	p.ElapsedSeconds = int(now.Sub(active.StartedAt).Seconds())
	p.EstimatedRemainingSeconds = 0
	snapshot := *p
	m.mu.Unlock()
	m.publish(id, Event{Kind: "stage-progress", Message: stage, At: now, Progress: &snapshot})
}
