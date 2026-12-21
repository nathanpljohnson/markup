import type { Draw } from './components/BillPage'
import type { Option, Question } from './types'

// Falls back to the question's highlighted lines when the answer has none of its own.
export function drawing(q: Question, right: Option, picked: Option): Draw | undefined {
  const r = right.at ?? q.hl
  if (!q.p || !r?.length) return undefined
  return { right: r, wrong: picked === right ? undefined : picked.at }
}
