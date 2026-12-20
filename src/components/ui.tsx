import { useState, type ReactNode } from 'react'
import type { Kind } from '../progress'

export function Caret({ size = 14 }: { size?: number }) {
  return (
    <svg className="caret" width={size} height={size * 0.85} viewBox="0 0 13 11" aria-hidden="true">
      <path d="M1 10l5.5-8L12 10" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="logo" aria-hidden="true">
      <span className="logo-word">Mark</span>
      <span className="logo-caret">
        <Caret />
      </span>
      <span className="logo-word">up</span>
    </span>
  )
}

// The status square used on lists, steps, and the review rail.
export function Stat({ kind, size = 20 }: { kind: Kind | 'next'; size?: number }) {
  return (
    <svg className={`stat stat-${kind}`} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <rect x="1" y="1" width="18" height="18" rx="2.5" />
      {kind === 'passed' && <path d="M4.5 10.5l3.8 3.8 7.2-8" />}
      {kind === 'next' && <path d="M4.5 13.5l5.5-7 5.5 7" />}
      {kind === 'near' && <path d="M5.5 10h9" />}
      {kind === 'started' && <path d="M5 13.5h10" />}
    </svg>
  )
}

// One cell per question. Long drills wrap nothing: the cells just get thinner.
export function Cells({ at, total, label }: { at: number; total: number; label: string }) {
  return (
    <div className="cells" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuenow={at} aria-valuemax={total}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < at ? 'done' : i === at ? 'now' : ''} />
      ))}
    </div>
  )
}

export function Bar({ left, children }: { left?: ReactNode; children: ReactNode }) {
  return (
    <footer className="bar">
      <div className="bar-left">{left}</div>
      <div className="bar-right">{children}</div>
    </footer>
  )
}

export type IconName = 'dome' | 'gavel' | 'pen' | 'ledger' | 'section'

export function Icon({ name, size = 40 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {name === 'dome' && (
        <>
          <path d="M14 36a18 17 0 0 1 36 0zM11 36h42v6H11zM16 42h6v12h-6zM29 42h6v12h-6zM42 42h6v12h-6zM8 54h48v6H8z" />
          <path className="hot" d="M32 4v7M27 11h10v8H27z" />
        </>
      )}
      {name === 'gavel' && (
        <>
          <path className="hot" d="M6 53h30v7H6z" />
          <path transform="rotate(-45 28 23)" d="M25 30h6v34h-6zM14 14h28v17H14zM11 11h6v23h-6zM39 11h6v23h-6z" />
        </>
      )}
      {name === 'pen' && (
        <>
          <path className="hot" d="M6 58h34" />
          <g transform="rotate(45 36 28)">
            <path d="M30 14h12v28H30zM30 2h12v12H30z" />
            <path className="hot" d="M30 42h12l-6 13z" />
          </g>
        </>
      )}
      {name === 'ledger' && (
        <>
          <path d="M10 7h44v50H10zM10 7h9v50h-9zM25 19h10M25 28h10M25 37h10M46 19h3M46 28h3M46 37h3M25 47h10M46 47h3" />
          <path className="hot" d="M41 7v50" />
        </>
      )}
      {name === 'section' && (
        <>
          <path d="M22 4h32v44H22z" />
          <path d="M10 13h34v47H10z" />
          <text x="27" y="48" textAnchor="middle">
            §
          </text>
        </>
      )}
    </svg>
  )
}

const isDark = () => {
  const t = document.documentElement.dataset.theme
  return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function ThemeToggle() {
  const [dark, setDark] = useState(isDark)
  const flip = () => {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('markup.theme', next)
    setDark(!dark)
  }
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button type="button" className="theme-toggle" onClick={flip} aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  )
}
