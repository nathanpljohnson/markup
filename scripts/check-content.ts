import { BUILT, OUTLINE, PASSAGES, TRACK2 } from '../src/content/index.ts'

const errs: string[] = []
const warns: string[] = []
const seen = new Set<string>()
const FULL = /\[([avctmrdenix]):([^\]]+)\]/g
const OPEN = /\[[avctmrdenix]:/g

function marks(where: string, text: string) {
  if ((text.match(OPEN) ?? []).length !== (text.match(FULL) ?? []).length) errs.push(`${where}: unclosed or nested [x:…] mark`)
}

for (const p of Object.values(PASSAGES)) [...(p.head ?? []), ...p.blocks].forEach((b) => marks(`passage ${p.id}`, b))

const built = new Set(OUTLINE.flatMap((d) => d.titles.flatMap((t) => t.items.filter((i) => i.built).map((i) => i.id))))
const all = [...BUILT, ...TRACK2]
for (const m of all) if (!built.has(m.id)) errs.push(`${m.id}: in BUILT or TRACK2 but not marked built in OUTLINE`)
for (const id of built) if (!all.some((m) => m.id === id)) errs.push(`${id}: marked built in OUTLINE but not in BUILT or TRACK2`)

let longest = 0
let total = 0
const moduleIds = new Set<string>()
for (const m of all) {
  if (moduleIds.has(m.id)) errs.push(`${m.id}: duplicate module id`)
  moduleIds.add(m.id)
  const qids = new Set(m.questions.map((q) => q.id))
  const refs = [...m.drill, ...m.gauntlet, ...(m.retest ?? []), ...m.concepts.map((c) => c.check)]
  for (const id of refs) if (!qids.has(id)) errs.push(`${m.id}: references missing question ${id}`)
  const used = new Set(refs)
  if (used.size !== refs.length) errs.push(`${m.id}: duplicate question across phases`)
  for (const id of qids) if (!used.has(id)) warns.push(`${m.id}: ${id} is never used`)
  for (const id of m.gauntlet) if (m.drill.includes(id)) errs.push(`${m.id}: gauntlet item ${id} also appears in the drill`)

  for (const c of m.concepts) {
    c.body.forEach((b) => marks(`${m.id}/${c.id}`, b))
    if (c.p && !PASSAGES[c.p]) errs.push(`${m.id}/${c.id}: unknown passage ${c.p}`)
    if (c.p) for (const n of c.hl ?? []) if (n < 1 || n > PASSAGES[c.p].blocks.length) errs.push(`${m.id}/${c.id}: hl ${n} out of range`)
    if (c.notes && !c.p) errs.push(`${m.id}/${c.id}: notes without passage`)
    if (c.p) for (const n of c.notes ?? []) if (n.at < 1 || n.at > PASSAGES[c.p].blocks.length) errs.push(`${m.id}/${c.id}: note line ${n.at} out of range`)
  }

  const tiers = [0, 0, 0, 0, 0, 0]
  for (const q of m.questions) {
    total++
    tiers[q.tier]++
    if (seen.has(q.id)) errs.push(`${q.id}: duplicate id`)
    seen.add(q.id)
    if (!q.id.startsWith(m.id + '.')) errs.push(`${q.id}: id should start with ${m.id}.`)
    if (q.opts.length !== 4) errs.push(`${q.id}: has ${q.opts.length} options, needs 4`)
    const ok = q.opts.filter((o) => o.ok).length
    if (ok !== 1) errs.push(`${q.id}: ${ok} correct options, needs exactly 1`)
    for (const o of q.opts) {
      if (!o.why.trim()) errs.push(`${q.id}: option without explanation`)
      marks(q.id, o.t)
      marks(q.id, o.why)
    }
    marks(q.id, q.ask)
    if (q.evidence && (!q.p || q.evidence < 1 || q.evidence > (PASSAGES[q.p]?.blocks.length ?? 0))) errs.push(`${q.id}: invalid evidence line`)
    if (q.hl && !q.p) errs.push(`${q.id}: hl without passage`)
    if (q.p && !PASSAGES[q.p]) errs.push(`${q.id}: unknown passage ${q.p}`)
    if (q.p) for (const n of q.hl ?? []) if (n < 1 || n > PASSAGES[q.p].blocks.length) errs.push(`${q.id}: hl ${n} out of range`)
    for (const o of q.opts) {
      if (o.at && !q.p) errs.push(`${q.id}: at without passage`)
      if (q.p) for (const n of o.at ?? []) if (n < 1 || n > PASSAGES[q.p].blocks.length) errs.push(`${q.id}: at ${n} out of range`)
    }
    if (q.opts.some((o) => o.at) && !q.opts.find((o) => o.ok)?.at) errs.push(`${q.id}: a wrong option has lines but the right one does not`)

    const lens = q.opts.map((o) => o.t.length)
    const ci = q.opts.findIndex((o) => o.ok)
    const others = Math.max(...lens.filter((_, i) => i !== ci))
    if (lens[ci] === Math.max(...lens)) longest++
    if (lens[ci] > others * 1.6) errs.push(`${q.id}: correct option is ${(lens[ci] / others).toFixed(1)}x the longest distractor (a giveaway)`)
    else if (lens[ci] > others * 1.2) warns.push(`${q.id}: correct option is ${(lens[ci] / others).toFixed(2)}x the longest distractor`)
  }
  console.log(`${m.id}: ${m.questions.length} questions · tiers 1–5: ${tiers.slice(1).join('/')}`)
}

const share = longest / Math.max(total, 1)
console.log(`correct option is the longest in ${longest}/${total} (${Math.round(share * 100)}%)`)
if (share > 0.4) warns.push('correct option is the longest too often; aim for 40% or less')

warns.forEach((w) => console.log('warn  ' + w))
errs.forEach((e) => console.log('ERROR ' + e))
console.log(errs.length ? `${errs.length} error(s)` : 'content OK')
process.exit(errs.length ? 1 : 0)
