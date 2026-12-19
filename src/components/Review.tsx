import { useState } from 'react'
import { calibration } from '../progress'
import { dueCards, useStore } from '../store'
import { BUILT, MODULE_OF, OUTLINE, QUESTIONS } from '../content'
import { QuestionCard } from './QuestionCard'
import { Stat } from './ui'

function mixed(seen: Record<string, unknown>) {
  const pool = BUILT.flatMap((m) => [...m.drill, ...m.gauntlet])
  const unique = [...new Set(pool)]
  const seenFirst = unique.filter((id) => seen[id])
  const src = seenFirst.length >= 10 ? seenFirst : unique
  return src.sort(() => Math.random() - 0.5).slice(0, 10)
}

const ITEMS = OUTLINE.flatMap((d) => d.titles.flatMap((t) => t.items))
const sectionOf = (id: string) => {
  const item = ITEMS.find((i) => i.id === MODULE_OF[id].id)
  const label = item?.label ?? ''
  return { mark: label.replace('Sec. ', '§').replace('Unit ', ''), name: label.replace('Sec.', 'Section'), title: item?.title ?? '' }
}

export function Review({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const [queue] = useState(() => {
    // Skip ids whose question has since been removed from the course.
    const due = dueCards(s).filter((id) => QUESTIONS[id])
    return due.length ? { kind: 'due' as const, ids: due.slice(0, 20) } : { kind: 'mixed' as const, ids: mixed(s.answers) }
  })
  const [marks, setMarks] = useState<boolean[]>([])

  const idx = marks.length
  const id = queue.ids[idx]
  const name = queue.kind === 'due' ? 'Review' : 'Mixed practice'

  if (id) {
    const from = sectionOf(id)
    return (
      <div className="review">
        <ol className="rail" aria-label={`${name}, question ${idx + 1} of ${queue.ids.length}`}>
          {queue.ids.map((x, i) => (
            <li key={x} className={i === idx ? 'now' : i < idx ? 'past' : ''} aria-current={i === idx ? 'step' : undefined}>
              <b>{sectionOf(x).mark}</b>
              {i < idx && <Stat kind={marks[i] ? 'passed' : 'near'} size={16} />}
            </li>
          ))}
        </ol>
        <QuestionCard
          key={id + idx}
          q={QUESTIONS[id]}
          annot="none"
          label={`${name} · ${idx + 1} of ${queue.ids.length}`}
          from={`From ${from.name}, ${from.title}`}
          onDone={(r) => {
            setMarks([...marks, r.right])
            window.scrollTo(0, 0)
          }}
        />
      </div>
    )
  }

  const right = marks.filter(Boolean).length
  const c = s.calib
  const cal = calibration(s)
  const top = Math.max(c.sureRight, c.sureWrong, c.guessRight, c.guessWrong, 1)
  const sq = (n: number, cls: string, what: string) => (
    <div className={`sq ${cls}`} style={{ width: `${Math.max(22, Math.sqrt(n / top) * 100)}%` }}>
      <b>{n}</b>
      <span className="vh"> {what}</span>
    </div>
  )
  return (
    <main className="fill reviewed">
      <div>
        <h1>{queue.kind === 'due' ? 'Queue cleared.' : 'Set done.'}</h1>
        <p className="lede">
          {right} of {queue.ids.length} right.
        </p>
        <p>
          Right answers move to a longer interval (1, 3, 7, 16, then 35 days). Misses come back tomorrow, confident misses
          first.
        </p>
        <div className="stack row">
          <button type="button" className="btn hot big" onClick={() => go('#course')}>
            Back to course
          </button>
        </div>
      </div>
      <section>
        <h2>When you say you're sure, are you?</h2>
        <p>
          {cal.pct ? `${cal.pct} of the time. ` : ''}
          {cal.note}
        </p>
        <div className="calib">
          <span />
          <b>Right</b>
          <b>Wrong</b>
          <b>Said sure</b>
          {sq(c.sureRight, 'ok', 'sure and right')}
          {sq(c.sureWrong, 'hot', 'sure and wrong')}
          <b>Guessed</b>
          {sq(c.guessRight, 'ok', 'guessed and right')}
          {sq(c.guessWrong, 'dim', 'guessed and wrong')}
        </div>
      </section>
    </main>
  )
}
