// Inline marks used in passages and prose:
// [a:actor] [v:verb] [c:condition] [t:time] [m:money] [r:reference] [d:defined term]
// [e:enumerator] [n:amendatory instruction] [i:inserted text] [x:struck text]
// ^Small Caps Heading^   {bill text quoted in prose}
export type Mark = 'a' | 'v' | 'c' | 't' | 'm' | 'r' | 'd' | 'e' | 'n' | 'i' | 'x'

export type Source = 'practice' | 'enacted' | 'introduced' | 'code' | 'document'

export type Annot = 'full' | 'focus' | 'none'

export type Passage = {
  id: string
  source: Source
  label: string
  url?: string
  adapted?: boolean
  extraSources?: { label: string; url: string }[]
  head?: string[]
  // Each block: optional "N|" prefix sets the indent level, "c|" centers it.
  blocks: string[]
  foot?: string
}

// `at` lists the passage lines this answer points to (1-based, like `hl`). After the answer, the
// right option's lines are bracketed on the bill; a wrong pick's lines are bracketed and struck.
export type Option = { t: string; ok?: boolean; why: string; at?: number[] }

// A margin comment pinned to one line of the concept's passage.
export type Note = { at: number; t: string; b?: string }

export type Question = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  concept: string
  ask: string
  opts: Option[]
  p?: string
  hl?: number[]
  evidence?: number
  annot?: Annot
  focus?: Mark[]
}

export type Concept = {
  id: string
  title: string
  body: string[]
  p?: string
  hl?: number[]
  focus?: Mark[]
  notes?: Note[]
  check: string
}

export type Module = {
  id: string
  num: number
  title: string
  blurb: string
  objectives: string[]
  concepts: Concept[]
  drill: string[]
  gauntlet: string[]
  retest?: string[]
  questions: Question[]
  reads?: Read[]
}

// Further reading shown on a unit's first page: a CRS report or another official source.
export type Read = { t: string; by: string; url: string }

export type OutlineItem = { id: string; label: string; title: string; built?: boolean }
export type OutlineTitle = { title: string; items: OutlineItem[] }
export type OutlineDivision = { title: string; note: string; titles: OutlineTitle[] }
