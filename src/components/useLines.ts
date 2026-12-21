import { useLayoutEffect, useState, type RefObject } from 'react'

// Runs `read` after layout, and again whenever the box, the fonts, or the scroll position change.
// `read` returns plain numbers, so the component only re-renders when something really moved.
export function useMeasure<T>(box: RefObject<HTMLElement | null>, read: (el: HTMLElement) => T, key: string): T | null {
  const [value, setValue] = useState<T | null>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    let frame = 0
    let last = ''
    const run = () => {
      const v = read(el)
      const s = JSON.stringify(v)
      if (s !== last) {
        last = s
        setValue(v)
      }
    }
    const later = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(run)
    }
    run()
    const ro = new ResizeObserver(later)
    ro.observe(el)
    el.querySelectorAll('[data-watch]').forEach((x) => ro.observe(x))
    window.addEventListener('scroll', later, { passive: true })
    document.fonts?.ready.then(later)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('scroll', later)
    }
    // `key` names everything `read` depends on.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [box, key])
  return value
}

// Where a line's first row sits, measured from the top of `el`.
export function lineY(el: HTMLElement, n: number | string) {
  const line = el.querySelector(`[data-line="${n}"]`)
  if (!line) return null
  const r = (line.querySelector('.ln') ?? line).getBoundingClientRect()
  return Math.round(r.top + Math.min(r.height, 34) / 2 - el.getBoundingClientRect().top)
}
