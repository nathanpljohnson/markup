import { useSyncExternalStore } from 'react'

export type ModuleProgress = {
  pretest?: number
  lessonDone?: boolean
  drillDone?: boolean
  gauntletBest?: number
  passed?: boolean
}

export type Card = { box: number; due: number }

export type State = {
  seen: string[]
  modules: Record<string, ModuleProgress>
  srs: Record<string, Card>
  calib: { sureRight: number; sureWrong: number; guessRight: number; guessWrong: number }
}

const KEY = 'markup.v1'
const DAY = 86_400_000
// Leitner intervals in days for boxes 0..5
const GAPS = [0, 1, 3, 7, 16, 35]

const blank = (): State => ({
  seen: [],
  modules: {},
  srs: {},
  calib: { sureRight: 0, sureWrong: 0, guessRight: 0, guessWrong: 0 },
})

// Older saves kept per-question counts under `answers`; only which questions were seen is ever read.
type Saved = Partial<State> & { answers?: Record<string, unknown> }

function migrate(d: Saved): State {
  const { answers, ...rest } = d
  return { ...blank(), ...rest, seen: rest.seen ?? Object.keys(answers ?? {}) }
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? migrate(JSON.parse(raw)) : blank()
  } catch {
    return blank()
  }
}

let state = load()
const subs = new Set<() => void>()

type Hot = { snapshot: (f: () => unknown) => void; ready?: (f: (d: unknown) => void) => void }
const hot = (window as unknown as { claude?: { hot?: Hot } }).claude?.hot

function set(next: State) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage can be blocked in sandboxed frames; progress then lives for the session only.
  }
  subs.forEach((f) => f())
}

hot?.snapshot(() => state)
hot?.ready?.((d) => {
  if (d && typeof d === 'object' && ('seen' in d || 'answers' in d) && !state.seen.length) set(migrate(d as Saved))
})

export function useStore() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => state,
  )
}

export function recordAnswer(qid: string, right: boolean, sure: boolean) {
  const c = { ...state.calib }
  if (sure) c[right ? 'sureRight' : 'sureWrong']++
  else c[right ? 'guessRight' : 'guessWrong']++

  const card = state.srs[qid]
  const srs = { ...state.srs }
  const now = Date.now()
  if (!right) {
    // Confident errors come back first: the correction sticks best when it surprises you.
    srs[qid] = { box: 0, due: sure ? now : now + DAY / 2 }
  } else if (!sure) {
    srs[qid] = { box: 1, due: now + DAY }
  } else if (card) {
    const box = Math.min(card.box + 1, GAPS.length - 1)
    srs[qid] = { box, due: now + GAPS[box] * DAY }
  }

  set({
    ...state,
    seen: state.seen.includes(qid) ? state.seen : [...state.seen, qid],
    srs,
    calib: c,
  })
}

export function updateModule(mid: string, patch: Partial<ModuleProgress>) {
  const prev = state.modules[mid] ?? {}
  const next = { ...prev, ...patch }
  if (patch.gauntletBest !== undefined) next.gauntletBest = Math.max(prev.gauntletBest ?? 0, patch.gauntletBest)
  set({ ...state, modules: { ...state.modules, [mid]: next } })
}

export function dueCards(s: State) {
  const now = Date.now()
  return Object.entries(s.srs)
    .filter(([, c]) => c.due <= now)
    .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)
    .map(([id]) => id)
}

export function resetAll() {
  set(blank())
}
