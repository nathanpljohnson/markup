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
  head?: string[]
  // Each block: optional "N|" prefix sets the indent level, "c|" centers it.
  blocks: string[]
  foot?: string
}

export type Option = { t: string; ok?: boolean; why: string }

export type Question = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  concept: string
  ask: string
  opts: Option[]
  p?: string
  hl?: number[]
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
  check: string
}

export type Module = {
  id: string
  num: number
  title: string
  blurb: string
  objectives: string[]
  concepts: Concept[]
  pretest: string[]
  drill: string[]
  gauntlet: string[]
  questions: Question[]
}

export type OutlineItem = { id: string; label: string; title: string; built?: boolean }
export type OutlineTitle = { title: string; items: OutlineItem[] }
export type OutlineDivision = { title: string; note: string; titles: OutlineTitle[] }
