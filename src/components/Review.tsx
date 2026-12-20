import { useState } from 'react'
import { calibration } from '../progress'
import { dueCards, nextDue, saveReview, seenQuestions, useStore } from '../store'
import { OUTLINE } from '../content/outline'
import { loadUnit, shuffled, unitOf, type UnitContent } from '../content/load'
import { QuestionCard } from './QuestionCard'
import type { ReviewSession } from '../session'

const items = OUTLINE.flatMap((division) => division.titles.flatMap((title) => title.items))
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function Review() {
  const state = useStore()
  const due = dueCards(state)
  const next = nextDue(state)
  const seen = seenQuestions(state)
  const [units, setUnits] = useState<UnitContent[]>()
  const [completed, setCompleted] = useState<ReviewSession>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<'due' | 'mixed' | 'resume'>()
  const batch = state.review
  const idx = batch?.marks.length ?? 0
  const id = batch?.ids[idx]

  async function start(kind: ReviewSession['kind'] | 'resume') {
    if (kind !== 'resume' && id && !window.confirm('Replace the unfinished review session?')) return
    const ids = kind === 'resume' ? batch?.ids ?? []
      : kind === 'due' ? due.slice(0, 20) : shuffled(seen).slice(0, 10)
    setLoading(true)
    setError(undefined)
    try {
      const loaded = await Promise.all([...new Set(ids.map(unitOf))].map(loadUnit))
      const valid = ids.filter((id) => loaded.some(({ module }) => module.questions.some((q) => q.id === id)))
      if (kind === 'resume' && batch && valid.length !== ids.length) throw new Error('The course content changed.')
      if (kind !== 'resume') saveReview({ run: crypto.randomUUID(), kind, ids: valid, marks: [] })
      setUnits(loaded)
      setCompleted(undefined)
      window.scrollTo(0, 0)
    } catch {
      setError(kind)
    } finally {
      setLoading(false)
    }
  }

  if (id && batch && units) {
    const unit = units.find(({ module }) => module.id === unitOf(id))!
    const question = unit.module.questions.find((q) => q.id === id)!
    const from = items.find((item) => item.id === unit.module.id)
    return (
      <main className="assessment">
        <QuestionCard
          key={`${id}-${idx}`}
          q={question}
          passage={unit.passages[question.p ?? '']}
          hideHints
          label={`${batch.kind === 'due' ? 'Review' : 'Mixed practice'} · ${idx + 1} of ${batch.ids.length}`}
          from={from && `From ${from.label.replace('Sec.', 'Section')}, ${from.title}`}
          persist={{ owner: 'review', key: `${batch.run}-${idx}-${id}` }}
          onDone={(result) => {
            const updated = { ...batch, marks: [...batch.marks, result.right] }
            if (updated.marks.length === batch.ids.length) {
              setCompleted(updated)
              saveReview(undefined)
            } else saveReview(updated)
            window.scrollTo(0, 0)
          }}
        />
      </main>
    )
  }

  const cal = calibration(state)
  return (
    <main className="fill reviewed">
      <div>
        <h1>{completed ? 'Session complete' : 'Review'}</h1>
        {completed && <p className="lede">{completed.marks.filter(Boolean).length} of {completed.ids.length} correct.</p>}
        {id && batch && <button type="button" className="btn hot big" disabled={loading}
          onClick={() => void start('resume')}>Resume {batch.kind === 'due' ? 'review' : 'mixed practice'} · {idx + 1} of {batch.ids.length}</button>}
        <h2>Due now</h2>
        <p>{due.length ? `${due.length} ${due.length === 1 ? 'question' : 'questions'} due.` : 'You’re caught up.'}</p>
        {due.length > 0 && <button type="button" className="btn hot big" disabled={loading} onClick={() => void start('due')}>
          {completed ? 'Start next batch' : 'Start review'} · {Math.min(due.length, 20)}
        </button>}
        {next && <p>Next due <time dateTime={new Date(next).toISOString()}>{dateFormat.format(next)}</time>.</p>}
        <h2>Mixed practice</h2>
        <p>{seen.length ? 'Revisit questions you’ve already answered.' : 'Answer a question in the course to start mixed practice.'}</p>
        <div className="stack row">
          {seen.length > 0 && <button type="button" className="btn plain big" disabled={loading} onClick={() => void start('mixed')}>Start mixed practice</button>}
          <a href="#course" className="btn plain big">Back to course</a>
        </div>
        {loading && <p role="status">Loading questions…</p>}
        {error && <p role="alert">Questions couldn’t load. <button type="button" className="btn plain" onClick={() => void start(error)}>Retry</button></p>}
      </div>
      <section>
        <h2>How accurate is your confidence?</h2>
        <p>{cal.pct ? `${cal.pct} correct when sure. ` : ''}{cal.note}</p>
        <dl>
          <dt>Sure</dt><dd>{state.calib.sureRight} right, {state.calib.sureWrong} wrong</dd>
          <dt>Guessed</dt><dd>{state.calib.guessRight} right, {state.calib.guessWrong} wrong</dd>
        </dl>
      </section>
    </main>
  )
}
