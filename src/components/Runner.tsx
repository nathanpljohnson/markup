import { useEffect, useRef, useState } from 'react'
import { inline } from '../marks'
import { ICONS, PASS, titleName } from '../progress'
import { getState, saveSession, updateModule, useStore } from '../store'
import { blankScore, type Result, type Score, type Session, type Step } from '../session'
import { loadUnit, sectionLink, shuffled, unitOf, type UnitContent } from '../content/load'
import { OUTLINE } from '../content/outline'
import contentIndex from '../../generated/index.json'
import { BillPage } from './BillPage'
import { Lesson } from './Lesson'
import { ActRead, Walk, type Spot } from './Walk'
import { SourceLink } from './SourceLink'
import { QuestionCard } from './QuestionCard'
import { Bar, Cells, Icon, Logo, Stat, ThemeToggle } from './ui'
import { focusMainHeading } from '../focus'

const STEPS: { id: Step; label: string }[] = [
  { id: 'lesson', label: 'Lesson' },
  { id: 'drill', label: 'Drill' },
  { id: 'gauntlet', label: 'Gauntlet' },
]
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

const tracks = OUTLINE.map((division) => division.titles.flatMap((title) => title.items).filter((item) => item.built))
const index: Record<string, (typeof contentIndex)[keyof typeof contentIndex]> = contentIndex

export function Runner({ units, go, idea, act, resumeOnOpen }: { units: UnitContent[]; go: (hash: string) => void; idea?: number; act?: number; resumeOnOpen?: boolean }) {
  const m = units[0].module
  const [content, setContent] = useState(units)
  const QUESTIONS = Object.fromEntries(content.flatMap(({ module }) => module.questions.map((q) => [q.id, q])))
  const PASSAGES = Object.assign({}, ...content.map((unit) => unit.passages)) as UnitContent['passages']
  const conceptOf = (id: string) => {
    const module = content.find((unit) => unit.module.id === unitOf(id))!.module
    const i = module.concepts.findIndex((c) => c.id === QUESTIONS[id].concept)
    return { m: module, i, title: module.concepts[i]?.title ?? module.title }
  }

  // Misses grouped by the idea they test, worst first.
  function byIdea(log: Score['log']) {
    const rows = new Map<string, { title: string; m: typeof m; i: number; marks: boolean[]; missed: string[] }>()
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
  const store = useStore()
  const prog = store.modules[m.id] ?? {}
  const [session, setSession] = useState<Session>(() => {
    const saved = getState().sessions[m.id]
    if (saved && saved.ci < m.concepts.length && saved.queue.every((item) => QUESTIONS[item.id]) &&
        saved.score.log.every((item) => QUESTIONS[item.id])) return saved
    return { run: '', phase: 'intro', queue: [], idx: 0, score: blankScore(), ci: 0, checking: false, last: 'intro' }
  })
  const { queue, idx, score, last, practice } = session
  const [opened, setOpened] = useState(!!resumeOnOpen)
  const [reading, setReading] = useState<number | undefined>(idea)
  const [readingStop, setReadingStop] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Step>()
  const phase = act !== undefined ? 'act' : reading !== undefined ? 'lesson' : opened ? session.phase : 'intro'
  const ci = reading ?? session.ci
  const checking = reading === undefined && session.checking

  function save(patch: Partial<Session>) {
    const next = { ...session, ...patch, updatedAt: Date.now() }
    saveSession(m.id, next)
    setSession(next)
  }

  const two = tracks[1].some((item) => item.id === m.id)
  const home = two ? '#congress' : '#course'
  const items = tracks[two ? 1 : 0]
  const name = items.find((i) => i.id === m.id)?.label.replace('Sec.', 'Section') ?? `Section ${m.num}`
  const title = OUTLINE[0].titles.findIndex((t) => t.items.some((i) => i.id === m.id))
  const place = two ? 'Procedure' : titleName(OUTLINE[0].titles[title].title)

  const firstPhase = useRef(true)
  useEffect(() => {
    if (firstPhase.current) firstPhase.current = false
    else if (phase === 'done' || phase === 'intro') focusMainHeading()
  }, [phase])
  const active = session.phase === 'lesson' || session.phase === 'drill' || session.phase === 'gauntlet'
  const resume = () => {
    setReading(undefined)
    setOpened(true)
    window.scrollTo(0, 0)
  }

  async function start(p: Step, restart = false, retry = false) {
    if (loading) return
    if (active && session.phase === p && !restart) {
      resume()
      return
    }
    if (active && !retry && !window.confirm(`Replace the unfinished ${session.phase}?`)) return
    setError(undefined)
    setLoading(true)
    try {
      const earlier = two ? [] : items.slice(0, items.findIndex((item) => item.id === m.id))
      const seen = new Set(getState().seen)
      const cumulative = p === 'gauntlet' ? shuffled(earlier.flatMap((item) => index[item.id].gauntlet.filter((id) => seen.has(id)))).slice(0, 2) : []
      const holdout = (m.retest ?? []).filter((id) => !seen.has(id))
      const initial = m.gauntlet.filter((id) => !seen.has(id))
      const fresh = [...initial, ...holdout]
      const isPractice = p === 'gauntlet' && fresh.length < m.gauntlet.length
      const pool = isPractice ? [...fresh, ...shuffled([...m.gauntlet, ...(m.retest ?? [])].filter((id) => !fresh.includes(id)))] : fresh
      const ids = p === 'drill' ? m.drill : p === 'gauntlet'
        ? shuffled([...pool.slice(0, m.gauntlet.length), ...cumulative]) : []
      const sources = [...new Set(ids.map(unitOf))].filter((id) => id !== m.id)
      setContent([units[0], ...await Promise.all(sources.map(loadUnit))])
      save({ run: crypto.randomUUID(), phase: p, queue: ids.map((id) => ({ id, attempt: 0 })),
        idx: 0, score: blankScore(), ci: 0, si: 0, checking: false, practice: isPractice })
      resume()
    } catch {
      setError(p)
    } finally {
      setLoading(false)
    }
  }

  function advanceLesson() {
    if (reading !== undefined) {
      if (ci + 1 < m.concepts.length) setReading(ci + 1)
      else setReading(undefined)
    } else if (ci + 1 < m.concepts.length) {
      save({ checking: false, ci: ci + 1 })
    } else {
      updateModule(m.id, { lessonDone: true })
      save({ phase: 'done', last: 'lesson', checking: false })
    }
    window.scrollTo(0, 0)
  }

  function answered(r: Result) {
    const it = queue[idx]
    const updated: Score = { ...score, missed: [...score.missed], log: [...score.log] }
    if (it.attempt === 0) {
      updated.total++
      updated.log.push({ id: it.id, right: r.right })
      if (r.right) updated.right++
      else updated.missed.push(it.id)
    }
    let nextQueue = queue
    if (!r.right && phase === 'drill' && it.attempt < 2) {
      nextQueue = [...queue]
      nextQueue.splice(Math.min(idx + 4, nextQueue.length), 0, { id: it.id, attempt: it.attempt + 1 })
    }
    if (idx + 1 < nextQueue.length) save({ idx: idx + 1, queue: nextQueue, score: updated })
    else {
      const pct = updated.total ? updated.right / updated.total : 0
      if (phase === 'drill') updateModule(m.id, { drillDone: true })
      if (phase === 'gauntlet') {
        updateModule(m.id, practice ? { practiceBest: pct } : { gauntletBest: pct, ...(pct >= PASS ? { passed: true } : {}) })
      }
      save({ last: session.phase, phase: 'done', queue: [], score: updated })
    }
    window.scrollTo(0, 0)
  }

  function walkTo(spot: Spot) {
    if (reading !== undefined) {
      setReading(spot.ci)
      setReadingStop(spot.si)
    } else save(spot)
  }

  const next = items[items.findIndex((item) => item.id === m.id) + 1]
  const practicePassed = (prog.practiceBest ?? 0) >= PASS
  const scorePassed = score.right / Math.max(score.total, 1) >= PASS
  const item = queue[idx]
  const q = item ? QUESTIONS[item.id] : undefined
  const frac = idx / Math.max(queue.length, 1)
  const drillAnnot = frac < 0.34 ? 'full' : frac < 0.67 ? 'focus' : 'none'

  const did: Record<Step, boolean> = {
    lesson: !!prog.lessonDone,
    drill: !!prog.drillDone,
    gauntlet: !!prog.passed || practicePassed,
  }
  // What to do next on the intro page: where you left off, or the lesson if you are new here.
  const upNext: Step = did.gauntlet || did.drill ? 'gauntlet' : did.lesson ? 'drill' : 'lesson'
  const detail: Record<Step, string> = {
    lesson: count(m.concepts.length, 'idea'),
    drill: count(m.drill.length, 'question'),
    gauntlet: prog.gauntletBest !== undefined ? `Cold best ${Math.round(prog.gauntletBest * 100)}%, pass is 80%` : '80% to pass',
  }
  const ACTION: Record<Step, string> = {
    lesson: 'Start the lesson',
    drill: 'Start the drill',
    gauntlet: prog.passed ? 'Run the gauntlet again' : 'Take the gauntlet',
  }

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
              disabled={loading}
              onClick={() => void start(s.id)}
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
      {loading && <p className="route-status" role="status">Loading questions…</p>}
      {error && <p className="route-status" role="alert">
        Questions couldn’t load. <button type="button" className="btn plain" onClick={() => void start(error, true, true)}>Retry</button>
      </p>}

      {phase === 'intro' && (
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
                {m.reader && (
                  <p className="read-act">
                    <a className="btn plain" href={`#${m.id}/act`}>Read the whole Act, with notes</a>
                  </p>
                )}
                <a href={sectionLink(index[m.id].slug)}>Section permalink</a>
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
                          <SourceLink url={r.url}>{r.t}</SourceLink>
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
                {prog.passed
                    ? `Passed, best ${Math.round((prog.gauntletBest ?? 0) * 100)}%. Any step is open above.`
                    : practicePassed
                    ? `Passed in practice, best ${Math.round((prog.practiceBest ?? 0) * 100)}%. Any step is open above.`
                    : 'Any step is open above.'}
              </p>
            }
          >
            {!active && upNext !== 'lesson' && (
              <button type="button" className="btn dark big" onClick={() => void start('lesson')}>
                {did.lesson ? 'Reread the lesson' : 'Go straight to the lesson'}
              </button>
            )}
            {session.phase === 'done' && <button type="button" className="btn dark big" onClick={resume}>View last result</button>}
            {active && (
              <button type="button" className="btn dark big" disabled={loading} onClick={() => void start(session.phase as Step, true)}>
                Restart {session.phase}
              </button>
            )}
            <button type="button" className="btn hot big" disabled={loading} onClick={() => active ? resume() : void start(upNext)}>
              {active ? resumeLabel(session, m.concepts.length) : ACTION[upNext]}
            </button>
          </Bar>
        </>
      )}

      {(phase === 'drill' || phase === 'gauntlet') && q && (
        <main className="assessment">
          <Cells at={idx} total={queue.length} label={`${phase} progress`} />
          <QuestionCard
            key={`${session.run}-${idx}`}
            q={q}
            passage={q.p ? PASSAGES[q.p] : undefined}
            annot={phase === 'drill' ? drillAnnot : 'none'}
            hideHints={phase === 'gauntlet'}
            repeatMiss={phase === 'drill' && item.attempt < 2}
            persist={{ owner: m.id, key: `${session.run}-${idx}-${q.id}` }}
            label={`${phase === 'drill' ? 'Drill' : practice ? 'Practice gauntlet' : 'Gauntlet'} · ${idx + 1} of ${queue.length}${item.attempt ? ' · second look' : ''}`}
            onDone={answered}
          />
        </main>
      )}

      {phase === 'act' && <ActRead m={m} passages={PASSAGES} line={act ?? 1} go={go} />}

      {phase === 'lesson' && m.reader && (
        <Walk
          m={m}
          passages={PASSAGES}
          questions={QUESTIONS}
          spot={{ ci, si: reading !== undefined ? readingStop : session.si ?? 0, checking }}
          run={session.run}
          reading={reading !== undefined}
          leaveLabel={session.phase === 'done' ? 'Back to results' : 'Back to section'}
          onMove={walkTo}
          onFinish={() => {
            if (reading !== undefined) setReading(undefined)
            else {
              updateModule(m.id, { lessonDone: true })
              save({ phase: 'done', last: 'lesson', checking: false })
            }
            window.scrollTo(0, 0)
          }}
          onLeave={() => { setReading(undefined); setOpened(session.phase === 'done') }}
        />
      )}

      {phase === 'lesson' && !m.reader &&
        (checking ? (
          <main className="assessment">
            <QuestionCard
              key={m.concepts[ci].check}
              q={QUESTIONS[m.concepts[ci].check]}
              passage={PASSAGES[QUESTIONS[m.concepts[ci].check].p ?? '']}
              persist={{ owner: m.id, key: `${session.run}-${m.concepts[ci].check}` }}
              annot="full"
              label={`Check · idea ${ci + 1} of ${m.concepts.length}`}
              onDone={advanceLesson}
              onSkip={advanceLesson}
            />
          </main>
        ) : (
          <>
            <main className="fill lesson-wrap">
              <Lesson key={m.concepts[ci].id} c={m.concepts[ci]} passage={PASSAGES[m.concepts[ci].p ?? '']} />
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
                    if (reading !== undefined) setReading(ci - 1)
                    else save({ ci: ci - 1 })
                    window.scrollTo(0, 0)
                  }}
                >
                  Back
                </button>
              )}
              {reading !== undefined && <button type="button" className="btn dark big" onClick={() => { setReading(undefined); setOpened(session.phase === 'done') }}>{session.phase === 'done' ? 'Back to results' : 'Back to section'}</button>}
              <button type="button" className="btn dark big" onClick={advanceLesson}>
                {reading !== undefined ? 'Next idea' : 'Skip check'}
              </button>
              {reading === undefined && <button
                type="button"
                className="btn hot big"
                onClick={() => {
                  save({ checking: true })
                  window.scrollTo(0, 0)
                }}
              >
                Check yourself
              </button>}
            </Bar>
          </>
        ))}

      {phase === 'done' && last === 'lesson' && (
        <main className="fill drilled">
          <h1>Lesson complete</h1>
          <p>Apply the ideas you just covered. The annotations gradually fade in the drill.</p>
          <button type="button" className="btn hot big" disabled={loading} onClick={() => void start('drill')}>Start the drill</button>
          {m.reader && <a className="btn plain big" href={`#${m.id}/act`}>Read the whole Act first</a>}
        </main>
      )}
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
              <Missed questions={score.missed.map((id) => QUESTIONS[id])} />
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
            <button type="button" className="btn hot big" disabled={loading} onClick={() => void start('gauntlet')}>
              Take the gauntlet
            </button>
          </Bar>
        </>
      )}

      {phase === 'done' && last === 'gauntlet' && !practice && scorePassed && (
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
              <Missed questions={score.missed.map((id) => QUESTIONS[id])} />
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

      {phase === 'done' && last === 'gauntlet' && (practice || !scorePassed) && (
        <main className="fill slipped">
          <div className="slip-top">
            <div>
              <p className="giant">{Math.round((score.right / Math.max(score.total, 1)) * 100)}%</p>
              <h1>{practice ? 'Practice complete' : 'Not passed yet. Here is where it slipped.'}</h1>
              <p className="lede">
                You got {score.right} of {score.total}. {practice ? `${scorePassed ? 'Practice pass. ' : ''}Your cold assessment score is unchanged.` : `Passing takes ${Math.ceil(PASS * score.total - 1e-9)}.`}
              </p>
            </div>
            <div className="stack row">
              <button type="button" className="btn plain big" onClick={() => void start('lesson')}>
                Reread the lesson
              </button>
              <button type="button" className="btn hot big" disabled={loading} onClick={() => void start('gauntlet')}>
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
                    {r.missed.length > 0 && r.i >= 0 && (
                      <a href={`#${r.m.id}/idea-${r.i + 1}`}> Reread idea {r.i + 1}{r.m.id !== m.id ? ` in ${r.m.title}` : ''}.</a>
                    )}
                  </span>
                  {r.missed.length > 0 && (
                    <ul>
                      {r.missed.map((id) => (
                        <li key={id}>
                          {inline(QUESTIONS[id].ask)}
                          {QUESTIONS[id].opts.find((option) => option.ok) && (
                            <p>{inline(QUESTIONS[id].opts.find((option) => option.ok)!.why)}</p>
                          )}
                        </li>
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

function Missed({ questions }: { questions: import('../types').Question[] }) {
  if (!questions.length) return null
  return (
    <section className="missed">
      <h2>Questions missed on the first try</h2>
      <ul>{questions.map((q) => <li key={q.id}>{inline(q.ask)}</li>)}</ul>
    </section>
  )
}

function resumeLabel(session: Session, lessonSize: number) {
  if (session.phase === 'lesson') return `Resume lesson · ${session.ci + 1} of ${lessonSize}`
  return `Resume ${session.phase} · ${session.idx + 1} of ${session.queue.length}`
}
