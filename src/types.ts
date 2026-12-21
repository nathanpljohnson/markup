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
  refs?: Record<string, Ref>
}

// `at` lists the passage lines this answer points to (1-based, like `hl`). After the answer, the
// right option's lines are bracketed on the bill; a wrong pick's lines are bracketed and struck.
export type Option = { t: string; ok?: boolean; why: string; at?: number[] }

// A margin comment pinned to one line of the concept's passage.
export type Note = { at: number; t: string; b?: string }

// One step of a guided read: the lines it covers (first and last), then the note.
export type Stop = {
  at: [number, number]
  t: string
  says: string
  // Both optional, and closed until opened. Leave one out unless it adds something `says` can’t.
  why?: string
  change?: string
  // The idea that teaches this, as section and idea number: "m3/4".
  teach?: string
  // A few lines from another bill, for something this text doesn't have.
  inset?: { p: string; only: number[] }
}

// Where a cross-reference leads when it points outside the passage.
export type Ref = { t: string; b: string; url: string }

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
  stops?: Stop[]
  check: string
}

export type Module = {
  id: string
  num: number
  title: string
  blurb: string
  objectives: string[]
  concepts: Concept[]
  // Read the lesson as one walk down `p`. `whole` is the full law: `p`, and the text that cross-references open.
  reader?: { p: string; whole: string; stops: Stop[] }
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
