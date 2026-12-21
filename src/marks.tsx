import type { ReactNode } from 'react'
import type { Annot, Mark } from './types'

export const MARKS: Record<Mark, { name: string; tip: string }> = {
  a: { name: 'Actor', tip: 'Who must or may act' },
  v: { name: 'Operative verb', tip: 'What the text does: requires, permits, prohibits, amends' },
  c: { name: 'Condition / limiter', tip: 'If, unless, except, subject to, notwithstanding' },
  t: { name: 'Time', tip: 'Deadlines, effective dates, fiscal years' },
  m: { name: 'Money', tip: 'Amounts and funding' },
  r: { name: 'Cross-reference', tip: 'Points to another provision or law' },
  d: { name: 'Defined term', tip: 'Means what the definition says, not what it sounds like' },
  e: { name: 'Enumerator', tip: 'Structural label: (a), (1), (A), (i), (I)' },
  n: { name: 'Instruction', tip: 'Tells the reader how existing law changes' },
  i: { name: 'Inserted', tip: 'New text going into law' },
  x: { name: 'Struck', tip: 'Text coming out of law' },
}

const ALWAYS: Mark[] = ['i', 'x']
const RE = /\[([avctmrdenix]):([^\]]+)\]|\^([^^]+)\^|\{([^}]+)\}|\*\*([^*]+)\*\*|\*([^*]+)\*/g

// `open` returns what a reference or defined term opens when tapped, or nothing if it leads nowhere.
export type Opener = (mark: Mark, text: string) => ((el: HTMLElement) => void) | undefined

export function inline(text: string, annot: Annot = 'full', focus?: Mark[], open?: Opener, tabbable = true): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of text.matchAll(RE)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) {
      const mark = m[1] as Mark
      const on =
        ALWAYS.includes(mark) || annot === 'full' || (annot === 'focus' && (focus ?? []).includes(mark))
      const tap = on ? open?.(mark, m[2]) : undefined
      out.push(
        tap ? (
          // A real <button> can't wrap across lines, and some of these run to a whole line.
          <span
            key={k++}
            role="button"
            tabIndex={tabbable ? 0 : -1}
            className={`mk mk-${mark} mk-tap`}
            onClick={(e) => { e.stopPropagation(); tap(e.currentTarget) }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return
              e.preventDefault()
              tap(e.currentTarget)
            }}
          >
            {m[2]}
          </span>
        ) : on ? (
          <span key={k++} className={`mk mk-${mark}`} title={`${MARKS[mark].name}: ${MARKS[mark].tip}`}>
            {m[2]}
          </span>
        ) : (
          m[2]
        ),
      )
    } else if (m[3]) {
      out.push(
        <span key={k++} className="sc">
          {m[3]}
        </span>,
      )
    } else if (m[4]) {
      out.push(
        <span key={k++} className="quote">
          {m[4]}
        </span>,
      )
    } else if (m[5]) {
      out.push(<strong key={k++}>{m[5]}</strong>)
    } else {
      out.push(<em key={k++}>{m[6]}</em>)
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function usedMarks(texts: string[]): Mark[] {
  const set = new Set<Mark>()
  for (const t of texts) for (const m of t.matchAll(RE)) if (m[1]) set.add(m[1] as Mark)
  return (Object.keys(MARKS) as Mark[]).filter((m) => set.has(m))
}
