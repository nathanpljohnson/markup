import { useSyncExternalStore } from 'react'
import type { PromptState, ReviewSession, Session } from './session'
import contentIndex from '../generated/index.json'

export type ModuleProgress = {
  lessonDone?: boolean
  drillDone?: boolean
  gauntletBest?: number
  practiceBest?: number
  passed?: boolean
}

export type Card = { box: number; due: number }

export type State = {
  sessions: Record<string, Session>
  review?: ReviewSession
  prompts: Record<string, { key: string; value: PromptState }>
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
  sessions: {},
  prompts: {},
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
let storageAvailable = true
try {
  localStorage.setItem('markup.storage-test', '1')
  localStorage.removeItem('markup.storage-test')
} catch {
  storageAvailable = false
}

export const getState = () => state
export const canSave = () => storageAvailable

export function saveSession(id: string, session: Session) {
  set({ ...state, sessions: { ...state.sessions, [id]: session } })
}

export function saveReview(review: ReviewSession | undefined) {
  set({ ...state, review })
}

export function savePrompt(owner: string, key: string, value: PromptState) {
  set({ ...state, prompts: { ...state.prompts, [owner]: { key, value } } })
}
const subs = new Set<() => void>()

type Hot = { snapshot: (f: () => unknown) => void; ready?: (f: (d: unknown) => void) => void }
const hot = (window as unknown as { claude?: { hot?: Hot } }).claude?.hot

function set(next: State) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    storageAvailable = false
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

export function recordAnswer(qid: string, right: boolean, sure: boolean, prompt?: { owner: string; key: string; value: PromptState }) {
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
    prompts: prompt ? { ...state.prompts, [prompt.owner]: { key: prompt.key, value: prompt.value } } : state.prompts,
  })
}

export function updateModule(mid: string, patch: Partial<ModuleProgress>) {
  const prev = state.modules[mid] ?? {}
  const next = { ...prev, ...patch }
  if (patch.gauntletBest !== undefined) next.gauntletBest = Math.max(prev.gauntletBest ?? 0, patch.gauntletBest)
  if (patch.practiceBest !== undefined) next.practiceBest = Math.max(prev.practiceBest ?? 0, patch.practiceBest)
  set({ ...state, modules: { ...state.modules, [mid]: next } })
}

const knownQuestions = new Set(Object.values(contentIndex).flatMap((unit) => unit.questions))

export function dueCards(s: State, now = Date.now()) {
  return Object.entries(s.srs)
    .filter(([id, c]) => knownQuestions.has(id) && c.due <= now)
    .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)
    .map(([id]) => id)
}

export function seenQuestions(s: State) {
  return s.seen.filter((id) => knownQuestions.has(id))
}

export function nextDue(s: State) {
  return Object.entries(s.srs)
    .filter(([id, card]) => knownQuestions.has(id) && card.due > Date.now())
    .reduce<number | undefined>((next, [, card]) => next === undefined ? card.due : Math.min(next, card.due), undefined)
}

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function restoreProgress(raw: string) {
  const data: unknown = JSON.parse(raw)
  if (!object(data) || data.version !== 1 || !object(data.progress)) throw new Error('Choose a Markup progress backup.')
  const { seen, modules, srs, calib } = data.progress
  if (!Array.isArray(seen) || !seen.every((id) => typeof id === 'string') ||
      !object(modules) || !object(srs) || !object(calib)) throw new Error('The backup is incomplete.')
  const restored = blank()
  restored.seen = [...new Set(seen.filter((id) => knownQuestions.has(id)))]
  for (const [id, value] of Object.entries(modules)) {
    if (!Object.hasOwn(contentIndex, id)) continue
    if (!object(value) ||
        ['lessonDone', 'drillDone', 'passed'].some((key) => value[key] !== undefined && typeof value[key] !== 'boolean') ||
        ['gauntletBest', 'practiceBest'].some((key) => {
          const score = value[key]
          return score !== undefined && (typeof score !== 'number' || score < 0 || score > 1)
        })) {
      throw new Error('A section result is invalid.')
    }
    restored.modules[id] = value as ModuleProgress
  }
  for (const [id, value] of Object.entries(srs)) {
    if (!knownQuestions.has(id)) continue
    if (!object(value) || typeof value.box !== 'number' || !Number.isInteger(value.box) || value.box < 0 ||
        value.box >= GAPS.length || typeof value.due !== 'number' || !Number.isFinite(value.due)) {
      throw new Error('A review card is invalid.')
    }
    restored.srs[id] = { box: value.box, due: value.due }
  }
  for (const key of Object.keys(restored.calib) as (keyof State['calib'])[]) {
    const value = calib[key]
    if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) throw new Error('Confidence totals are invalid.')
    restored.calib[key] = value
  }
  set(restored)
}

export function resetProgress() {
  set(blank())
}

export function backupProgress() {
  const { seen, modules, srs, calib } = state
  return JSON.stringify({ version: 1, progress: { seen, modules, srs, calib } })
}
