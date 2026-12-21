import { mkdir, writeFile } from 'node:fs/promises'
import { ALL, PASSAGES } from '../src/content'

await mkdir('generated/units', { recursive: true })
const index = Object.fromEntries(ALL.map((module) => [module.id, {
  slug: `${module.id}-${module.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`,
  gauntlet: module.gauntlet,
  practice: [...module.drill, ...module.gauntlet],
  questions: module.questions.map((question) => question.id),
}]))
await writeFile('generated/index.json', JSON.stringify(index))
await Promise.all(ALL.map((module) => {
  const ids = new Set([
    'pr-outline',
    ...(module.reader ? [module.reader.p, module.reader.whole] : []),
    ...module.concepts.flatMap((item) => [...(item.p ? [item.p] : []), ...(item.stops ?? []).flatMap((stop) => stop.inset ? [stop.inset.p] : [])]),
    ...module.questions.flatMap((item) => item.p ? [item.p] : []),
  ])
  const passages = Object.fromEntries([...ids].map((id) => [id, PASSAGES[id]]))
  return writeFile(`generated/units/${module.id}.json`, JSON.stringify({ module, passages }))
}))
