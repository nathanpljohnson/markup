import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Congress } from './components/Congress'
import { Home } from './components/Home'
import { Reference } from './components/Reference'
import { Logo, ThemeToggle } from './components/ui'
import { focusMainHeading } from './focus'
import { OUTLINE } from './content/outline'
import { canSave, dueCards, useStore } from './store'
import contentIndex from '../generated/index.json'

const items = OUTLINE.flatMap((division) => division.titles.flatMap((title) => title.items))
const sections = new Map(items.filter((item) => item.built).map((item) => [item.id, item]))
const nav = [
  { id: 'course', label: 'Course' },
  { id: 'congress', label: 'Congress' },
  { id: 'review', label: 'Review' },
  { id: 'reference', label: 'Reference' },
]

function readRoute() {
  const slug = window.location.pathname.match(/\/sections\/([^/]+)/)?.[1]
  return window.location.hash.slice(1) || Object.entries(contentIndex).find(([, item]) => item.slug === slug)?.[0] || 'course'
}

async function openRunner(id: string) {
  const [{ Runner }, { loadRunnerContent }] = await Promise.all([
    import('./components/Runner'), import('./content/load'),
  ])
  return { Runner, units: await loadRunnerContent(id) }
}

const openReview = () => import('./components/Review')

function RouteLoad<T>({ load, id, children }: { load: (id: string) => Promise<T>; id: string; children: (value: T) => ReactNode }) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<{ value: T } | 'error' | undefined>()
  useEffect(() => {
    let current = true
    load(id).then(
      (value) => { if (current) setState({ value }) },
      () => { if (current) setState('error') },
    )
    return () => { current = false }
  }, [id, load, attempt])

  if (state === 'error') return (
    <main className="route-status">
      <h1>Couldn’t open this page</h1>
      <p>Check your connection and try again.</p>
      <button type="button" className="btn hot" onClick={() => { setState(undefined); setAttempt(attempt + 1) }}>Retry</button>
      <button type="button" className="btn plain" onClick={() => window.location.reload()}>Reload page</button>
      <a href="#course">Back to course</a>
    </main>
  )
  return state ? children(state.value) : <main className="route-status"><p role="status">Loading…</p></main>
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [id, location] = route.split('/')
  const section = sections.get(id)
  const page = nav.find((item) => item.id === id)?.id ?? 'course'
  const due = dueCards(useStore()).length
  const go = (hash: string) => { window.location.hash = hash }

  useEffect(() => {
    function update() {
      setRoute(readRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const screen = section?.id ?? page
  const firstScreen = useRef(true)
  useEffect(() => {
    if (firstScreen.current) firstScreen.current = false
    else focusMainHeading()
  }, [screen])

  useEffect(() => {
    document.title = section ? `${section.title} | Markup`
      : page === 'course' ? 'Markup · Learn to read federal bills'
      : `${nav.find((item) => item.id === page)?.label} | Markup`
  }, [section, page])

  const act = location?.match(/^act(?:-(\d+))?$/)
  const ideaIndex = Number(location?.match(/^idea-(\d+)$/)?.[1]) - 1
  return (
    <>
      {!canSave() && <p className="storage-warning" role="status">Browser storage is unavailable. Your progress lasts until you close or reload this page.</p>}
      {section ? (
        <RouteLoad key={route} id={section.id} load={openRunner}>
          {({ Runner, units }) => <Runner units={units} go={go} resumeOnOpen={location === 'resume'} act={act && units[0].module.reader ? Number(act[1] ?? 1) : undefined} idea={units[0].module.concepts[ideaIndex] ? ideaIndex : undefined} />}
        </RouteLoad>
      ) : (
        <div className={`shell page-${page}`}>
          <header className="topbar">
            <a href="#course" className="brand" aria-label="Markup, course home"><Logo /></a>
            <nav className="topnav" aria-label="Main">
              {nav.map((item) => (
                <a key={item.id} href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined}>
                  {item.label}
                  {item.id === 'review' && due > 0 && <span className="count">{due}</span>}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </header>
          {page === 'review' ? (
            <RouteLoad id={page} load={openReview}>{({ Review }) => <Review />}</RouteLoad>
          ) : page === 'reference' ? <Reference showProgress={location === 'progress'} /> : page === 'congress' ? <Congress go={go} /> : <Home go={go} />}
        </div>
      )}
    </>
  )
}
