import { mkdir, readFile, writeFile } from 'node:fs/promises'

const base = 'https://nathanpljohnson.github.io/markup/'
const html = await readFile('dist/index.html', 'utf8')
const index = JSON.parse(await readFile('generated/index.json', 'utf8'))
const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]))

const urls = await Promise.all(Object.entries(index).map(async ([id, { slug }]) => {
  const { module } = JSON.parse(await readFile(`generated/units/${id}.json`, 'utf8'))
  const path = `sections/${slug}/`
  const url = base + path
  const title = escape(`${module.title} | Markup`)
  const description = escape(module.blurb)
  const page = html
    .replace('<title>Markup · Learn to read federal bills</title>', () => `<title>${title}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, start) => start + description)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + title)
    .replace(/(<meta property="og:url" content="|<link rel="canonical" href=")[^"]*/g, (_, start) => start + url)
    .replace(/(href|src)="\.\//g, '$1="../../')
    .replace('<div id="root"></div>', () => `<div id="root"><main class="route-status"><h1>${escape(module.title)}</h1><p>${description}</p><p role="status">Loading section…</p></main></div>`)
  await mkdir(`dist/${path}`, { recursive: true })
  await writeFile(`dist/${path}index.html`, page)
  return url
}))
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[base, ...urls].map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`)
