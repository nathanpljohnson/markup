import { useState } from 'react'
import { dueCards, useStore } from '../store'
import { BUILT, MODULE_OF, QUESTIONS } from '../content'
import { QuestionCard } from './QuestionCard'

function mixed(seen: Record<string, unknown>) {
  const pool = BUILT.flatMap((m) => [...m.drill, ...m.gauntlet])
  const unique = [...new Set(pool)]
  const seenFirst = unique.filter((id) => seen[id])
  const src = seenFirst.length >= 10 ? seenFirst : unique
  return src.sort(() => Math.random() - 0.5).slice(0, 10)
}

export function Review({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const [queue] = useState(() => {
    const due = dueCards(s)
    return due.length ? { kind: 'due' as const, ids: due.slice(0, 20) } : { kind: 'mixed' as const, ids: mixed(s.answers) }
  })
  const [idx, setIdx] = useState(0)
  const [right, setRight] = useState(0)

  const id = queue.ids[idx]
  return (
    <div className="runner">
      <header className="runner-head">
        <button type="button" className="link" onClick={() => go('#course')}>
          ← Course
        </button>
        <p className="runner-title">{queue.kind === 'due' ? 'Spaced review' : 'Mixed practice'}</p>
        <div className="bar" role="progressbar" aria-valuenow={idx} aria-valuemax={queue.ids.length}>
          <span style={{ width: `${(idx / Math.max(queue.ids.length, 1)) * 100}%` }} />
        </div>
      </header>
      {id ? (
        <QuestionCard
          key={id + idx}
          q={QUESTIONS[id]}
          annot="none"
          label={`${idx + 1} of ${queue.ids.length} · from Sec. ${MODULE_OF[id].num}`}
          onDone={(r) => {
            if (r.right) setRight(right + 1)
            setIdx(idx + 1)
            window.scrollTo(0, 0)
          }}
        />
      ) : (
        <section className="done band-tight">
          <p className="big">
            {right}/{queue.ids.length}
          </p>
          <h1>{queue.kind === 'due' ? 'Review done.' : 'Practice set done.'}</h1>
          <p>
            Right answers move to a longer interval (1, 3, 7, 16, then 35 days). Misses come back tomorrow, confident misses
            first.
          </p>
          <div className="actions">
            <button type="button" className="btn primary" onClick={() => go('#course')}>
              Back to course
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
