import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { citation, define, headingOf, kindOf, outline, resolve, titleAbove, within } from '../cite'
import { inline, type Opener } from '../marks'
import type { Passage, Ref } from '../types'
import { BillPage, type Draw } from './BillPage'
import { SourceLink } from './SourceLink'
import { lineY, useMeasure } from './useLines'

const PEEK_LINES = 6

// Line numbers here are the page's own. `targets` are lines of the whole law.
type Peek = { line: number; text: string; targets: number[]; ref?: Ref; from: HTMLElement; at?: number }

// The bill, with one comment beside the lines you're on. It opens references in place and keeps
// the page still while the comment changes.
export function Reader({
  p,
  whole,
  title,
  look,
  at,
  head,
  step,
  lit = true,
  hl,
  draw,
  jump,
  wholeHref,
  onLine,
  children,
}: {
  p: Passage
  whole: Passage
  title: string
  look: string
  at: [number, number]
  head?: boolean
  // Changes whenever the reader moves on, even if the lines stay the same.
  step: string
  lit?: boolean
  hl?: number[]
  draw?: Draw
  jump?: (line: number) => void
  wholeHref?: (line: number) => string
  onLine?: (line: number) => void
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const margin = useRef<HTMLElement>(null)
  const peekCard = useRef<HTMLElement>(null)
  const [peek, setPeek] = useState<Peek & { step: string }>()
  const open = peek?.step === step ? peek : undefined
  const shift = whole.blocks.indexOf(p.blocks[0])
  const kind = kindOf(whole.label)
  const paths = useMemo(() => outline(whole.blocks, kindOf(whole.label), whole.start), [whole])
  const first = head ? `h${at[0]}` : at[0]

  function scrollTo(line: number | string, smooth = true) {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    box.current?.querySelector(`[data-line="${line}"]`)?.scrollIntoView({ block: 'start', behavior: smooth && !calm ? 'smooth' : 'instant' })
  }

  const fresh = useRef(true)
  useEffect(() => {
    const opening = fresh.current
    fresh.current = false
    if (opening) heading.current?.focus({ preventScroll: true })
    // The button that was pressed can be gone by now, for example after a question.
    else if (document.activeElement === document.body) margin.current?.focus({ preventScroll: true })
    if (!opening) return scrollTo(first, true)
    window.scrollTo(0, 0)
    const line = box.current?.querySelector(`[data-line="${first}"]`)
    if (!line || line.getBoundingClientRect().top < window.innerHeight * 0.45) return
    scrollTo(first, false)
    // The fonts can arrive after this and move the line.
    const again = () => scrollTo(first, false)
    document.fonts.addEventListener('loadingdone', again, { once: true })
    return () => document.fonts.removeEventListener('loadingdone', again)
    // Only a new step moves the page.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  useEffect(() => {
    if (open) peekCard.current?.focus({ preventScroll: true })
  }, [open])

  const opener = (line: number): Opener => (mark, text) => {
    const n = line + shift
    const defined = mark === 'd' ? define(whole.blocks, text) : []
    const targets = mark === 'r' ? resolve(paths, n, text, kind) : defined.includes(n) ? [] : defined
    const ref = mark === 'r' && !targets.length ? whole.refs?.[text] : undefined
    if (!targets.length && !ref) return undefined
    return (from) => setPeek({ line, text, targets, ref, from, step })
  }

  function close() {
    open?.from.focus({ preventScroll: true })
    if (open?.at) scrollTo(open.line)
    setPeek(undefined)
  }

  const anchor = open ? (open.at ?? open.line) : first
  const top = useMeasure(
    box,
    (el) => {
      const side = el.querySelector('.rside')?.getBoundingClientRect()
      const bill = el.querySelector('.rbill')?.getBoundingClientRect()
      const y = lineY(el, anchor)
      return side && bill && y !== null && side.left >= bill.right - 1 ? Math.max(0, y - 24) : null
    },
    `${step}-${anchor}`,
  )

  const a = head ? [] : paths[at[0] + shift - 1]
  const b = head ? [] : paths[at[1] + shift - 1]
  const shared = a.filter((unit, i) => unit.line === b[i]?.line && unit.label === b[i].label)
  const here = at[1] - at[0] === 1 && shared.length === a.length ? b : shared
  const named = head ? 'The header, above the numbered lines' : here.length
    ? [...here].reverse().map((unit) => unit.line && headingOf(whole.blocks[unit.line - 1])).find(Boolean)
    : titleAbove(whole.blocks, at[0] + shift) ?? p.label
  const sections = paths.flatMap((path, i) => path.length === 1 && path[0].line === i + 1 ? path : [])
  const onPage = (n: number) => n > shift && n <= shift + p.blocks.length

  return (
    <main className="reader">
      <header className="rhead">
        <div className="rlook" aria-live="polite">
          <h1 ref={heading} tabIndex={-1}>{title}</h1>
          <p>{look}</p>
        </div>
        <nav className="crumbs" aria-label="You are here">
          <ol hidden={!here.length}>
            {here.map((unit) => (
              <li key={`${unit.line}-${unit.level}`}>
                <button type="button" disabled={!onPage(unit.line)} onClick={() => scrollTo(unit.line - shift)}>
                  <b>{unit.label}</b>
                  <span>{unit.name}</span>
                </button>
              </li>
            ))}
          </ol>
          {named && <p>{named}</p>}
          {p.act && <a className="to-act" href={`#m2/act-${p.act}`}>Whole Act, with notes</a>}
          {jump && (
            <div className="rjump" role="group" aria-label="Go to section">
              {sections.map((unit) => (
                <button key={unit.line} type="button" aria-pressed={here[0]?.line === unit.line} onClick={() => jump(unit.line)}>
                  {unit.label}
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>
      <div className="rgrid" ref={box}>
        <div className="rbill" data-watch>
          <BillPage
            p={p}
            hl={open?.at ? [open.at] : hl}
            draw={draw}
            walk={{ at: lit && !open?.at ? at : undefined, head, open: opener, onLine }}
          />
        </div>
        <aside
          className={`rside ${open ? 'peeking' : ''}`}
          ref={margin}
          tabIndex={-1}
          aria-label="Notes"
          style={top === null ? undefined : { paddingTop: top }}
          onKeyDown={(e) => { if (e.key === 'Escape' && open) close() }}
        >
          {open && (
            <section className="peek" ref={peekCard} tabIndex={-1} aria-label={open.text}>
              <header>
                <h2>{open.ref ? open.ref.t : open.text}</h2>
                <button type="button" className="btn plain" onClick={close}>{open.at ? `Back to line ${open.line}` : 'Close'}</button>
              </header>
              {open.ref && (
                <>
                  <p>{inline(open.ref.b)}</p>
                  {open.ref.url.startsWith('#')
                    ? <a className="peek-go" href={open.ref.url}>Open it in the full Act</a>
                    : <p className="peek-go"><SourceLink url={open.ref.url}>Read the source</SourceLink></p>}
                </>
              )}
              {open.targets.map((n) => {
                const lines = within(paths, n)
                return (
                  <div key={n} className="peek-unit">
                    <p className="note-line">{citation(paths[n - 1])}</p>
                    <BillPage p={whole} only={lines.slice(0, PEEK_LINES)} legend={false} source={false} />
                    {lines.length > PEEK_LINES && <p className="note-line">{lines.length - PEEK_LINES === 1 ? '1 more line follows.' : `${lines.length - PEEK_LINES} more lines follow.`}</p>}
                    {onPage(n) && open.at !== n - shift && (
                      <button type="button" className="peek-go" onClick={() => { setPeek({ ...open, step, at: n - shift }); scrollTo(n - shift) }}>
                        Go to line {n - shift}
                      </button>
                    )}
                    {!onPage(n) && wholeHref && <a className="peek-go" href={wholeHref(n)}>Open it in the full Act</a>}
                  </div>
                )
              })}
            </section>
          )}
          <div className="rnote" aria-live="polite" data-watch>{children}</div>
        </aside>
      </div>
    </main>
  )
}
