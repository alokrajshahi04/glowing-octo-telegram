export type IntervalPlan = { rounds: number; work: number; rest: number }
export const ranges = { rounds: [1, 30], work: [3, 900], rest: [0, 600] } as const
export const samplePlan = { rounds: 3, work: 3, rest: 2 }
export const defaultPlan = { rounds: 5, work: 30, rest: 15 }
const toMs = 1000
export function parsePlan(input: Record<keyof IntervalPlan, string>): IntervalPlan | null {
  const values = Object.entries(input) as [keyof IntervalPlan, string][]
  if (values.length !== 3 || !('rounds' in input) || !('work' in input) || !('rest' in input) || !values.every(([key, text]) => {
    const bounds = ranges[key]
    return !!bounds && /^\d{1,4}$/.test(text) && Number(text) >= bounds[0] && Number(text) <= bounds[1]
  })) return null
  return { rounds: Number(input.rounds), work: Number(input.work), rest: Number(input.rest) }
}
export function schedule(plan: IntervalPlan) {
  const phases: { type: 'work' | 'rest'; round: number; seconds: number }[] = []
  for (let round = 1; round <= plan.rounds; round++) {
    phases.push({ type: 'work', round, seconds: plan.work })
    if (round < plan.rounds && plan.rest) phases.push({ type: 'rest', round, seconds: plan.rest })
  }
  return phases
}
export function timeline(plan: IntervalPlan, rawElapsed: number) {
  const elapsed = Number.isFinite(rawElapsed) ? Math.max(0, rawElapsed) : 0
  const phases = schedule(plan)
  let start = 0, activeMs = 0
  for (const phase of phases) {
    const end = start + phase.seconds * toMs
    if (phase.type === 'work') activeMs += Math.min(end - start, Math.max(0, elapsed - start))
    if (elapsed < end) return {
      phase: phase.type, round: phase.round, remaining: Math.ceil((end - elapsed) / toMs),
      complete: false, activeMs, progress: (elapsed - start) / (end - start)
    }
    start = end
  }
  return { phase: 'done' as const, round: plan.rounds, remaining: 0, complete: true, activeMs, progress: 1 }
}
export function clockTime(accumulated: number, started: number | null, now: number) {
  return accumulated + (started !== null ? Math.max(0, now - started) : 0)
}

export function duration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const rest = seconds % 60;
  return (hours > 0 ? [hours, minutes, rest] : [minutes, rest])
    .map(value => String(value).padStart(2, '0')).join(':');
}

export const INTERVAL_CHECKPOINT_KEY = 'cyberfit:interval-checkpoint:v1'

/** Persist only completed elapsed time, not an absolute start time. A reopened
 * timer always stays paused so time away never gets booked as a workout. */
export function readCheckpoint(raw: string | null) {
  if (!raw) return null
  try {
    const data = JSON.parse(raw)
    if (!data || data.version !== 1 || !data.plan) return null
    const plan = parsePlan({
      rounds: String(data.plan.rounds), work: String(data.plan.work), rest: String(data.plan.rest),
    })
    if (!plan || !Number.isFinite(data.elapsed) || data.elapsed < 0) return null
    const total = (plan.rounds * plan.work + (plan.rounds - 1) * plan.rest) * 1000
    return { plan, elapsed: Math.min(data.elapsed, total) }
  } catch { return null }
}
