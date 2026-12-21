// After a screen changes without a page load, focus its heading so screen readers announce it.
// Lazy screens render a loading state first, so wait for the heading.
export function focusMainHeading(tries = 40) {
  const h = document.querySelector<HTMLElement>('main h1')
  if (!h) {
    if (tries) setTimeout(() => focusMainHeading(tries - 1), 50)
    return
  }
  if (!h.hasAttribute('tabindex')) h.tabIndex = -1
  h.focus({ preventScroll: true })
}
