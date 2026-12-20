import { useEffect, useState } from 'react'
import { Congress } from './components/Congress'
import { Home } from './components/Home'
import { Reference } from './components/Reference'
import { Review } from './components/Review'
import { Runner } from './components/Runner'
import { Logo, ThemeToggle } from './components/ui'
import { ALL } from './content'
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
  const m = ALL.find((x) => `#${x.id}` === hash)
  // A section has its own header, with the four steps in it.
  if (m) return <Runner key={m.id} m={m} go={go} />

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
        <Review go={go} />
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
