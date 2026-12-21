import { existsSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { PASSAGES } from '../src/content/passages'

const directory = 'docs/sources'

function snapshot(url: string) {
  const address = new URL(url)
  const path = address.pathname
  const usc = path.match(/\/link\/uscode\/(\d+)\/([^/]+)/)
  if (usc) return join(directory, 'usc', `usc_${usc[1]}_${usc[2]}.txt`)
  if (address.host === 'www.ecfr.gov') return join(directory, path.includes('title-48') ? 'cfr_48_2.101.txt' : 'cfr_47_8.1.txt')
  if (address.host === 'www.archives.gov') return join(directory, 'constitution-transcript.txt')
  if (path.startsWith('/crs-product/')) return join(directory, basename(path) + '.txt')
  if (path.endsWith('/PLAW-118publ31.pdf')) return join(directory, 'PLAW-118publ31-funding-table.txt')
  if (path.endsWith('/house-rules.pdf')) return join(directory, 'HOUSE-RULES-119.txt')
  if (path.endsWith('/CDOC-113sdoc18.pdf')) return join(directory, 'SENATE-RULES-SDOC113-18.txt')
  return join(directory, basename(path).replace(/\.(htm|html|pdf)$/, '.txt'))
}

// Ignore layout, typography, and editorial markup, but keep words and their order.
function words(text: string) {
  return text.replace(/^\s*\d*\|/gm, '').replace(/^\s*c\|/gm, '')
    .replace(/\[[avctmrdenix]:([^\]]+)\]/g, '$1')
    .replace(/<<NOTE:[\s\S]*?>>|\[\[Page[^\]]*\]\]/gi, ' ')
    .replace(/([a-z])-\s*\n\s*([a-z])/gi, '$1$2')
    .normalize('NFKC').toLowerCase().replace(/[’']/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function removePageFurniture(text: string, file: string) {
  if (file.endsWith('HOUSE-RULES-119.txt')) {
    return text.replace(/VerDate[^\n]*|^\s*\d+:\d+ Jan[^\n]*|^\s*(?:Jkt|PO|Frm|Fmt|Sfmt) \d+.*$/gm, '')
      .replace(/^F:\\[^\n]*|^JASON$|^\s*\d+\s*$|^\s*RULES OF THE\s*$|^\s*Rule [IVXL]+, clause \d+\s*$/gm, '')
      .replace(/(sub|appro)\s+(committee|priation)/g, '$1$2')
  }
  if (file.endsWith('SENATE-RULES-SDOC113-18.txt')) {
    return text.replace(/\n\d+ (?:As amended|Paragraph \d+ added)[\s\S]*?\f\d+\s*/g, '\n')
  }
  if (file.endsWith('RL33686.txt')) return text.replace(/([a-z.])[234](?=\s)/gi, '$1')
  return text
}

let checked = 0
let matched = 0
let missing = 0
const discrepancies: string[] = []
const snapshots = new Map<string, string>()
for (const passage of Object.values(PASSAGES)) {
  if (!passage.url || passage.adapted || passage.source === 'practice') continue
  const files = [passage.url, ...(passage.extraSources ?? []).map((item) => item.url)].map(snapshot)
  const absent = files.find((file) => !existsSync(file))
  if (absent) {
    missing++
    console.log(`NO SNAPSHOT ${passage.id} (${absent})`)
    continue
  }
  const sources = files.map((file) => {
    let source = snapshots.get(file)
    if (!source) {
      source = words(removePageFurniture(readFileSync(file, 'utf8'), file)).replace(/ /g, '')
      snapshots.set(file, source)
    }
    return source
  })
  checked++
  const changed = [...(passage.head ?? []), ...passage.blocks].flatMap((line, i) => {
    const segments = line.replace(/^Division [A-Z], /, '')
      .replace(/^(?:[0-9c]\|)?(?:\[e:[^\]]+\]\s*)+/, '')
      .replace(/^10 U\.S\.C\. 101\(a\)\(16\): /, '')
      .split(/…|\.\.\./).map((segment) => words(segment).replace(/ /g, '')).filter(Boolean)
    return segments.every((segment) => sources.some((source) => source.includes(segment))) ? [] : [i + 1]
  })
  if (changed.length) discrepancies.push(`${passage.id}: ${changed.join(', ')}`)
  else matched++
}
// Text quoted in a cross-reference note must match its saved source too.
for (const passage of Object.values(PASSAGES)) {
  for (const [name, ref] of Object.entries(passage.refs ?? {})) {
    if (ref.url.startsWith('#')) continue
    const file = snapshot(ref.url)
    const source = existsSync(file) ? words(readFileSync(file, 'utf8')).replace(/ /g, '') : ''
    for (const [, quote] of ref.b.matchAll(/\{([^}]+)\}/g)) {
      if (!source.includes(words(quote).replace(/ /g, ''))) discrepancies.push(`${passage.id} note "${name}": ${quote.slice(0, 50)}`)
    }
  }
}
for (const result of discrepancies) console.log(`REVIEW ${result}`)
console.log(`${matched}/${checked} passages matched their local source snapshots. ${missing} lack a snapshot.`)
if (discrepancies.length || missing) process.exitCode = 1
