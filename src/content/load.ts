import { getState } from '../store'
import type { Module, Passage } from '../types'

export interface UnitContent {
  module: Module
  passages: Record<string, Passage>
}

const units = import.meta.glob<string>('/generated/units/*.json', {
  query: '?url', import: 'default', eager: true,
})
const pending = new Map<string, Promise<UnitContent>>()

export function loadUnit(id: string): Promise<UnitContent> {
  const cached = pending.get(id)
  if (cached) return cached
  const url = units[`/generated/units/${id}.json`]
  if (!url) return Promise.reject(new Error('Section unavailable'))
  const promise = fetch(url).then(async (response) => {
    if (!response.ok) throw new Error('Section unavailable')
    return await response.json() as UnitContent
  }).catch((error: unknown) => {
    pending.delete(id)
    throw error
  })
  pending.set(id, promise)
  return promise
}

export const unitOf = (questionId: string) => questionId.split('.')[0]

export function shuffled<T>(values: readonly T[]) {
  const list = [...values]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}
export async function loadRunnerContent(id: string) {
  const session = getState().sessions[id]
  const ids = new Set([id, ...(session?.queue ?? []).map((item) => unitOf(item.id)),
    ...(session?.score.log ?? []).map((item) => unitOf(item.id))])
  return Promise.all([...ids].filter((id) => units[`/generated/units/${id}.json`]).map(loadUnit))
}


export function sectionLink(slug: string) {
  const prefix = window.location.pathname.split('/sections/')[0]
  return `${prefix.replace(/\/?(?:index\.html)?$/, '')}/sections/${slug}/`
}
