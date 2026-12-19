import { useEffect, useState } from 'react'
import { Home } from './components/Home'
import { Reference } from './components/Reference'
import { Review } from './components/Review'
import { Runner } from './components/Runner'
import { BUILT } from './content'

function useHash() {
  const [hash, setHash] = useState(window.location.hash || '#course')
  useEffect(() => {
    const f = () => setHash(window.location.hash || '#course')
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const go = (h: string) => {
    window.location.hash = h
    window.scrollTo(0, 0)
  }
  const mod = hash.match(/^#(m\d+)$/)
  const m = mod && BUILT.find((x) => x.id === mod[1])
  const page = m ? 'module' : hash === '#review' ? 'review' : hash === '#reference' ? 'reference' : 'course'

  return (
    <>
      <nav className="topbar" aria-label="Main">
        <a href="#course" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Markup
        </a>
        <div className="topnav">
          <a href="#course" aria-current={page === 'course' ? 'page' : undefined}>
            Course
          </a>
          <a href="#review" aria-current={page === 'review' ? 'page' : undefined}>
            Review
          </a>
          <a href="#reference" aria-current={page === 'reference' ? 'page' : undefined}>
            Reference
          </a>
        </div>
      </nav>
      {m ? (
        <Runner key={m.id} m={m} go={go} />
      ) : page === 'review' ? (
        <Review go={go} />
      ) : page === 'reference' ? (
        <Reference go={go} />
      ) : (
        <Home go={go} />
      )}
    </>
  )
}
