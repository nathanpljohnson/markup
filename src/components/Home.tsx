import { useState } from 'react'
import { activeOf, calibration, ICONS, nextOf, statusOf, titleName } from '../progress'
import { dueCards, resetProgress, useStore } from '../store'
import { OUTLINE } from '../content/outline'
import { Dome, type Stone } from './Dome'
import type { Session } from '../session'
import { Icon, Stat } from './ui'

const ITEMS = OUTLINE[0].titles.flatMap((t) => t.items)
const VERB = ['Start', 'Continue', 'Continue', 'Continue'] as const

function action(n: number, steps: number, session?: Session) {
  if (session?.phase === 'lesson') return `Resume lesson · Idea ${session.ci + 1}`
  if (session?.phase === 'drill' || session?.phase === 'gauntlet') {
    return `Resume ${session.phase} · ${session.idx + 1} of ${session.queue.length}`
  }
  return `${VERB[steps] ?? 'Continue'} Section ${n}`
}

export function Home({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const [cleared, setCleared] = useState(false)
  const due = dueCards(s).length
  const cal = calibration(s)
  const unfinished = activeOf(ITEMS, s)
  const next = unfinished ?? nextOf(ITEMS, s)
  const stones: Stone[] = ITEMS.map((item, n) => ({ item, n, status: statusOf(item, s.modules[item.id]), next: item === next }))
  const passed = stones.filter((x) => x.status.kind === 'passed').length
  const up = stones.find((x) => x.next)

  return (
    <main className="home fill">
      <div className="home-top">
        <div className="home-side">
          <div>
            <h1>Learn to read federal bills</h1>
            <p className="lede">Work through annotated legislation, practice on real bill text, and fill in the Capitol dome as you pass each section.</p>
          </div>
          <div className="home-next">
            {up ? (
              <>
                <p className="eyebrow">Next in the course</p>
                <p className="next-title">{up.item.title}</p>
                <p className="next-note">
                  Section {up.n}. {up.status.text}.
                </p>
                <button type="button" className="btn hot big" onClick={() => go(`#${up.item.id}${unfinished ? '/resume' : ''}`)}>
                  {action(up.n, up.status.steps, s.sessions[up.item.id])}
                </button>
              </>
            ) : (
              <>
                <p className="eyebrow">Every written section is passed</p>
                <button type="button" className="btn hot big" onClick={() => go('#reference')}>
                  Open the reference
                </button>
              </>
            )}
            <button type="button" className="browse-outline" onClick={() => document.getElementById('course-outline')?.focus()}>Browse all sections</button>
            <dl className="facts">
              <div>
                <dt>{passed}</dt>
                <dd>of {ITEMS.length} passed</dd>
              </div>
              <div>
                <dt>{cal.pct ?? '–'}</dt>
                <dd>right when you said “I'm sure”. {cal.note}</dd>
              </div>
              <div>
                <dt>{due}</dt>
                <dd>
                  {due === 1 ? 'question' : 'questions'} due.{' '}
                  <a href="#review">{due ? 'Review now' : 'Mixed practice'}</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <Dome stones={stones} />
      </div>

      <nav className="sections" id="course-outline" tabIndex={-1} aria-label="All sections">
        {OUTLINE[0].titles.map((t, ti) => (
          <section key={t.title}>
            <h2>
              <Icon name={ICONS[ti]} size={34} />
              {titleName(t.title)}
            </h2>
            <ol>
              {t.items.map((i) => {
                const x = stones[ITEMS.indexOf(i)]
                const row = (
                  <>
                    <Stat kind={x.next ? 'next' : x.status.kind} />
                    <span className="n">{x.n}</span>
                    <span className="t">{i.title}</span>
                    <span className={`st st-${x.next ? 'next' : x.status.kind}`}>{x.status.text}</span>
                  </>
                )
                return <li key={i.id}>{i.built ? <a href={`#${i.id}`}>{row}</a> : <span>{row}</span>}</li>
              })}
            </ol>
          </section>
        ))}
        <a className="to-congress" href="#congress">
          <b>How Congress moves a bill</b>
          <span>Ten optional units on congressional procedure.</span>
        </a>
        <div className="course-storage">
          <p>Progress is saved in this browser. <a href="#reference/progress">Back up or restore progress</a>.</p>
          <button
            type="button"
            className="btn plain"
            onClick={() => {
              if (!window.confirm('Reset all progress? This clears every section, score, unfinished session, and review question saved in this browser, including the congressional procedure units. It can’t be undone unless you have a backup.')) return
              resetProgress()
              setCleared(true)
            }}
          >
            Reset progress
          </button>
          <span role="status">{cleared && 'Progress reset.'}</span>
        </div>
      </nav>
    </main>
  )
}
