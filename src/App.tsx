import { lazy, Suspense, useEffect, useState } from 'react'
import { Congress } from './components/Congress'
import { Home } from './components/Home'
import { Reference } from './components/Reference'
import { Logo, ThemeToggle } from './components/ui'
import { OUTLINE } from './content/outline'
import { dueCards, useStore } from './store'

function useHash() {
  const [hash, setHash] = useState(window.location.hash || '#course')
  useEffect(() => {
    const f = () => setHash(window.location.hash || '#course')
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return hash
}

// Course content is most of the bundle, so it loads only when a section or Review opens.
const Review = lazy(() => import('./components/Review').then((r) => ({ default: r.Review })))
const Runner = lazy(() =>
  Promise.all([import('./components/Runner'), import('./content')]).then(([r, c]) => ({
    default: ({ id, go }: { id: string; go: (h: string) => void }) => (
      <r.Runner m={c.ALL.find((x) => x.id === id)!} go={go} />
    ),
  })),
)
const SECTIONS = new Set(OUTLINE.flatMap((d) => d.titles.flatMap((t) => t.items.filter((i) => i.built).map((i) => i.id))))

const NAV = [
  { id: 'course', label: 'Course' },
  { id: 'congress', label: 'Congress' },
  { id: 'review', label: 'Review' },
  { id: 'reference', label: 'Reference' },
]

export default function App() {
  const hash = useHash()
  const due = dueCards(useStore()).length
  const go = (h: string) => {
    window.location.hash = h
    window.scrollTo(0, 0)
  }
  const id = hash.slice(1)
  // A section has its own header, with the four steps in it.
  if (SECTIONS.has(id))
    return (
      <Suspense fallback={null}>
        <Runner key={id} id={id} go={go} />
      </Suspense>
    )

  const page = NAV.find((n) => `#${n.id}` === hash)?.id ?? 'course'
  return (
    <div className={`shell page-${page}`}>
      <header className="topbar">
        <a href="#course" className="brand" aria-label="Markup, course home">
          <Logo />
        </a>
        <nav className="topnav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={page === n.id ? 'page' : undefined}>
              {n.label}
              {n.id === 'review' && due > 0 && <span className="count">{due}</span>}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </header>
      {page === 'review' ? (
        <Suspense fallback={null}>
          <Review go={go} />
        </Suspense>
      ) : page === 'reference' ? (
        <Reference />
      ) : page === 'congress' ? (
        <Congress go={go} />
      ) : (
        <Home go={go} />
      )}
    </div>
  )
}
