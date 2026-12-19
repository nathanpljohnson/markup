import type { CSSProperties } from 'react'
import { inline, MARKS, usedMarks } from '../marks'
import type { Annot, Mark, Passage } from '../types'

const SOURCE: Record<Passage['source'], string> = {
  practice: 'Practice text, written for this lesson',
  enacted: 'Real text, enacted law',
  introduced: 'Real text, introduced bill',
  code: 'Real text, U.S. Code',
  document: 'Real document',
}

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

export function BillPage({
  p,
  annot = 'full',
  focus,
  hl = [],
  legend = true,
}: {
  p: Passage
  annot?: Annot
  focus?: Mark[]
  hl?: number[]
  legend?: boolean
}) {
  const shown = usedMarks(p.blocks).filter(
    (m) => m === 'i' || m === 'x' || annot === 'full' || (annot === 'focus' && focus?.includes(m)),
  )
  return (
    <figure className="page-wrap">
      <figcaption className={`source src-${p.source}`}>
        <span>{SOURCE[p.source]}</span>
        <span className="source-label">
          {p.url ? (
            <a href={p.url} target="_blank" rel="noreferrer">
              {p.label}
            </a>
          ) : (
            p.label
          )}
        </span>
      </figcaption>
      {legend && <Legend marks={shown} />}
      <div className="page">
        {p.head && (
          <div className="page-head">
            {p.head.map((h, i) => (
              <p key={i} className={h.startsWith('c|') ? 'c' : ''}>
                {inline(h.replace(/^c\|/, ''), annot, focus)}
              </p>
            ))}
          </div>
        )}
        <ol className="lines">
          {p.blocks.map((b, i) => {
            const { ind, center, text } = parse(b)
            const n = i + 1
            return (
              <li
                key={i}
                className={`${center ? 'c ' : ''}${hl.includes(n) ? 'hl' : ''}`}
                style={{ '--ind': ind } as CSSProperties}
              >
                <span className="ln" aria-hidden="true">
                  {n}
                </span>
                {inline(text, annot, focus)}
              </li>
            )
          })}
        </ol>
        {p.foot && <p className="page-foot">{p.foot}</p>}
      </div>
    </figure>
  )
}
