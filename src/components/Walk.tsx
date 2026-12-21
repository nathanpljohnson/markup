import { useEffect, useEffectEvent, useState } from 'react'
import type { UnitContent } from '../content/load'
import { OUTLINE } from '../content/outline'
import { drawing } from '../draw'
import { inline } from '../marks'
import { useStore } from '../store'
import type { Module, Question, Stop } from '../types'
import { BillPage } from './BillPage'
import { QuestionCard } from './QuestionCard'
import { Reader } from './Reader'
import { Bar, Cells } from './ui'

type Passages = UnitContent['passages']
export type Spot = { ci: number; si: number; checking: boolean }

const units = OUTLINE.flatMap((division) => division.titles.flatMap((title) => title.items))

function useArrows(back: () => void, next: (() => void) | undefined) {
  const press = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || document.querySelector('dialog[open]')) return
    if (e.key === 'ArrowRight') next?.()
    else if (e.key === 'ArrowLeft') back()
  })
  useEffect(() => {
    const listen = (e: KeyboardEvent) => press(e)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])
}

function NoteCard({ s, passages }: { s: Stop; passages: Passages }) {
  const [id, idea] = s.teach?.split('/') ?? []
  const unit = units.find((item) => item.id === id)
  return (
    <article className="note">
      <p className="note-line">{s.head ? 'Header' : s.at[0] === s.at[1] ? `Line ${s.at[0]}` : `Lines ${s.at[0]}–${s.at[1]}`}</p>
      <h2>{inline(s.t)}</h2>
      <p>{inline(s.says)}</p>
      {s.inset && (
        <div className="inset">
          <BillPage p={passages[s.inset.p]} only={s.inset.only} legend={false} />
        </div>
      )}
      {s.why && (
        <details>
          <summary>Why it’s written this way</summary>
          <p>{inline(s.why)}</p>
        </details>
      )}
      {s.change && (
        <details>
          <summary>If the wording changed</summary>
          <p>{inline(s.change)}</p>
        </details>
      )}
      {s.more && (
        <details>
          <summary>Good to know</summary>
          <p>{inline(s.more)}</p>
        </details>
      )}
      {unit && <p className="teach"><a href={`#${s.teach?.replace('/', '/idea-')}`}>Learn this in {unit.label.replace('Sec.', 'Section')} ({unit.title}), idea {idea}</a></p>}
    </article>
  )
}

export function Walk({
  m,
  passages,
  questions,
  spot,
  run,
  reading,
  leaveLabel,
  onMove,
  onFinish,
  onLeave,
}: {
  m: Module
  passages: Passages
  questions: Record<string, Question>
  spot: Spot
  run: string
  // Rereading one idea from a link: no questions, and nothing is saved.
  reading: boolean
  leaveLabel: string
  onMove: (spot: Spot) => void
  onFinish: () => void
  onLeave: () => void
}) {
  const [bar, setBar] = useState<HTMLElement | null>(null)
  const prompts = useStore().prompts
  const c = m.concepts[spot.ci]
  const p = passages[c.p]
  const whole = m.reader?.p === c.p ? passages[m.reader.whole] : undefined
  const stops = c.stops
  const si = Math.min(spot.si, stops.length - 1)
  const s = stops[si]
  const steps = m.concepts.flatMap((concept, ci) => [
    ...concept.stops.map((_, i) => ({ ci, si: i, checking: false })),
    ...(reading ? [] : [{ ci, si: concept.stops.length - 1, checking: true }]),
  ])
  const i = steps.findIndex((x) => x.ci === spot.ci && x.si === si && x.checking === spot.checking)
  const next = () => { if (steps[i + 1]) onMove(steps[i + 1]); else onFinish() }
  const back = () => { if (i > 0) onMove(steps[i - 1]) }
  const toCheck = !!steps[i + 1]?.checking
  useArrows(back, spot.checking || toCheck || i === steps.length - 1 ? undefined : next)

  const q = questions[c.check]
  // The question's text may already be on the page, in full or as part of a longer excerpt.
  const from = q.p ? p.blocks.indexOf(passages[q.p].blocks[0]) : -1
  const samePage = from >= 0 && passages[q.p!].blocks.every((block, n) => p.blocks[from + n] === block)
  const shift = samePage ? from : undefined
  const move = (lines?: number[]) => lines?.map((n) => n + (shift ?? 0))
  const key = `${run}-${c.check}`
  const saved = prompts[m.id]?.key === key ? prompts[m.id].value : undefined
  const opts = saved?.order.map((n) => q.opts[n])
  const drawn = spot.checking && shift !== undefined && opts && saved?.result && saved.pick !== null
    ? drawing(q, opts.find((o) => o.ok)!, opts[saved.pick]) : undefined
  // Once answered, the page moves to the line that settles it.
  const proof = drawn && Math.max(...drawn.right) + (shift ?? 0)
  const asked = spot.checking && shift !== undefined ? move(q.hl) : undefined

  return (
    <>
      <Reader
        key={p.id}
        p={p}
        whole={whole ?? p}
        title={c.title}
        look={c.look}
        at={proof ? [proof, proof] : asked ? [asked[0], asked.at(-1)!] : s.at}
        head={!proof && !asked && s.head}
        step={`${c.id}-${si}-${spot.checking}-${proof ?? ''}`}
        lit={!spot.checking}
        hl={asked}
        draw={drawn && { right: move(drawn.right)!, wrong: move(drawn.wrong) }}
        wholeHref={whole && ((line) => `#${m.id}/act-${line}`)}
        onLine={spot.checking ? undefined : (line) => {
          const n = stops.findIndex((x) => !x.head && line >= x.at[0] && line <= x.at[1])
          if (n >= 0 && !(!s.head && line >= s.at[0] && line <= s.at[1])) onMove({ ...spot, si: n })
        }}
      >
        {spot.checking && bar ? (
          <QuestionCard
            key={key}
            q={q}
            passage={passages[q.p ?? '']}
            annot="full"
            persist={{ owner: m.id, key }}
            label={`Check · idea ${spot.ci + 1} of ${m.concepts.length}`}
            margin={{ bar, shift }}
            onDone={next}
            onSkip={next}
          />
        ) : <NoteCard key={s.t} s={s} passages={passages} />}
      </Reader>
      <div className="bar-slot" ref={setBar}>
        {!spot.checking && (
          <Bar
            left={
              <div className="ideas">
                <Cells at={spot.ci} total={m.concepts.length} label="Lesson progress" />
                <span>Idea {spot.ci + 1} of {m.concepts.length}</span>
                <span className="hint">Note {si + 1} of {stops.length}. Arrow keys work too.</span>
              </div>
            }
          >
            {reading && <button type="button" className="btn dark big" onClick={onLeave}>{leaveLabel}</button>}
            {i > 0 && <button type="button" className="btn dark big" onClick={back}>Back</button>}
            {toCheck && <button type="button" className="btn dark big" onClick={() => { if (steps[i + 2]) onMove(steps[i + 2]); else onFinish() }}>Skip check</button>}
            <button type="button" className="btn hot big" onClick={next}>
              {toCheck ? 'Check yourself' : i === steps.length - 1 ? 'Finish' : 'Next'}
            </button>
          </Bar>
        )}
      </div>
    </>
  )
}

// The reading room: the whole law, every line with a note.
export function ActRead({ m, passages, line, go }: { m: Module; passages: Passages; line: number; go: (hash: string) => void }) {
  const reader = m.reader!
  const p = passages[reader.whole]
  const stopAt = (n: number) => Math.max(0, reader.stops.findIndex((x) => n >= x.at[0] && n <= x.at[1]))
  const [i, setI] = useState(() => stopAt(line))
  const s = reader.stops[i]
  const last = i === reader.stops.length - 1
  function move(to: number) {
    if (!reader.stops[to] || to === i) return
    setI(to)
    // Keeps the place, so coming back from a linked lesson lands here.
    window.history.replaceState(null, '', `#${m.id}/act-${reader.stops[to].at[0]}`)
  }
  useArrows(() => move(i - 1), () => move(i + 1))
  return (
    <>
      <Reader
        p={p}
        whole={p}
        title="The TAKE IT DOWN Act, start to finish"
        look="Every line has a note. Tap a line to jump to it, or tap a reference to see where it leads."
        at={s.at}
        step={String(i)}
        jump={(n) => move(stopAt(n))}
        onLine={(n) => move(stopAt(n))}
      >
        <NoteCard key={s.t} s={s} passages={passages} />
      </Reader>
      <Bar
        left={
          <div className="ideas act-place">
            <Cells at={i} total={reader.stops.length} label="Notes read" />
            <span>Note {i + 1} of {reader.stops.length}</span>
          </div>
        }
      >
        <button type="button" className="btn dark big" onClick={() => go(`#${m.id}`)}>Back to section</button>
        {i > 0 && <button type="button" className="btn dark big" onClick={() => move(i - 1)}>Back</button>}
        <button type="button" className="btn hot big" onClick={() => last ? go(`#${m.id}`) : move(i + 1)}>{last ? 'Finish' : 'Next'}</button>
      </Bar>
    </>
  )
}
