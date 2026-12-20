import type { OutlineItem } from './types'
import type { ModuleProgress, State } from './store'

// What a section looks like on the map. `steps` counts finished steps out of four.
export type Kind = 'passed' | 'near' | 'started' | 'new' | 'unwritten'
export type Status = { kind: Kind; steps: number; text: string; short: string }

export const PASS = 0.8
// One icon per title of the course, in order.
export const ICONS = ['dome', 'gavel', 'pen', 'ledger', 'section'] as const
// 'TITLE II—WHO MUST DO WHAT' reads as 'Who must do what'.
export const titleName = (t: string) => {
  const s = t.replace(/^TITLE \w+—/, '')
  return s[0] + s.slice(1).toLowerCase()
}
const pc = (n: number) => `${Math.round(n * 100)}%`

export function statusOf(item: OutlineItem, p?: ModuleProgress): Status {
  if (!item.built) return { kind: 'unwritten', steps: 0, text: 'Not yet written', short: 'Not yet written' }
  if (p?.passed) return { kind: 'passed', steps: 4, text: `Passed, ${pc(p.gauntletBest ?? 0)}`, short: pc(p.gauntletBest ?? 0) }
  const practiceBest = p?.practiceBest ?? 0
  if (practiceBest >= PASS) return { kind: 'passed', steps: 4, text: `Passed in practice, ${pc(practiceBest)}`, short: 'Practice pass' }
  if (p?.gauntletBest !== undefined)
    return { kind: 'near', steps: 3, text: `Gauntlet best ${pc(p.gauntletBest)}, need 80%`, short: `${pc(p.gauntletBest)}, need 80%` }
  if (p?.drillDone) return { kind: 'started', steps: 3, text: 'Drill done, gauntlet next', short: 'Gauntlet next' }
  if (p?.lessonDone) return { kind: 'started', steps: 2, text: 'Lesson done, drill next', short: 'Drill next' }
  return { kind: 'new', steps: 0, text: 'Not started', short: 'Not started' }
}

// The recommended section: the first written one that is not passed. Nothing is locked.
export const nextOf = (items: OutlineItem[], s: State) => items.find((i) => i.built && statusOf(i, s.modules[i.id]).kind !== 'passed')

export function activeOf(items: OutlineItem[], state: State) {
  return items.filter((item) => {
    const phase = state.sessions[item.id]?.phase
    return item.built && (phase === 'lesson' || phase === 'drill' || phase === 'gauntlet')
  }).sort((a, b) => (state.sessions[b.id]?.updatedAt ?? 0) - (state.sessions[a.id]?.updatedAt ?? 0))[0]
}

export function calibration(s: State) {
  const { sureRight, sureWrong } = s.calib
  const n = sureRight + sureWrong
  const rate = n ? sureRight / n : 0
  const note =
    n < 10
      ? 'Calibration shows up after a few answers.'
      : rate < 0.85
        ? 'You are overconfident somewhere. Your confident misses come first in review.'
        : 'Your confidence is earned.'
  return { n, pct: n ? pc(rate) : null, note }
}
