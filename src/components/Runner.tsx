import { useState } from 'react'
import { inline } from '../marks'
import { ICONS, PASS, titleName } from '../progress'
import { updateModule, useStore } from '../store'
import type { Module } from '../types'
import { BUILT, MODULE_OF, MODULES, OUTLINE, PASSAGES, QUESTIONS, TRACK2 } from '../content'
import { BillPage } from './BillPage'
import { Lesson } from './Lesson'
import { QuestionCard, type Result } from './QuestionCard'
import { Bar, Cells, Icon, Logo, Stat, ThemeToggle } from './ui'

type Phase = 'intro' | 'pretest' | 'lesson' | 'drill' | 'gauntlet' | 'done'
type Item = { id: string; attempt: number }
type Step = 'pretest' | 'lesson' | 'drill' | 'gauntlet'
type Score = { right: number; total: number; missed: string[]; log: { id: string; right: boolean }[] }

const STEPS: { id: Step; label: string }[] = [
  { id: 'pretest', label: 'Pretest' },
  { id: 'lesson', label: 'Lesson' },
  { id: 'drill', label: 'Drill' },
  { id: 'gauntlet', label: 'Gauntlet' },
]
const blank = (): Score => ({ right: 0, total: 0, missed: [], log: [] })
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

function cumulative(m: Module) {
  const earlier = BUILT.filter((b) => b.num < m.num)
  const pool = earlier.flatMap((b) => b.gauntlet)
  return pool.sort(() => Math.random() - 0.5).slice(0, Math.min(2, pool.length))
}

const conceptOf = (id: string) => {
  const m = MODULE_OF[id]
  const i = m.concepts.findIndex((c) => c.id === QUESTIONS[id].concept)
  return { m, i, title: m.concepts[i]?.title ?? m.title }
}

// Misses grouped by the idea they test, worst first.
function byIdea(log: Score['log']) {
  const rows = new Map<string, { title: string; m: Module; i: number; marks: boolean[]; missed: string[] }>()
  for (const { id, right } of log) {
    const { m, i, title } = conceptOf(id)
    const key = `${m.id}/${i}`
    const r = rows.get(key) ?? { title, m, i, marks: [], missed: [] }
    r.marks.push(right)
    if (!right) r.missed.push(id)
    rows.set(key, r)
  }
  return [...rows.values()]
    .map((r) => ({ ...r, marks: r.marks.sort((a, b) => Number(b) - Number(a)) }))
    .sort((a, b) => b.missed.length - a.missed.length)
}

export function Runner({ m, go }: { m: Module; go: (hash: string) => void }) {
  const store = useStore()
  const prog = store.modules[m.id] ?? {}
  const [phase, setPhase] = useState<Phase>('intro')
  const [queue, setQueue] = useState<Item[]>([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState<Score>(blank)
  const [ci, setCi] = useState(0)
  const [checking, setChecking] = useState(false)
  const [last, setLast] = useState<Phase>('intro')

  const two = TRACK2.includes(m)
  const home = two ? '#congress' : '#course'
  const items = OUTLINE[two ? 1 : 0].titles.flatMap((t) => t.items)
  const name = items.find((i) => i.id === m.id)?.label.replace('Sec.', 'Section') ?? `Section ${m.num}`
  const title = OUTLINE[0].titles.findIndex((t) => t.items.some((i) => i.id === m.id))
  const place = two ? 'Procedure' : titleName(OUTLINE[0].titles[title].title)

  function start(p: Phase) {
    setPhase(p)
    setIdx(0)
    setScore(blank())
    setCi(0)
    setChecking(false)
    const ids =
      p === 'pretest'
        ? m.pretest
        : p === 'drill'
          ? m.drill
          : p === 'gauntlet'
            ? [...m.gauntlet, ...(two ? [] : cumulative(m))].sort(() => Math.random() - 0.5)
            : []
    setQueue(ids.map((id) => ({ id, attempt: 0 })))
    window.scrollTo(0, 0)
  }

  function advanceLesson() {
    if (ci + 1 < m.concepts.length) {
      setChecking(false)
      setCi(ci + 1)
      window.scrollTo(0, 0)
    } else {
      updateModule(m.id, { lessonDone: true })
      start('drill')
    }
  }

  function answered(r: Result) {
    const it = queue[idx]
    const first = it.attempt === 0
    const s: Score = { ...score, missed: [...score.missed], log: [...score.log] }
    if (first) {
      s.total++
      s.log.push({ id: it.id, right: r.right })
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

  function finish(p: Phase, s: Score) {
    const pct = s.total ? s.right / s.total : 0
    if (p === 'pretest') updateModule(m.id, { pretest: pct })
    if (p === 'drill') updateModule(m.id, { drillDone: true })
    if (p === 'gauntlet') updateModule(m.id, { gauntletBest: pct, ...(pct >= PASS ? { passed: true } : {}) })
    setLast(p)
    setPhase(p === 'pretest' ? 'intro' : 'done')
    setQueue([])
    window.scrollTo(0, 0)
  }

  const next = two ? TRACK2[TRACK2.indexOf(m) + 1] : MODULES.find((x) => x.num === m.num + 1 && BUILT.includes(x))
  const item = queue[idx]
  const q = item ? QUESTIONS[item.id] : undefined
  const frac = idx / Math.max(queue.length, 1)
  const drillAnnot = frac < 0.34 ? 'full' : frac < 0.67 ? 'focus' : 'none'

  const did: Record<Step, boolean> = {
    pretest: prog.pretest !== undefined,
    lesson: !!prog.lessonDone,
    drill: !!prog.drillDone,
    gauntlet: !!prog.passed,
  }
  const scored = phase === 'intro' && score.total > 0
  const strong = scored && score.right / score.total >= PASS
  // What to do next on the intro page: where you left off, or the pretest if you are new here.
  const upNext: Step = strong
    ? 'gauntlet'
    : did.gauntlet
      ? 'gauntlet'
      : did.drill
        ? 'gauntlet'
        : did.lesson
          ? 'drill'
          : did.pretest
            ? 'lesson'
            : 'pretest'
  const detail: Record<Step, string> = {
    pretest: count(m.pretest.length, 'question'),
    lesson: count(m.concepts.length, 'idea'),
    drill: count(m.drill.length, 'question'),
    gauntlet: prog.gauntletBest !== undefined ? `Best ${Math.round(prog.gauntletBest * 100)}%, pass is 80%` : '80% to pass',
  }
  const ACTION: Record<Step, string> = {
    pretest: `Take the ${m.pretest.length}-question pretest`,
    lesson: 'Start the lesson',
    drill: 'Start the drill',
    gauntlet: prog.passed ? 'Run the gauntlet again' : 'Take the gauntlet',
  }
  const preview = m.concepts.map((c) => c.p && PASSAGES[c.p]).find(Boolean)

  const stepper = (
    <ol className="stepper">
      {STEPS.map((s) => (
        <li key={s.id} className={did[s.id] ? 'did' : s.id === upNext ? 'up' : ''}>
          <Stat kind={did[s.id] ? 'passed' : s.id === upNext ? 'next' : 'new'} />
          <span>
            <b>{s.label}</b>
            <span>{detail[s.id]}</span>
          </span>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="runner">
      <header className="topbar run">
        <a href={home} className="brand" aria-label={two ? 'Back to Congress' : 'Back to the course'}>
          <Logo />
        </a>
        <p className="run-title">
          <span>{name}. </span>
          {m.title}
        </p>
        <nav className="steps" aria-label="Section steps">
          {STEPS.map((s) => (
            <button
              type="button"
              key={s.id}
              className={phase === s.id ? 'on' : ''}
              aria-current={phase === s.id ? 'step' : undefined}
              onClick={() => start(s.id)}
            >
              {did[s.id] && (
                <svg width="13" height="13" viewBox="0 0 20 20" role="img" aria-label="Done:">
                  <path d="M3 10.5l5 5L17 4.5" />
                </svg>
              )}
              {s.label}
            </button>
          ))}
        </nav>
        <ThemeToggle />
      </header>
      {(phase === 'pretest' || phase === 'drill' || phase === 'gauntlet') && (
        <Cells at={idx} total={queue.length} label={`${phase} progress`} />
      )}

      {phase === 'intro' && !scored && (
        <>
          <main className="intro fill">
            <div className="intro-top">
              <div>
                <p className="place">
                  <Icon name={two ? 'dome' : ICONS[title]} size={44} />
                  {place}, {name}
                </p>
                <h1>{m.title}</h1>
                <p className="lede">{m.blurb}</p>
              </div>
              <section>
                <h2>After this section you can</h2>
                <ol className="objectives">
                  {m.objectives.map((o, i) => (
                    <li key={i}>{inline(o)}</li>
                  ))}
                </ol>
                {m.reads && (
                  <>
                    <h2 className="reads-head">Read more</h2>
                    <ul className="reads">
                      {m.reads.map((r) => (
                        <li key={r.url}>
                          <a href={r.url} target="_blank" rel="noreferrer">
                            {r.t}
                          </a>
                          <span>{r.by}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            </div>
            {stepper}
          </main>
          <Bar
            left={
              <p className="bar-note">
                {upNext === 'pretest'
                  ? 'Guessing before you are taught makes the lesson stick. Score 4 or more and you can skip to the gauntlet.'
                  : prog.passed
                    ? `Passed, best ${Math.round((prog.gauntletBest ?? 0) * 100)}%. Any step is open above.`
                    : 'Any step is open above.'}
              </p>
            }
          >
            {upNext !== 'lesson' && (
              <button type="button" className="btn dark big" onClick={() => start('lesson')}>
                {did.lesson ? 'Reread the lesson' : 'Go straight to the lesson'}
              </button>
            )}
            <button type="button" className="btn hot big" onClick={() => start(upNext)}>
              {ACTION[upNext]}
            </button>
          </Bar>
        </>
      )}

      {scored && (
        <>
          <main className={`half fill ${preview ? '' : 'alone'}`}>
            {preview && (
              <div className="half-bill">
                <BillPage p={preview} annot="none" legend={false} />
              </div>
            )}
            <div className="half-main">
              <p className={`giant ${strong ? 'ok' : ''}`}>
                {score.right}
                <span>/{score.total}</span>
              </p>
              <h1>{strong ? 'You already know most of this.' : 'Good. Now the lesson will stick.'}</h1>
              <p className="lede">
                {strong
                  ? 'Prove it on the gauntlet, or take the lesson anyway.'
                  : 'Guessing first makes the lesson stick better. The ones you missed are covered next.'}
              </p>
              {score.missed.length > 0 && (
                <section className="slips">
                  <h2>{score.missed.length === 1 ? 'The one you missed' : 'The ones you missed'}</h2>
                  <ul>
                    {[...new Set(score.missed.map((id) => conceptOf(id).i))]
                      .sort((a, b) => a - b)
                      .map((i) => (
                        <li key={i}>
                          {m.concepts[i]?.title} <span>Idea {i + 1}</span>
                        </li>
                      ))}
                  </ul>
                </section>
              )}
              {stepper}
            </div>
          </main>
          <Bar left={<p className="bar-note">{strong ? 'Plain text, 80% to pass.' : `${count(m.concepts.length, 'idea')}, one check each.`}</p>}>
            {strong && (
              <button type="button" className="btn dark big" onClick={() => start('lesson')}>
                Take the lesson
              </button>
            )}
            <button type="button" className="btn hot big" onClick={() => start(strong ? 'gauntlet' : 'lesson')}>
              {strong ? 'Skip to gauntlet' : 'Start the lesson'}
            </button>
          </Bar>
        </>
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

      {phase === 'lesson' &&
        (checking ? (
          <QuestionCard
            key={m.concepts[ci].check}
            q={QUESTIONS[m.concepts[ci].check]}
            annot="full"
            label={`Check · idea ${ci + 1} of ${m.concepts.length}`}
            onDone={advanceLesson}
            onSkip={advanceLesson}
          />
        ) : (
          <>
            <main className="fill lesson-wrap">
              <Lesson key={m.concepts[ci].id} c={m.concepts[ci]} />
            </main>
            <Bar
              left={
                <div className="ideas">
                  <Cells at={ci} total={m.concepts.length} label="Lesson progress" />
                  <span>
                    Idea {ci + 1} of {m.concepts.length}
                  </span>
                </div>
              }
            >
              {ci > 0 && (
                <button
                  type="button"
                  className="btn dark big"
                  onClick={() => {
                    setCi(ci - 1)
                    window.scrollTo(0, 0)
                  }}
                >
                  Back
                </button>
              )}
              <button type="button" className="btn dark big" onClick={advanceLesson}>
                Skip check
              </button>
              <button
                type="button"
                className="btn hot big"
                onClick={() => {
                  setChecking(true)
                  window.scrollTo(0, 0)
                }}
              >
                Check yourself
              </button>
            </Bar>
          </>
        ))}

      {phase === 'done' && last === 'drill' && (
        <>
          <main className="fill drilled">
            <div>
              <h1>Drill complete.</h1>
              <p className="lede">
                {score.right} of {score.total} right on the first try.{' '}
                {score.missed.length > 0 &&
                  `The ${score.missed.length === 1 ? 'miss' : 'misses'} came back for a second look.`}
              </p>
              <ol className="grid16" aria-label="First tries, in order">
                {score.log.map((l, i) => (
                  <li key={i} className={l.right ? 'ok' : 'no'}>
                    {i + 1}
                    <span className="vh">{l.right ? ' right' : ' missed'}</span>
                  </li>
                ))}
              </ol>
              <Missed ids={score.missed} />
            </div>
            <section>
              <h2>You finished without the marks</h2>
              {(
                [
                  ['Full marks', 'full'],
                  ['Relevant only', 'focus'],
                  ['None', 'none'],
                ] as const
              ).map(([t, a]) => (
                <div key={a} className="fade">
                  <p>{t}</p>
                  <BillPage p={PASSAGES['pr-outline']} annot={a} focus={['c', 'e']} only={[10, 11, 12]} legend={false} source={false} />
                </div>
              ))}
              <p>The gauntlet is plain text, no help{two ? '' : ', with questions from earlier sections mixed in'}.</p>
            </section>
          </main>
          <Bar left={<p className="bar-note">80% to pass</p>}>
            <button type="button" className="btn dark big" onClick={() => go(home)}>
              {two ? 'Back to Congress' : 'Back to course'}
            </button>
            <button type="button" className="btn hot big" onClick={() => start('gauntlet')}>
              Take the gauntlet
            </button>
          </Bar>
        </>
      )}

      {phase === 'done' && last === 'gauntlet' && score.right / Math.max(score.total, 1) >= PASS && (
        <main className="fill passed">
          <div className="act">
            <p>
              {name.toUpperCase()}—{m.title.toUpperCase()}
            </p>
            <h1>An Act</h1>
            <p className="act-text">
              That the fellow, having answered{' '}
              <span className="mk mk-t">
                {score.right} of {score.total}
              </span>{' '}
              in plain text, <span className="mk mk-v">has passed</span> {name}.
            </p>
            <div className="ring">
              <svg viewBox="0 0 300 190" aria-hidden="true">
                <path pathLength="1" d="M40 80C50 10 270 0 276 88C282 176 60 190 34 108C20 50 130 18 196 26" />
              </svg>
              <b>{Math.round((score.right / Math.max(score.total, 1)) * 100)}%</b>
            </div>
            <p>Passed. The mark was 80%.</p>
          </div>
          <aside>
            {score.missed.length > 0 ? (
              <Missed ids={score.missed} />
            ) : (
              <>
                <h2>Nothing to fix</h2>
                <p>You did not miss one.</p>
              </>
            )}
            {next && (
              <>
                <h2>Next</h2>
                <p>{next.title}</p>
              </>
            )}
            <div className="stack">
              {next && (
                <button type="button" className="btn hot big" onClick={() => go(`#${next.id}`)}>
                  Open the next section
                </button>
              )}
              <button type="button" className={`btn big ${next ? 'plain' : 'hot'}`} onClick={() => go(home)}>
                {two ? 'Back to Congress' : 'Back to course'}
              </button>
            </div>
          </aside>
        </main>
      )}

      {phase === 'done' && last === 'gauntlet' && score.right / Math.max(score.total, 1) < PASS && (
        <main className="fill slipped">
          <div className="slip-top">
            <div>
              <p className="giant">{Math.round((score.right / Math.max(score.total, 1)) * 100)}%</p>
              <h1>Not passed yet. Here is where it slipped.</h1>
              <p className="lede">
                You got {score.right} of {score.total}. Passing takes {Math.ceil(PASS * score.total - 1e-9)}.
              </p>
            </div>
            <div className="stack row">
              <button type="button" className="btn plain big" onClick={() => start('lesson')}>
                Reread the lesson
              </button>
              <button type="button" className="btn hot big" onClick={() => start('gauntlet')}>
                Retry the gauntlet
              </button>
            </div>
          </div>
          <ul className="ideas-list">
            {byIdea(score.log).map((r) => (
              <li key={`${r.m.id}${r.i}`}>
                <div>
                  <b>{r.title}</b>
                  <span>
                    {r.marks.filter(Boolean).length} of {r.marks.length} right.
                    {r.missed.length > 0 && (r.m.id === m.id ? ` Reread idea ${r.i + 1}.` : ` From Section ${r.m.num}.`)}
                  </span>
                  {r.missed.length > 0 && (
                    <ul>
                      {r.missed.map((id) => (
                        <li key={id}>{inline(QUESTIONS[id].ask)}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className="boxes" aria-hidden="true">
                  {r.marks.map((x, i) => (
                    <i key={i} className={x ? 'ok' : ''} />
                  ))}
                </span>
                <b className={r.missed.length ? 'fix' : 'ok'}>{r.missed.length ? 'Fix' : 'OK'}</b>
              </li>
            ))}
          </ul>
          <p className="after">Every miss is in your review queue. Questions come back in a new order.</p>
        </main>
      )}
    </div>
  )
}

function Missed({ ids }: { ids: string[] }) {
  if (!ids.length) return null
  return (
    <section className="missed">
      <h2>Wrong on the first try, now in your review queue</h2>
      <ul>
        {ids.map((id) => (
          <li key={id}>{inline(QUESTIONS[id].ask)}</li>
        ))}
      </ul>
    </section>
  )
}
