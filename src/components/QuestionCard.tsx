import { useEffect, useState } from 'react'
import { inline } from '../marks'
import { recordAnswer } from '../store'
import type { Annot, Question } from '../types'
import { PASSAGES } from '../content'
import { BillPage } from './BillPage'

const TIER = ['', 'Recognize', 'Near miss', 'Trace', 'Execute', 'Trap']
const KEYS = ['A', 'B', 'C', 'D', 'E']

function shuffle<T>(xs: T[]) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export type Result = { right: boolean; sure: boolean }

export function QuestionCard({
  q,
  annot = 'none',
  onDone,
  label,
}: {
  q: Question
  annot?: Annot
  onDone: (r: Result) => void
  label?: string
}) {
  const [opts] = useState(() => shuffle(q.opts))
  const [pick, setPick] = useState<number | null>(null)
  const [res, setRes] = useState<Result | null>(null)
  const p = q.p ? PASSAGES[q.p] : undefined
  const level = q.annot ?? annot

  function check(sure: boolean) {
    if (pick === null || res) return
    const right = !!opts[pick].ok
    recordAnswer(q.id, right, sure)
    setRes({ right, sure })
  }

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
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
    <div className={`qwrap ${p ? 'has-page' : ''}`}>
      {p && (
        <div className="qpage">
          <BillPage p={p} annot={level} focus={q.focus} hl={q.hl} />
        </div>
      )}
      <section className="qcard" aria-live="polite">
        <p className="qmeta">
          {label && <span>{label}</span>}
          <span className={`tier t${q.tier}`}>
            Tier {q.tier} · {TIER[q.tier]}
          </span>
        </p>
        <h2 className="ask">{inline(q.ask)}</h2>
        <ul className="opts">
          {opts.map((o, i) => {
            const state = res ? (o.ok ? 'right' : i === pick ? 'wrong' : 'other') : i === pick ? 'picked' : ''
            return (
              <li key={i} className={`opt ${state}`}>
                <button
                  type="button"
                  disabled={!!res}
                  onClick={() => setPick(i)}
                  aria-pressed={i === pick}
                >
                  <span className="key">{KEYS[i]}</span>
                  <span className="otext">{inline(o.t)}</span>
                </button>
                {res && <p className="why">{inline(o.why)}</p>}
              </li>
            )
          })}
        </ul>
        {!res ? (
          <div className="actions">
            <button type="button" className="btn primary" disabled={pick === null} onClick={() => check(true)}>
              Check, I'm sure
            </button>
            <button type="button" className="btn" disabled={pick === null} onClick={() => check(false)}>
              Check, I'm guessing
            </button>
          </div>
        ) : (
          <div className={`verdict ${res.right ? 'ok' : 'no'}`}>
            <p>
              <strong>{res.right ? 'Correct.' : 'Not quite.'}</strong>{' '}
              {res.right && !res.sure && 'You guessed right, so it will come back for review.'}
              {!res.right && res.sure && 'A confident miss. These are the most worth fixing, so it is first in your review queue.'}
              {!res.right && !res.sure && 'It will come back later in this session and in review.'}
              {res.right && res.sure && 'Read the other explanations if any option tempted you.'}
            </p>
            <button type="button" className="btn primary" onClick={() => onDone(res)} autoFocus>
              Continue
            </button>
          </div>
        )}
        <p className="hint">Keys: 1–{opts.length} to pick, Enter if sure, G if guessing.</p>
      </section>
    </div>
  )
}
