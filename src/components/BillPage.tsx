import type { CSSProperties } from 'react'
import { SourceLink } from './SourceLink'
import { inline, MARKS, usedMarks, type Opener } from '../marks'
import type { Annot, Mark, Passage } from '../types'

const SOURCE: Record<Passage['source'], string> = {
  practice: 'Practice text',
  enacted: 'Real text, enacted law',
  introduced: 'Real text, introduced bill',
  code: 'Real text, U.S. Code',
  document: 'Real document',
}

// Lines bracketed on the page after an answer: the right grouping, and the one you picked.
export type Draw = { right: number[]; wrong?: number[] }

function parse(block: string) {
  const m = block.match(/^(\d|c)\|/)
  if (!m) return { ind: 0, center: false, text: block }
  return m[1] === 'c'
    ? { ind: 0, center: true, text: block.slice(2) }
    : { ind: Number(m[1]), center: false, text: block.slice(2) }
}

export function Legend({ marks }: { marks: Mark[] }) {
  if (!marks.length) return null
  return (
    <ul className="legend" aria-label="Annotation key">
      {marks.map((m) => (
        <li key={m}>
          <span className={`mk mk-${m}`}>{MARKS[m].name}</span>
        </li>
      ))}
    </ul>
  )
}

function Bracket({ lines, n, ind, tone }: { lines: number[]; n: number; ind: number; tone: 'right' | 'wrong' }) {
  const first = Math.min(...lines)
  const last = Math.max(...lines)
  if (n < first || n > last) return null
  const part = first === last ? 'only' : n === first ? 'first' : n === last ? 'last' : 'mid'
  return (
    <span
      aria-hidden="true"
      className={`br br-${tone} br-${part} ${lines.includes(n) ? 'br-tick' : ''}`}
      style={{ '--at': ind, '--d': n - first } as CSSProperties}
    />
  )
}

export function BillPage({
  p,
  annot = 'full',
  focus,
  hl = [],
  legend = true,
  source = true,
  only,
  draw,
  walk,
}: {
  p: Passage
  annot?: Annot
  focus?: Mark[]
  hl?: number[]
  legend?: boolean
  source?: boolean
  only?: number[]
  draw?: Draw
  // A guided read: `at` is the highlighted range, counted in header lines if `head` is set.
  walk?: { at?: [number, number]; head?: boolean; open: (line: number) => Opener; onLine?: (line: number) => void }
}) {
  const shown = usedMarks(p.blocks).filter(
    (m) => m === 'i' || m === 'x' || annot === 'full' || (annot === 'focus' && focus?.includes(m)),
  )
  const inRange = (n: number) => !!walk?.at && n >= walk.at[0] && n <= walk.at[1]
  const depth = (ls: number[]) => Math.min(...ls.map((n) => parse(p.blocks[n - 1]).ind))
  return (
    <figure className="bill">
      {source && (
        <figcaption className={`source src-${p.source}`}>
          <strong>{p.adapted ? 'Source summary' : SOURCE[p.source]}</strong>
          <span className="source-label">
            {p.url ? (
              <>
                <SourceLink url={p.url}>{p.label}</SourceLink>
                {p.extraSources?.map((item) => <span key={item.url}> · <SourceLink url={item.url}>{item.label}</SourceLink></span>)}
              </>
            ) : (
              p.label.replace(/^Practice text\.\s*/, '')
            )}
          </span>
        </figcaption>
      )}
      <div className="page">
        {p.head && !only && (
          <div className="page-head">
            {p.head.map((h, i) => (
              <p key={i} data-line={`h${i + 1}`} className={`${h.startsWith('c|') ? 'c' : ''}${walk?.head && inRange(i + 1) ? ' lit' : ''}`}>
                {inline(h.replace(/^c\|/, ''), annot, focus)}
              </p>
            ))}
          </div>
        )}
        <ol className="lines">
          {p.blocks.map((b, i) => {
            const { ind, center, text } = parse(b)
            const n = i + 1
            if (only && !only.includes(n)) return null
            const right = draw?.right.includes(n)
            const wrong = !right && draw?.wrong?.includes(n)
            // A drawn line always shows its enumerator, even in plain-text phases.
            const on = right || wrong
            const a: Annot = on && annot === 'none' ? 'focus' : annot
            const f = on ? [...(annot === 'focus' ? (focus ?? []) : []), 'e' as Mark] : focus
            const lit = !walk?.head && inRange(n)
            return (
              <li
                value={n}
                onClick={walk?.onLine && (() => walk.onLine?.(n))}
                key={i}
                data-line={n}
                className={`${center ? 'c ' : ''}${hl.includes(n) && !draw ? 'hl ' : ''}${right ? 'is-right' : wrong ? 'is-wrong' : ''}${lit ? ' lit' : ''}${walk?.onLine && !lit ? ' can-go' : ''}`}
                style={{ '--ind': ind } as CSSProperties}
              >
                <span className="ln" aria-hidden="true">{n}</span>
                <span className="vh">Line {n}. </span>
                {draw?.wrong?.length ? <Bracket lines={draw.wrong} n={n} ind={depth(draw.wrong)} tone="wrong" /> : null}
                {draw?.right.length ? <Bracket lines={draw.right} n={n} ind={depth(draw.right)} tone="right" /> : null}
                <span className="lt">{inline(text, a, f, walk?.open(n), !walk?.at || lit)}</span>
              </li>
            )
          })}
        </ol>
        {p.foot && !only && <p className="page-foot">{p.foot}</p>}
      </div>
      {legend && <Legend marks={shown} />}
    </figure>
  )
}
