import { scrollToHash } from './scroll.ts'

const EVENT = 'open-initiative'

/** Opens one initiative in the explorer from anywhere on the page, and scrolls to it. */
export function openInitiative(id: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }))
  // Wait for the row to open, so the landing position is right.
  setTimeout(() => scrollToHash(`#row-${id}`), 60)
}

export function onOpenInitiative(run: (id: string) => void) {
  const listen = (e: Event) => run((e as CustomEvent<string>).detail)
  window.addEventListener(EVENT, listen)
  return () => window.removeEventListener(EVENT, listen)
}
