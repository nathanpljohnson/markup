export type Phase = 'intro' | 'lesson' | 'drill' | 'gauntlet' | 'done'
export type Step = 'lesson' | 'drill' | 'gauntlet'
export type Item = { id: string; attempt: number }
export type Result = { right: boolean; sure: boolean }
export type Score = { right: number; total: number; missed: string[]; log: { id: string; right: boolean }[] }

export interface Session {
  run: string
  updatedAt?: number
  phase: Phase
  queue: Item[]
  idx: number
  score: Score
  ci: number
  si?: number
  checking: boolean
  last: Phase
  practice?: boolean
}

export interface PromptState {
  evidence?: number
  order: number[]
  pick: number | null
  result?: Result
  correction?: boolean
}

export const blankScore = (): Score => ({ right: 0, total: 0, missed: [], log: [] })

export interface ReviewSession {
  run: string
  kind: 'due' | 'mixed'
  ids: string[]
  marks: boolean[]
}
