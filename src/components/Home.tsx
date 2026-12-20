import { calibration, ICONS, nextOf, statusOf, titleName } from '../progress'
import { dueCards, useStore } from '../store'
import { OUTLINE } from '../content/outline'
import { Dome, type Stone } from './Dome'
import { Icon, Stat } from './ui'

const ITEMS = OUTLINE[0].titles.flatMap((t) => t.items)
const VERB = ['Start', 'Continue', 'Continue', 'Continue'] as const

export function Home({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const due = dueCards(s).length
  const cal = calibration(s)
  const next = nextOf(ITEMS, s)
  const stones: Stone[] = ITEMS.map((item, n) => ({ item, n, status: statusOf(item, s.modules[item.id]), next: item === next }))
  const passed = stones.filter((x) => x.status.kind === 'passed').length
  const up = stones.find((x) => x.next)

  return (
    <main className="home fill">
      <div className="home-top">
        <div className="home-side">
          <div>
            <h1>
              Build{' '}
              <br />
              the{' '}
              <br />
              dome
            </h1>
            <p className="lede">
              {ITEMS.length === 19 ? 'Nineteen' : ITEMS.length} sections, from the steps to the statue. Pass one and it turns
              solid.
            </p>
          </div>
          <div className="home-next">
            {up ? (
              <>
                <p className="eyebrow">Next stone</p>
                <p className="next-title">{up.item.title}</p>
                <p className="next-note">
                  Section {up.n}. {up.status.text}.
                </p>
                <button type="button" className="btn hot big" onClick={() => go(`#${up.item.id}`)}>
                  {VERB[up.status.steps] ?? 'Continue'} Section {up.n}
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

      <nav className="sections" aria-label="All sections">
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
          <span>Procedure. Five optional units, on their own map.</span>
        </a>
      </nav>
    </main>
  )
}
