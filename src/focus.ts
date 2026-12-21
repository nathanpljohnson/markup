// After a screen changes without a page load, focus its heading so screen readers announce it.
// Lazy screens can show the old heading or a loading state first, so keep re-focusing the current
// heading for a while, but stop once the user moves focus somewhere new.
export function focusMainHeading(tries = 200, from = document.activeElement) {
  const active = document.activeElement
  if (active && active !== document.body && active !== from && !active.matches('main h1')) return
  const h = document.querySelector<HTMLElement>('main h1')
  if (h && active !== h) {
    if (!h.hasAttribute('tabindex')) h.tabIndex = -1
    h.focus({ preventScroll: true })
  }
  if (tries) setTimeout(() => focusMainHeading(tries - 1, from), 50)
}
