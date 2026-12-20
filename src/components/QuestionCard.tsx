import { useEffect, useRef, useState } from 'react'
import { inline } from '../marks'
import { recordAnswer } from '../store'
import type { Annot, Option, Question } from '../types'
import { PASSAGES } from '../content'
import { BillPage, type Draw } from './BillPage'
import { Bar } from './ui'
import { lineY, useMeasure } from './useLines'

const TIER = ['', 'Recognize', 'Near miss', 'Trace', 'Execute', 'Trap']

function shuffle<T>(xs: T[]) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export type Result = { right: boolean; sure: boolean }

function lineList(ls: number[]) {
  const s = [...ls].sort((a, b) => a - b)
  if (s.length === 1) return `line ${s[0]}`
  return s[s.length - 1] - s[0] === s.length - 1 ? `lines ${s[0]}–${s[s.length - 1]}` : `lines ${s.slice(0, -1).join(', ')} and ${s[s.length - 1]}`
}

// Falls back to the question's highlighted lines when the answer has none of its own.
function drawing(q: Question, right: Option, picked: Option): Draw | undefined {
  const r = right.at ?? q.hl
  if (!q.p || !r?.length) return undefined
  return { right: r, wrong: picked === right ? undefined : picked.at }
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
  q,
  right,
  picked,
  draw,
  label,
  onContinue,
  onClose,
}: {
  q: Question
  right: Option
  picked: Option
  draw?: Draw
  label?: string
  onContinue: () => void
  onClose: () => void
}) {
  const box = useRef<HTMLDivElement>(null)
  const p = q.p ? PASSAGES[q.p] : undefined
  const members = draw ? [...new Set([...draw.right, ...(draw.wrong ?? [])])].sort((a, b) => a - b) : []
  const span = members.length ? members[members.length - 1] - members[0] + 1 : 0
  const only = span > 7 ? members : Array.from({ length: span }, (_, i) => members[0] + i)

  useEffect(() => {
    // Focus without scrolling, so a phone opens on the headline and not on the button.
    box.current?.querySelector<HTMLElement>('.take-actions button')?.focus({ preventScroll: true })
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  function trap(e: React.KeyboardEvent) {
    if (e.key === 'Escape') onClose()
    if (e.key !== 'Tab') return
    const f = box.current?.querySelectorAll<HTMLElement>('button, a[href]')
    if (!f?.length) return
    const [first, final] = [f[0], f[f.length - 1]]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      final.focus()
    } else if (!e.shiftKey && document.activeElement === final) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="takeover" role="dialog" aria-modal="true" aria-labelledby="take-h" ref={box} onKeyDown={trap}>
      <p className="take-top">
        <span>{label}</span>
        <span>A confident miss</span>
      </p>
      <div className="take-main">
        <div>
          <h2 id="take-h">
            You were{' '}
            <br />
            sure.
          </h2>
          <p>That makes this the one most worth fixing. It is first in your review queue.</p>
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
          See all {q.opts.length} explanations
        </button>
      </div>
    </div>
  )
}

export function QuestionCard({
  q,
  annot = 'none',
  onDone,
  onSkip,
  label,
  from,
}: {
  q: Question
  annot?: Annot
  onDone: (r: Result) => void
  onSkip?: () => void
  label?: string
  from?: string
}) {
  const [opts] = useState(() => shuffle(q.opts))
  const [pick, setPick] = useState<number | null>(null)
  const [res, setRes] = useState<Result | null>(null)
  const [take, setTake] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const cont = useRef<HTMLButtonElement>(null)
  const p = q.p ? PASSAGES[q.p] : undefined
  const level = q.annot ?? annot
  const right = opts.find((o) => o.ok) ?? opts[0]
  const draw = res && pick !== null ? drawing(q, right, opts[pick]) : undefined
  const anchor = q.hl?.length ? q.hl[q.hl.length - 1] : undefined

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
    recordAnswer(q.id, ok, sure)
    setRes({ right: ok, sure })
    if (!ok && sure) setTake(true)
  }

  function close() {
    setTake(false)
    requestAnimationFrame(() => cont.current?.focus())
  }

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
      // Let Enter activate focused links and buttons.
      const on = e.target instanceof Element ? e.target.closest('a[href], button') : null
      if (e.key === 'Enter' && on) return
      const n = Number(e.key)
      if (e.key === 'Enter') e.preventDefault()
      if (!res && n >= 1 && n <= opts.length) setPick(n - 1)
      else if (!res && pick !== null && e.key === 'Enter') check(true)
      else if (!res && pick !== null && (e.key === 'g' || e.key === 'G')) check(false)
      else if (res && e.key === 'Enter') onDone(res)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  return (
    <>
      <div className={`qwrap ${p ? 'has-page' : 'no-page'}`} ref={wrap}>
        {p && (
          <div className="qbill" data-watch>
            {/* On a phone the card sits below the bill, so the question is previewed above it. */}
            <p className="qlead" aria-hidden="true">
              {inline(q.ask)}
            </p>
            <BillPage p={p} annot={level} focus={q.focus} hl={q.hl} draw={draw} />
          </div>
        )}
        {link && (
          <svg className="qlink" aria-hidden="true">
            <path d={`M${link.x1} ${link.y1}H${(link.x1 + link.x2) / 2}V${link.y2}H${link.x2}`} />
            <circle cx={link.x1} cy={link.y1} r="5" />
          </svg>
        )}
        <section className="qcard" data-watch aria-live="polite">
          <p className="qmeta">
            <span>{q.hl?.length ? `Comment on ${lineList(q.hl)}` : p ? 'Comment on this page' : 'Question'}</span>
            <Tier n={q.tier} />
          </p>
          <div className="qask">
            {from && <p className="qfrom">{from}</p>}
            <h2>{inline(q.ask)}</h2>
          </div>
          <ul className="opts">
            {opts.map((o, i) => {
              const state = res ? (o.ok ? 'right' : i === pick ? 'wrong' : 'other') : i === pick ? 'picked' : ''
              return (
                <li key={i} className={`opt ${state}`}>
                  <button type="button" disabled={!!res} onClick={() => setPick(i)} aria-pressed={i === pick}>
                    <span className="key" aria-hidden="true">
                      {state === 'right' ? '+' : state === 'wrong' ? '−' : i + 1}
                    </span>
                    <span className="otext">
                      {state === 'right' && <span className="vh">Correct answer: </span>}
                      {state === 'wrong' && <span className="vh">Your answer, not correct: </span>}
                      <span className="ot">{inline(o.t)}</span>
                    </span>
                  </button>
                  {res && <p className="why">{inline(o.why)}</p>}
                </li>
              )
            })}
          </ul>
        </section>
      </div>
      {!res ? (
        <Bar
          left={
            <>
              <b>{label}</b>
              <span className="hint">Keys: 1–{opts.length} to pick</span>
            </>
          }
        >
          {onSkip && (
            <button type="button" className="btn dark big skip-check" onClick={onSkip}>
              Skip check
            </button>
          )}
          <button type="button" className="btn dark big" disabled={pick === null} onClick={() => check(false)}>
            Check, I'm guessing <kbd>G</kbd>
          </button>
          <button type="button" className="btn hot big" disabled={pick === null} onClick={() => check(true)}>
            Check, I'm sure <kbd>Enter</kbd>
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
                {res.right && !res.sure && 'You guessed right, so it will come back for review.'}
                {!res.right && res.sure && 'These are the most worth fixing, so it is first in your review queue.'}
                {!res.right && !res.sure && 'It will come back later in this session and in review.'}
                {res.right && res.sure && 'Read the other explanations if any option tempted you.'}
              </span>
            </p>
          }
        >
          <button type="button" className="btn hot big" ref={cont} onClick={() => onDone(res)} autoFocus={!take}>
            Continue
          </button>
        </Bar>
      )}
      {res && take && pick !== null && (
        <Takeover q={q} right={right} picked={opts[pick]} draw={draw} label={label} onContinue={() => onDone(res)} onClose={close} />
      )}
    </>
  )
}
