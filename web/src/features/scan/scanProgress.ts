import type { Scan } from '../../shared/types/models'

// Estimated shares of the whole scan. Probe counts never include verification.
const stages = new Map<string, [string, number, number]>([
  ['egress_preflight', ['正在准备出口验证', 80, 2]],
  ['egress', ['正在验证出口', 82, 12]],
  ['strict', ['正在严格验证', 94, 5]],
  ['finalizing', ['正在汇总结果', 99, 0]],
])

export function stageLabel(stage = '') {
  return stages.get(stage)?.[0] ?? (stage === 'refining' ? '复测进行中' : '初筛进行中')
}

export function scanPercent(scan: Scan | null) {
  if (!scan) return 0
  if (scan.status === 'complete') return 100
  const p = scan.progress
  const stage = stages.get(p.stage || '')
  // Stable scans expand total only after shortlisting. Measure each phase locally.
  const stable = scan.request.mode === 'stable'
  const refining = stable && p.stage === 'refining'
  const local = stage || (stable && p.stage_total)
  const done = local ? p.stage_completed : p.completed
  const total = local ? p.stage_total : p.total
  const fraction = total ? Math.max(0, Math.min(1, (done || 0) / total)) : 0
  if (stage) return Math.floor(stage[1] + fraction * stage[2])
  if (refining) return 50 + Math.floor(30 * fraction)
  return Math.floor((stable ? 50 : 80) * fraction)
}
