import { dueCards, useStore, type ModuleProgress } from '../store'
import { OUTLINE } from '../content'

function status(p?: ModuleProgress) {
  if (!p) return { cls: '', text: 'Not started' }
  if (p.passed) return { cls: 'passed', text: `Passed · ${Math.round((p.gauntletBest ?? 0) * 100)}%` }
  if (p.gauntletBest !== undefined)
    return { cls: 'progress', text: `Gauntlet best ${Math.round(p.gauntletBest * 100)}% · need 80%` }
  if (p.drillDone) return { cls: 'progress', text: 'Drill done · gauntlet next' }
  if (p.lessonDone) return { cls: 'progress', text: 'Lesson done · drill next' }
  if (p.pretest !== undefined) return { cls: 'progress', text: `Pretest ${Math.round(p.pretest * 100)}%` }
  return { cls: '', text: 'Not started' }
}

export function Home({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const due = dueCards(s).length
  const c = s.calib
  const sure = c.sureRight + c.sureWrong
  const next = OUTLINE[0].titles.flatMap((t) => t.items).find((i) => i.built && !s.modules[i.id]?.passed)

  return (
    <main className="home">
      <header className="masthead">
        <p className="mast-meta">
          <span>A course in reading federal bill text</span>
          <span>Practice edition</span>
        </p>
        <h1 className="mast-title">Markup</h1>
        <p className="mast-long">
          To teach a fellow to read legislation without help: the structure, the words that do the work, amendments to
          existing law, and the documents that travel with a bill.
        </p>
      </header>

      <section className="desk" aria-label="Your desk">
        <div className="desk-item">
          <p className="desk-num">{due}</p>
          <p className="desk-label">{due === 1 ? 'question due for review' : 'questions due for review'}</p>
          <button type="button" className="btn primary" onClick={() => go('#review')}>
            {due ? 'Review now' : 'Mixed practice'}
          </button>
        </div>
        <div className="desk-item">
          <p className="desk-num">{sure ? `${Math.round((c.sureRight / sure) * 100)}%` : '—'}</p>
          <p className="desk-label">right when you said "I'm sure"</p>
          <p className="desk-note">
            {sure < 10
              ? 'Calibration shows up after a few answers.'
              : c.sureRight / sure < 0.85
                ? 'You are overconfident somewhere. Your confident misses come first in review.'
                : 'Your confidence is earned.'}
          </p>
        </div>
        <div className="desk-item">
          <p className="desk-num">{next ? next.label.replace('Sec. ', '§ ') : '✓'}</p>
          <p className="desk-label">{next ? next.title : 'All built sections passed'}</p>
          {next ? (
            <button type="button" className="btn" onClick={() => go(`#${next.id}`)}>
              Continue
            </button>
          ) : (
            <button type="button" className="btn" onClick={() => go('#reference')}>
              Open the reference
            </button>
          )}
        </div>
      </section>

      <nav className="toc" aria-label="Course contents">
        <p className="toc-head">TABLE OF CONTENTS</p>
        {OUTLINE.map((d) => (
          <section key={d.title} className="division">
            <h2 className="div-title">{d.title}</h2>
            <p className="div-note">{d.note}</p>
            {d.titles.map((t) => (
              <div key={t.title} className="title-block">
                <h3 className="title-name">{t.title}</h3>
                <ol className="secs">
                  {t.items.map((i) => {
                    const st = status(s.modules[i.id])
                    return (
                      <li key={i.id} className={i.built ? 'built' : 'soon'}>
                        {i.built ? (
                          <a href={`#${i.id}`} className="sec-row">
                            <span className="sec-label">{i.label}.</span>
                            <span className="sec-title">{i.title}</span>
                            <span className={`sec-status ${st.cls}`}>{st.text}</span>
                          </a>
                        ) : (
                          <span className="sec-row">
                            <span className="sec-label">{i.label}.</span>
                            <span className="sec-title">{i.title}</span>
                            <span className="sec-status">Not yet written</span>
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </div>
            ))}
          </section>
        ))}
      </nav>
    </main>
  )
}
