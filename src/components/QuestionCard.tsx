import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { inline } from '../marks'
import { getState, recordAnswer, savePrompt } from '../store'
import { shuffled } from '../content/load'
import type { PromptState, Result } from '../session'
import type { Annot, Option, Passage, Question } from '../types'
import { drawing } from '../draw'
import { BillPage, type Draw } from './BillPage'
import { Bar } from './ui'
import { lineY, useMeasure } from './useLines'

const TIER = ['', 'Recognize', 'Near miss', 'Trace', 'Execute', 'Trap']

function lineList(ls: number[]) {
  const s = [...ls].sort((a, b) => a - b)
  if (s.length === 1) return `line ${s[0]}`
  return s[s.length - 1] - s[0] === s.length - 1 ? `lines ${s[0]}–${s[s.length - 1]}` : `lines ${s.slice(0, -1).join(', ')} and ${s[s.length - 1]}`
}

function Tier({ n }: { n: number }) {
  return (
    <span className="tier" title={`Difficulty ${n} of 5`}>
      <span className="ticks" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <i key={i} className={i <= n ? 'on' : ''} />
        ))}
      </span>
      <span className="vh">Difficulty {n} of 5: </span>
      {TIER[n]}
    </span>
  )
}

// Only for confident misses. It covers the screen once, then gets out of the way.
function Takeover({
  passage,
  optionCount,
  right,
  picked,
  draw,
  label,
  onContinue,
  onClose,
}: {
  passage?: Passage
  optionCount: number
  right: Option
  picked: Option
  draw?: Draw
  label?: string
  onContinue: () => void
  onClose: () => void
}) {
  const box = useRef<HTMLDialogElement>(null)
  const p = passage
  const members = draw ? [...new Set([...draw.right, ...(draw.wrong ?? [])])].sort((a, b) => a - b) : []
  const span = members.length ? members[members.length - 1] - members[0] + 1 : 0
  const only = span > 7 ? members : Array.from({ length: span }, (_, i) => members[0] + i)

  useEffect(() => {
    const dialog = box.current
    dialog?.showModal()
    dialog?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <dialog className="takeover" aria-labelledby="take-h" ref={box} onCancel={(event) => { event.preventDefault(); onClose() }}>
      <p className="take-top">
        <span>{label}</span>
        <span>A confident miss</span>
      </p>
      <div className="take-main">
        <div>
          <h2 id="take-h" tabIndex={-1}>{'You were\nsure.'}</h2>
          <p>This question is due now in Review.</p>
        </div>
        <div className="take-paper">
          {p && only.length > 0 && <BillPage p={p} annot="none" only={only} draw={draw} legend={false} source={false} />}
          <div className="take-fix">
            <p className="was">
              <span className="vh">You picked: </span>
              <s>{inline(picked.t)}</s>
            </p>
            <p className="now">
              <span className="vh">The answer: </span>
              <ins>{inline(right.t)}</ins>
            </p>
            <p>{inline(right.why)}</p>
          </div>
        </div>
      </div>
      <div className="take-actions">
        <button type="button" className="btn paper big" onClick={onContinue}>
          Continue
        </button>
        <button type="button" className="btn dark big" onClick={onClose}>
          See all {optionCount} explanations
        </button>
      </div>
    </dialog>
  )
}

export function QuestionCard({
  q,
  passage: p,
  annot = 'none',
  hideHints = false,
  repeatMiss = false,
  persist,
  onDone,
  onSkip,
  label,
  from,
  margin,
}: {
  q: Question
  passage?: Passage
  annot?: Annot
  hideHints?: boolean
  repeatMiss?: boolean
  persist?: { owner: string; key: string }
  onDone: (r: Result) => void
  onSkip?: () => void
  label?: string
  from?: string
  // Set when the card sits beside a page that is already open. `shift` turns the question's line
  // numbers into that page's; without it the question brings its own excerpt.
  margin?: { bar: HTMLElement; shift?: number }
}) {
  const [prompt, setPrompt] = useState<PromptState>(() => {
    const saved = persist && getState().prompts[persist.owner]
    if (saved && saved.key === persist?.key && saved.value.order.length === q.opts.length &&
        saved.value.order.every((i) => q.opts[i])) return saved.value
    return { order: shuffled(q.opts.map((_, i) => i)), pick: null }
  })
  const opts = prompt.order.map((i) => q.opts[i])
  const { pick, result: res, correction: take } = prompt
  const wrap = useRef<HTMLDivElement>(null)
  const cont = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const passageHeading = useRef<HTMLParagraphElement>(null)
  const needsEvidence = !!q.evidence && !!p && prompt.evidence === undefined
  const level = hideHints ? 'none' : q.annot ?? annot
  const questionMarks = hideHints && !res ? 'none' : 'full'
  const highlight = hideHints ? undefined : q.hl
  const update = (value: PromptState) => {
    setPrompt(value)
    if (persist) savePrompt(persist.owner, persist.key, value)
  }

  const inMargin = !!margin
  useEffect(() => {
    heading.current?.focus({ preventScroll: inMargin })
  }, [inMargin])

  const owner = persist?.owner
  const promptKey = persist?.key
  useEffect(() => {
    if (owner && promptKey && getState().prompts[owner]?.key !== promptKey) {
      savePrompt(owner, promptKey, prompt)
    }
  }, [owner, promptKey, prompt])

  const right = opts.find((o) => o.ok) ?? opts[0]
  const draw = res && pick !== null ? drawing(q, right, opts[pick]) ?? (q.evidence ? { right: [q.evidence] } : undefined) : undefined
  const anchor = highlight?.at(-1)

  // The line from the bill to the comment: out from the last highlighted line, up to the card.
  const link = useMeasure(
    wrap,
    (el) => {
      const bill = el.querySelector('.qbill')?.getBoundingClientRect()
      const card = el.querySelector('.qcard')?.getBoundingClientRect()
      const y = anchor ? lineY(el, anchor) : null
      if (!bill || !card || y === null || card.left <= bill.right) return null
      const o = el.getBoundingClientRect()
      return { x1: Math.round(bill.right - o.left), y1: y, x2: Math.round(card.left - o.left), y2: Math.round(card.top - o.top + 24) }
    },
    `${q.id}-${!!res}`,
  )

  function check(sure: boolean) {
    if (pick === null || res) return
    const ok = !!opts[pick].ok
    const value = { ...prompt, result: { right: ok, sure }, correction: !ok && sure }
    recordAnswer(q.id, ok, sure, persist && { ...persist, value })
    setPrompt(value)
  }

  function close() {
    update({ ...prompt, correction: false })
    requestAnimationFrame(() => cont.current?.focus())
  }

  function key(e: React.KeyboardEvent) {
    if (res || needsEvidence || e.target instanceof HTMLSelectElement || e.metaKey || e.ctrlKey || e.altKey) return
    const n = Number(e.key)
    if (n >= 1 && n <= opts.length) update({ ...prompt, pick: n - 1 })
    else if (e.key.toLowerCase() === 'g' && pick !== null) check(false)
  }

  const beside = margin?.shift !== undefined
  const Heading = margin ? 'h2' : 'h1'
  const card = (
    <section className="qcard" data-watch onKeyDown={key}>
      <p className="qmeta">
        <span>{margin ? 'Check yourself' : highlight?.length ? `Comment on ${lineList(highlight)}` : p ? 'Comment on this page' : 'Question'}</span>
        <Tier n={q.tier} />
      </p>
      <div className="qask">
        {from && <p className="qfrom">{from}</p>}
        <p className="vh">{label}</p>
        <Heading ref={heading} tabIndex={-1}>{inline(q.ask, questionMarks)}</Heading>
        {p && !margin && <button type="button" className="passage-jump btn plain" onClick={() => passageHeading.current?.focus()}>Jump to passage</button>}
        {draw && <p className="evidence-note">Answer evidence on {lineList(draw.right.map((n) => n + (margin?.shift ?? 0)))}.</p>}
      </div>
      {margin && p && !beside && (
        <div className="inset">
          <BillPage p={p} annot={level} focus={q.focus} hl={highlight} draw={draw} legend={false} />
        </div>
      )}
      {res && q.evidence && <p className="evidence-note">
        {prompt.evidence === q.evidence ? `You identified the controlling line (${q.evidence}).` : `You chose line ${prompt.evidence}. The controlling line is ${q.evidence}.`}
      </p>}
      {needsEvidence ? (
        <form className="evidence-form" onSubmit={(event) => {
          event.preventDefault()
          const line = Number(new FormData(event.currentTarget).get('line'))
          if (!Number.isInteger(line) || line < 1 || line > p.blocks.length) return
          update({ ...prompt, evidence: line })
          requestAnimationFrame(() => wrap.current?.querySelector<HTMLButtonElement>('.opts button')?.focus())
        }}>
          <label htmlFor="evidence-line">Which line controls the answer?</label>
          <select id="evidence-line" name="line" defaultValue="" required>
            <option value="" disabled>Choose a line</option>
            {p.blocks.map((block, i) => block.includes('∗ ∗ ∗') ? null : <option key={i} value={i + 1}>Line {i + 1}</option>)}
          </select>
          <button type="submit" className="btn plain">Show answer choices</button>
        </form>
      ) : <ul className="opts">
        {opts.map((o, i) => {
          const state = res ? (o.ok ? 'right' : i === pick ? 'wrong' : 'other') : i === pick ? 'picked' : ''
          return (
            <li key={i} className={`opt ${state}`}>
              <button type="button" disabled={!!res} onClick={() => update({ ...prompt, pick: i })} aria-pressed={i === pick}>
                <span className="key" aria-hidden="true">
                  {state === 'right' ? '+' : state === 'wrong' ? '−' : i + 1}
                </span>
                <span className="otext">
                  {state === 'right' && <span className="vh">Correct answer: </span>}
                  {state === 'wrong' && <span className="vh">Your answer, not correct: </span>}
                  <span className="ot">{inline(o.t, questionMarks)}</span>
                </span>
              </button>
              {res && <p className="why">{inline(o.why)}</p>}
            </li>
          )
        })}
      </ul>}
    </section>
  )
  const bar = !needsEvidence && (!res ? (
    <Bar
      left={
        <>
          <b>{label}</b>
          <span className="hint">With an answer focused: 1–{opts.length} to pick, G to check a guess</span>
        </>
      }
    >
      {onSkip && (
        <button type="button" className="btn dark big skip-check" onClick={onSkip}>
          Skip check
        </button>
      )}
      <button type="button" className="btn dark big" disabled={pick === null} onClick={() => check(false)}>
        Check, I'm guessing
      </button>
      <button type="button" className="btn hot big" disabled={pick === null} onClick={() => check(true)}>
        Check, I'm sure
      </button>
    </Bar>
  ) : (
    <Bar
      left={
        <p className={`verdict ${res.right ? 'ok' : res.sure ? 'learn' : 'no'}`} role="status">
          <strong>
            {res.right ? (res.sure ? 'Correct.' : 'Correct, on a guess.') : res.sure ? 'Learn this one: a confident miss.' : 'Not quite.'}
          </strong>
          <span>
            {res.right && !res.sure && 'Due for review in one day.'}
            {!res.right && res.sure && 'Due now in Review.'}
            {!res.right && !res.sure && 'Due for review in 12 hours.'}
            {!res.right && repeatMiss && ' You’ll get another look in this drill.'}
            {res.right && res.sure && 'Read the other explanations if any option tempted you.'}
          </span>
        </p>
      }
    >
      {/* The key stops React reusing the Skip check button, so autoFocus runs on a new mount. */}
      <button key="continue" type="button" className="btn hot big" ref={cont} onClick={() => onDone(res)} autoFocus={!take}>
        Continue
      </button>
    </Bar>
  ))

  return (
    <>
      {margin ? card : (
        <div className={`qwrap ${p ? 'has-page' : 'no-page'}`} ref={wrap}>
          {p && (
            <div className="qbill" data-watch>
              {/* On a phone the card sits below the bill, so the question is previewed above it. */}
              <p className="qlead" ref={passageHeading} tabIndex={-1}>
                {inline(q.ask, questionMarks)}
              </p>
              <BillPage p={p} annot={level} focus={q.focus} hl={highlight} draw={draw} />
              <button type="button" className="passage-jump btn plain" onClick={() => heading.current?.focus()}>Back to question</button>
            </div>
          )}
          {link && (
            <svg className="qlink" aria-hidden="true">
              <path d={`M${link.x1} ${link.y1}H${(link.x1 + link.x2) / 2}V${link.y2}H${link.x2}`} />
              <circle cx={link.x1} cy={link.y1} r="5" />
            </svg>
          )}
          {card}
        </div>
      )}
      {margin ? createPortal(bar, margin.bar) : bar}
      {res && take && pick !== null && (
        <Takeover passage={p} optionCount={q.opts.length} right={right} picked={opts[pick]} draw={draw} label={label} onContinue={() => onDone(res)} onClose={close} />
      )}
    </>
  )
}
