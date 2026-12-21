import { useEffect, useRef } from 'react'
import { inline } from '../marks'
import type { Mark, Passage } from '../types'
import { BillPage } from './BillPage'
import { lineY, useMeasure } from './useLines'

const GAP = 12

type Concept = { id: string; title: string; body: string[]; p?: string; hl?: number[]; focus?: Mark[]; notes?: { at: number; t: string; b?: string }[] }

function Body({ body }: { body: string[] }) {
  return (
    <>
      {body.map((b, i) =>
        b.startsWith('- ') ? (
          <p key={i} className="bullet">
            {inline(b.slice(2))}
          </p>
        ) : (
          <p key={i}>{inline(b)}</p>
        ),
      )}
    </>
  )
}

// The teaching sits in the margin beside the line it explains. A concept without its own
// notes shows its whole text as one comment on its first highlighted line.
export function Lesson({ c, passage: p }: { c: Concept; passage?: Passage }) {
  const box = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => { title.current?.focus() }, [c.id])
  const notes = c.notes ?? []
  const pins = notes.length ? notes.map((n) => n.at) : [c.hl?.[0] ?? 0]

  // Each comment wants to sit level with its line; crowded ones get pushed down in order.
  const tops = useMeasure(
    box,
    (el) => {
      const cards = [...el.querySelectorAll<HTMLElement>('.note')]
      const bill = el.querySelector<HTMLElement>('.lbill')
      if (!bill || !cards.length || cards[0].getBoundingClientRect().left < bill.getBoundingClientRect().right) return null
      let floor = 0
      const rows = cards.map((card, i) => {
        const y = pins[i] ? lineY(el, pins[i]) : null
        const top = Math.max(floor, y === null ? 0 : y - 22)
        floor = top + card.offsetHeight + GAP
        return { top, y }
      })
      return { rows, height: floor }
    },
    c.id + (c.p ?? ''),
  )

  if (!p)
    return (
      <article className="lesson solo">
        <h1 ref={title} tabIndex={-1}>{c.title}</h1>
        <Body body={c.body} />
      </article>
    )

  return (
    <article className="lesson">
      <header className={`lhead ${notes.length ? '' : 'bare'}`}>
        <h1 ref={title} tabIndex={-1}>{c.title}</h1>
        {notes.length > 0 && (
          <div className={c.body.length > 2 ? 'lbody two' : 'lbody'}>
            <Body body={c.body} />
          </div>
        )}
      </header>
      <div className="lgrid" ref={box} style={tops ? { minHeight: tops.height } : undefined}>
        <div className="lbill" data-watch>
          <BillPage p={p} annot={c.focus ? 'focus' : 'full'} focus={c.focus} hl={c.hl ?? notes.map((n) => n.at)} />
        </div>
        <div className={`notes ${tops ? 'placed' : ''}`}>
          {tops && (
            <svg className="nlinks" aria-hidden="true">
              {tops.rows.map((r, i) =>
                r.y === null ? null : <path key={i} d={`M0 ${r.y}H18L42 ${r.top + 22}H60`} />,
              )}
            </svg>
          )}
          {notes.length ? (
            notes.map((n, i) => (
              <div key={n.at} className="note" data-watch style={tops ? { top: tops.rows[i]?.top } : undefined}>
                <p className="note-line">Line {n.at}</p>
                <h2>{n.t}</h2>
                {n.b && <p>{inline(n.b)}</p>}
              </div>
            ))
          ) : (
            <div className="note whole" data-watch style={tops ? { top: tops.rows[0]?.top } : undefined}>
              {c.hl?.length ? <p className="note-line">Line {c.hl[0]}</p> : null}
              <Body body={c.body} />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
