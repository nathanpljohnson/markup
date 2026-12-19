import { useState } from 'react'
import { inline } from '../marks'
import { updateModule, useStore } from '../store'
import type { Module } from '../types'
import { BUILT, MODULES, PASSAGES, QUESTIONS } from '../content'
import { BillPage } from './BillPage'
import { QuestionCard, type Result } from './QuestionCard'

type Phase = 'intro' | 'pretest' | 'lesson' | 'drill' | 'gauntlet' | 'done'
type Item = { id: string; attempt: number }

const STEPS: { id: Phase; label: string }[] = [
  { id: 'pretest', label: 'Pretest' },
  { id: 'lesson', label: 'Lesson' },
  { id: 'drill', label: 'Drill' },
  { id: 'gauntlet', label: 'Gauntlet' },
]

const PASS = 0.8

function cumulative(m: Module) {
  const earlier = BUILT.filter((b) => b.num < m.num)
  const pool = earlier.flatMap((b) => b.gauntlet)
  return pool.sort(() => Math.random() - 0.5).slice(0, Math.min(2, pool.length))
}

export function Runner({ m, go }: { m: Module; go: (hash: string) => void }) {
  const store = useStore()
  const prog = store.modules[m.id] ?? {}
  const [phase, setPhase] = useState<Phase>('intro')
  const [queue, setQueue] = useState<Item[]>([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState({ right: 0, total: 0, missed: [] as string[] })
  const [ci, setCi] = useState(0)
  const [checking, setChecking] = useState(false)
  const [last, setLast] = useState<Phase>('intro')

  function start(p: Phase) {
    setPhase(p)
    setIdx(0)
    setScore({ right: 0, total: 0, missed: [] })
    setCi(0)
    setChecking(false)
    const ids =
      p === 'pretest' ? m.pretest : p === 'drill' ? m.drill : p === 'gauntlet' ? [...m.gauntlet, ...cumulative(m)].sort(() => Math.random() - 0.5) : []
    setQueue(ids.map((id) => ({ id, attempt: 0 })))
    window.scrollTo(0, 0)
  }

  function answered(r: Result) {
    const it = queue[idx]
    const first = it.attempt === 0
    const s = { ...score }
    if (first) {
      s.total++
      if (r.right) s.right++
      else s.missed.push(it.id)
    }
    setScore(s)
    let q = queue
    if (!r.right && phase === 'drill' && it.attempt < 2) {
      q = [...queue]
      q.splice(Math.min(idx + 4, q.length), 0, { id: it.id, attempt: it.attempt + 1 })
      setQueue(q)
    }
    if (idx + 1 < q.length) {
      setIdx(idx + 1)
      window.scrollTo(0, 0)
      return
    }
    finish(phase, s)
  }

  function finish(p: Phase, s: typeof score) {
    const pct = s.total ? s.right / s.total : 0
    if (p === 'pretest') updateModule(m.id, { pretest: pct })
    if (p === 'drill') updateModule(m.id, { drillDone: true })
    if (p === 'gauntlet') updateModule(m.id, { gauntletBest: pct, ...(pct >= PASS ? { passed: true } : {}) })
    setLast(p)
    setPhase(p === 'pretest' ? 'intro' : 'done')
    setQueue([])
    if (p === 'pretest') setScore(s)
    window.scrollTo(0, 0)
  }

  const next = MODULES.find((x) => x.num === m.num + 1 && BUILT.includes(x))
  const item = queue[idx]
  const q = item ? QUESTIONS[item.id] : undefined
  const frac = idx / Math.max(queue.length, 1)
  const drillAnnot = frac < 0.34 ? 'full' : frac < 0.67 ? 'focus' : 'none'

  return (
    <div className="runner">
      <header className="runner-head">
        <button type="button" className="link" onClick={() => go('#course')}>
          ← Course
        </button>
        <p className="runner-title">
          <span className="secno">Sec. {m.num}.</span> {m.title}
        </p>
        <nav className="steps" aria-label="Module steps">
          {STEPS.map((s) => (
            <button
              type="button"
              key={s.id}
              className={`step ${phase === s.id ? 'on' : ''}`}
              onClick={() => start(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        {(phase === 'pretest' || phase === 'drill' || phase === 'gauntlet') && (
          <div className="bar" role="progressbar" aria-valuenow={idx} aria-valuemax={queue.length}>
            <span style={{ width: `${(idx / Math.max(queue.length, 1)) * 100}%` }} />
          </div>
        )}
      </header>

      {phase === 'intro' && (
        <section className="intro band-tight">
          <div className="intro-main">
            <p className="kicker">Track 1 · Reading bill text</p>
            <h1>{m.title}</h1>
            <p className="lede">{m.blurb}</p>
            <h2 className="h-small">After this module you can</h2>
            <ul className="objectives">
              {m.objectives.map((o, i) => (
                <li key={i}>{inline(o)}</li>
              ))}
            </ul>
          </div>
          <aside className="intro-side">
            {score.total > 0 ? (
              <>
                <p className="big">
                  {score.right}/{score.total}
                </p>
                <p>on the pretest.</p>
                {score.right / score.total >= PASS ? (
                  <>
                    <p>You already know most of this. Prove it on the gauntlet, or take the lesson anyway.</p>
                    <button type="button" className="btn primary" onClick={() => start('gauntlet')}>
                      Skip to gauntlet
                    </button>
                    <button type="button" className="btn" onClick={() => start('lesson')}>
                      Take the lesson
                    </button>
                  </>
                ) : (
                  <>
                    <p>Good: guessing first makes the lesson stick better. The ones you missed are covered next.</p>
                    <button type="button" className="btn primary" onClick={() => start('lesson')}>
                      Start the lesson
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <p className="side-head">Start with a 5-question pretest</p>
                <p>
                  Trying before you're taught improves what you keep, even when you miss. Score 4 or more and you can
                  skip straight to the gauntlet.
                </p>
                <button type="button" className="btn primary" onClick={() => start('pretest')}>
                  Take the pretest
                </button>
                <button type="button" className="btn" onClick={() => start('lesson')}>
                  Go straight to the lesson
                </button>
                {prog.passed && <p className="note">Passed before, best {Math.round((prog.gauntletBest ?? 0) * 100)}%.</p>}
              </>
            )}
          </aside>
        </section>
      )}

      {(phase === 'pretest' || phase === 'drill' || phase === 'gauntlet') && q && (
        <QuestionCard
          key={`${item.id}-${item.attempt}-${idx}`}
          q={q}
          annot={phase === 'drill' ? drillAnnot : 'none'}
          label={`${phase === 'pretest' ? 'Pretest' : phase === 'drill' ? 'Drill' : 'Gauntlet'} · ${idx + 1} of ${queue.length}${item.attempt ? ' · second look' : ''}`}
          onDone={answered}
        />
      )}

      {phase === 'lesson' && (() => {
        const c = m.concepts[ci]
        const p = c.p ? PASSAGES[c.p] : undefined
        if (checking) {
          return (
            <QuestionCard
              key={c.check}
              q={QUESTIONS[c.check]}
              annot="full"
              label={`Check · concept ${ci + 1} of ${m.concepts.length}`}
              onDone={() => {
                setChecking(false)
                if (ci + 1 < m.concepts.length) setCi(ci + 1)
                else {
                  updateModule(m.id, { lessonDone: true })
                  start('drill')
                }
                window.scrollTo(0, 0)
              }}
            />
          )
        }
        return (
          <div className={`lesson ${p ? 'has-page' : ''}`}>
            {p && (
              <div className="qpage">
                <BillPage p={p} annot={c.focus ? 'focus' : 'full'} focus={c.focus} hl={c.hl} />
              </div>
            )}
            <article className="concept">
              <p className="qmeta">
                <span>
                  Concept {ci + 1} of {m.concepts.length}
                </span>
              </p>
              <h2>{c.title}</h2>
              {c.body.map((b, i) =>
                b.startsWith('- ') ? (
                  <p key={i} className="bullet">
                    {inline(b.slice(2))}
                  </p>
                ) : (
                  <p key={i}>{inline(b)}</p>
                ),
              )}
              <div className="actions">
                <button type="button" className="btn primary" onClick={() => setChecking(true)}>
                  Check yourself
                </button>
                {ci > 0 && (
                  <button type="button" className="btn" onClick={() => setCi(ci - 1)}>
                    Back
                  </button>
                )}
              </div>
            </article>
          </div>
        )
      })()}

      {phase === 'done' && (() => {
        const pct = score.right / Math.max(score.total, 1)
        const passed = pct >= PASS
        return (
          <section className="done band-tight">
            <p className="big">
              {score.right}/{score.total}
            </p>
            {last === 'drill' ? (
              <>
                <h1>Drill complete.</h1>
                <p>
                  {score.right} of {score.total} right on the first try. Misses came back for a second look, and the
                  annotations faded as you went. The gauntlet is plain text, no help, with questions from earlier sections
                  mixed in. Pass mark is 80%.
                </p>
              </>
            ) : (
              <>
                <h1>{passed ? `Section ${m.num} passed.` : 'Not passed yet.'}</h1>
                <p>
                  {passed
                    ? 'It will show as passed on the course page. Missed items still go to review.'
                    : 'You need 80%. Review the misses below, then try again. Questions come back in a new order.'}
                </p>
              </>
            )}
            {score.missed.length > 0 && (
              <>
                <h2 className="h-small">Wrong on the first try, now in your review queue</h2>
                <ul className="missed">
                  {score.missed.map((id) => (
                    <li key={id}>{inline(QUESTIONS[id].ask)}</li>
                  ))}
                </ul>
              </>
            )}
            <div className="actions">
              {last === 'drill' && (
                <button type="button" className="btn primary" onClick={() => start('gauntlet')}>
                  Take the gauntlet
                </button>
              )}
              {last === 'gauntlet' && !passed && (
                <button type="button" className="btn primary" onClick={() => start('gauntlet')}>
                  Retry the gauntlet
                </button>
              )}
              {last === 'gauntlet' && passed && next && (
                <button type="button" className="btn primary" onClick={() => go(`#${next.id}`)}>
                  Next: {next.title}
                </button>
              )}
              <button type="button" className="btn" onClick={() => go('#course')}>
                Back to course
              </button>
            </div>
          </section>
        )
      })()}
    </div>
  )
}
