// Works out where a line sits in a text's outline, and where its short cross-references lead.
export type Unit = { level: number; label: string; name: string; line: number; ind: number }

// House and Senate rules number their parts differently from bills.
export type Kind = 'law' | 'house' | 'senate'

const NAMES: Record<Kind, string[]> = {
  law: ['Section', 'Subsection', 'Paragraph', 'Subparagraph', 'Clause', 'Subclause', 'Item'],
  house: ['Rule', 'Clause', 'Paragraph', 'Subparagraph', 'Subdivision', '', ''],
  senate: ['Rule', 'Paragraph', 'Subparagraph', 'Clause', 'Subclause', '', ''],
}
// Text quoted into another law starts its own ladder below the instruction that inserts it.
const QUOTED = 6

export const kindOf = (label: string): Kind =>
  label.startsWith('Rules of the House') ? 'house' : label.startsWith('Standing Rules of the Senate') ? 'senate' : 'law'

const plain = (text: string) => text.replace(/^\w\|/, '').replace(/\[\w:([^\]]+)\]/g, '$1').replace(/[\^*]/g, '')
const indent = (block: string) => Number(block.match(/^(\d)\|/)?.[1] ?? 0)

export function headingOf(block: string) {
  const text = plain(block).replace(/^“?(?:\d+\. )?(?:\(\w+\))* ?/, '')
  return block.match(/\^([^^]+)\^/)?.[1] ?? text.match(/^([^—.]{3,80})\.—/)?.[1]
}

// The nearest centered heading above a line, for text that isn't numbered.
export function titleAbove(blocks: string[], line: number) {
  const block = blocks.slice(0, line).reverse().find((b) => b.startsWith('c|') && !/∗|^c\|\(|:$/.test(b))
  return block && plain(block)
}

const LETTER = 1
const NUMBER = 2
const CAPITAL = 3
const ROMAN = 4
const CAPITAL_ROMAN = 5
const DOUBLED = 6

// (i) is a letter or a roman numeral depending on what it sits under.
function depthOf(label: string, path: Unit[], ind: number, base: number, sameLine: boolean) {
  const open = (level: number) => path.some((unit) => unit.level === base + level && unit.ind === ind)
  const under = (level: number) => {
    const last = path.at(-1)
    return !!last && last.level === base + level && (sameLine || last.ind < ind)
  }
  if (/^\d+$/.test(label)) return NUMBER
  if (/^[IVX]+$/.test(label) && (label.length > 1 || open(CAPITAL_ROMAN) || (label === 'I' && under(ROMAN)))) return CAPITAL_ROMAN
  if (/^[A-Z]+$/.test(label)) return CAPITAL
  if (/^([a-z])\1$/.test(label) && (label === 'aa' || open(DOUBLED))) return DOUBLED
  if (/^[ivxlcdm]+$/.test(label) && (label.length > 1 || open(ROMAN) || (label === 'i' && under(CAPITAL)))) return ROMAN
  return LETTER
}

// For each line, the units it sits inside, from the section down to its own label.
// `start` is the section an excerpt was cut from, when its heading isn't on the page.
export function outline(blocks: string[], kind: Kind = 'law', start?: string): Unit[][] {
  const names = NAMES[kind]
  let path: Unit[] = start ? [{ level: 0, label: start, name: names[0], line: 0, ind: 0 }] : []
  return blocks.map((block, i) => {
    const line = i + 1
    const ind = indent(block)
    let text = plain(block).replace(/^Division [A-Z], /, '')
    // An omission keeps the units above it, so the next label still finds its parent.
    if (block.includes('∗ ∗')) return path.slice(0, 1)
    if (block.startsWith('c|') || /^(?:Approved |LEGISLATIVE HISTORY)/.test(text)) return (path = [])
    const add = (level: number, label: string, name: string) => {
      path = [...path.filter((unit) => unit.level < level), { level, label, name, line, ind }]
    }
    let labelled = false
    const top = ind === 0 && (
      text.match(/^(?:SECTION|SEC\.|Sec\.) (\d+)\./) ?? text.match(/^§ ?(\d+(?:\.\d+)?[a-z]?)\.? /) ?? text.match(/^RULE ([IVXL]+)\./) ?? text.match(/^TITLE ([IVXL]+)—/) ?? text.match(/^(\d+ U\.S\.C\. \d+(?:\(\w+\))*): /)
    )
    if (top) {
      const [word, name] = top[0].startsWith('§') ? ['§', 'Section'] : top[0].startsWith('RULE') ? ['Rule', 'Rule'] : top[0].startsWith('TITLE') ? ['Title', 'Title'] : top[1].includes('U.S.C.') ? ['', 'Section'] : ['Sec.', 'Section']
      add(0, `${word} ${top[1]}`.trim(), name)
      text = text.slice(top[0].length).trimStart()
      labelled = true
    }
    const numbered = kind !== 'law' && text.match(/^(\d+)\. /)
    if (numbered) {
      if (ind) add(5, `${numbered[1]}.`, '')
      else add(1, `${numbered[1]}.`, names[1])
      text = text.slice(numbered[0].length)
      labelled = true
    }
    const labels = text.match(/^“?((?:\(\w+\))+)/)?.[1].match(/\w+/g)
    if (!labels) {
      if (!labelled) path = path.filter((unit) => unit.level === 0 || unit.ind <= ind)
      return path
    }
    const base = text.startsWith('“') ? QUOTED : kind === 'law' ? 0 : 1
    labels.forEach((label, k) => {
      const depth = depthOf(label, path, ind, base, k > 0)
      add(base + depth, `(${label})`, names[base === QUOTED ? depth : base + depth] ?? '')
    })
    return path
  })
}

export function citation(path: Unit[]) {
  const quoted = path.filter((unit) => unit.level >= QUOTED)
  const own = path.filter((unit) => unit.level < QUOTED)
  const join = (units: Unit[]) => units.map((unit) => unit.label.endsWith('.') && unit.level ? `, ${unit.name.toLowerCase() || 'item'} ${unit.label.slice(0, -1)}` : unit.label).join('').replace(/^, /, '')
  return [join(own), quoted.length ? `new ${join(quoted)}` : ''].filter(Boolean).join(', ')
}

// A unit's first line and everything nested under it.
export function within(paths: Unit[][], line: number) {
  const own = paths[line - 1].at(-1)
  if (!own) return [line]
  const lines = paths.flatMap((path, i) => path.some((unit) => unit.line === line && unit.level === own.level) ? [i + 1] : [])
  return lines
}

// "paragraph (1)(A)" keeps the units above paragraph level and walks down from there.
export function resolve(paths: Unit[][], line: number, raw: string, kind: Kind = 'law'): number[] {
  const text = raw.replace(/^under /i, '').replace(/ of this (?:Act|title)$/, '')
  const at = (labels: string[]) => {
    const i = paths.findIndex((path) => path.length === labels.length && path.every((unit, k) => unit.label === labels[k]))
    return i < 0 ? [] : [i + 1]
  }
  const section = text.match(/^section (\d+)$/i)
  if (section) return [...at([`Sec. ${section[1]}`]), ...at([`§ ${section[1]}`])]
  const local = text.match(/^(subsection|paragraph|subparagraph|clause|subclause)s? ((?:\(\w+\))+(?: (?:or|and|through) (?:\(\w+\))+)*)$/i)
  if (!local) return []
  const here = paths[line - 1]
  const base = here.some((unit) => unit.level >= QUOTED) ? QUOTED : 0
  const level = base + NAMES[kind].findIndex((name) => name.toLowerCase() === local[1].toLowerCase())
  const above = here.filter((unit) => unit.level < level).map((unit) => unit.label)
  return local[2].split(/ (?:or|and|through) /).flatMap((chain) => at([...above, ...chain.match(/\(\w+\)/g)!]))
}

// The lines that say what a term means.
export function define(blocks: string[], term: string): number[] {
  const one = term.toLowerCase().replace(/s$/, '')
  return blocks.flatMap((block, i) => {
    const found = [...block.matchAll(/["“‘]\[d:([^\]]+)\][”’"]|\[d:([^\]]+)\](?= means| includes)/g)].some((m) => (m[1] ?? m[2]).toLowerCase() === one)
    return found ? [i + 1] : []
  })
}
