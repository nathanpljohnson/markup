// Works out where a line sits in a bill's outline, and where its short cross-references lead.
export type Unit = { level: number; label: string; name: string; line: number }

const NAMES = ['Section', 'Subsection', 'Paragraph', 'Subparagraph', 'Clause', 'Subclause', 'Item']
// Text quoted into another law starts its own ladder below the instruction that inserts it.
const QUOTED = 6

const plain = (text: string) => text.replace(/^\w\|/, '').replace(/\[\w:([^\]]+)\]/g, '$1').replace(/\^/g, '')

export const headingOf = (block: string) => block.match(/\^([^^]+)\^/)?.[1]

// For each line, the units it sits inside, from the section down to its own label.
export function outline(blocks: string[]): Unit[][] {
  let path: Unit[] = []
  return blocks.map((block, i) => {
    const text = plain(block)
    const line = i + 1
    const section = text.match(/^SEC(?:TION|\.) (\d+)\./)
    if (section) return (path = [{ level: 0, label: `Sec. ${section[1]}`, name: 'Section', line }])
    const labels = text.match(/^“?((?:\(\w+\))+)/)?.[1].match(/\(\w+\)/g)
    if (!labels) return (path = path.slice(0, 1))
    const depth = Number(block.match(/^(\d)\|/)?.[1] ?? 0)
    const base = text.startsWith('“') ? QUOTED : 0
    labels.forEach((label, k) => {
      const level = base + depth + k
      path = [...path.filter((unit) => unit.level < level), { level, label, name: NAMES[depth + k], line }]
    })
    return path
  })
}

export function citation(path: Unit[]) {
  const quoted = path.filter((unit) => unit.level >= QUOTED)
  const own = path.filter((unit) => unit.level < QUOTED)
  const join = (units: Unit[]) => units.map((unit) => unit.label).join('')
  return join(own) + (quoted.length ? `, new ${join(quoted)}` : '')
}

// A unit's first line and everything nested under it.
export function within(paths: Unit[][], line: number) {
  const own = paths[line - 1].at(-1)
  if (!own) return [line]
  const lines = paths.flatMap((path, i) => path.some((unit) => unit.line === line && unit.level === own.level) ? [i + 1] : [])
  return lines
}

// "paragraph (1)(A)" keeps the units above paragraph level and walks down from there.
export function resolve(paths: Unit[][], line: number, text: string): number[] {
  const at = (labels: string[]) => {
    const i = paths.findIndex((path) => path.length === labels.length && path.every((unit, k) => unit.label === labels[k]))
    return i < 0 ? [] : [i + 1]
  }
  const section = text.match(/^section (\d+)$/i)
  if (section) return at([`Sec. ${section[1]}`])
  const local = text.match(/^(subsection|paragraph|subparagraph|clause|subclause)s? ((?:\(\w+\))+(?: (?:or|and) (?:\(\w+\))+)*)$/i)
  if (!local) return []
  const here = paths[line - 1]
  const base = here.some((unit) => unit.level >= QUOTED) ? QUOTED : 0
  const level = base + NAMES.findIndex((name) => name.toLowerCase() === local[1].toLowerCase())
  const above = here.filter((unit) => unit.level < level).map((unit) => unit.label)
  return local[2].split(/ (?:or|and) /).flatMap((chain) => at([...above, ...chain.match(/\(\w+\)/g)!]))
}

// The lines that say what a term means.
export function define(blocks: string[], term: string): number[] {
  const one = term.toLowerCase().replace(/s$/, '')
  return blocks.flatMap((block, i) => {
    const found = [...block.matchAll(/[“‘]\[d:([^\]]+)\][”’]/g)].some((m) => m[1].toLowerCase() === one)
    return found ? [i + 1] : []
  })
}
