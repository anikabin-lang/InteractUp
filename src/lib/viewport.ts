/**
 * Phone browsers hide their toolbars while you scroll, so window.innerHeight keeps changing.
 * This is the height with the toolbars showing (100svh), which stays the same.
 */
export function smallViewportHeight() {
  const probe = document.createElement('div')
  probe.style.cssText = 'position:fixed;top:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none'
  document.body.append(probe)
  const height = probe.offsetHeight
  probe.remove()
  return height
}

/** Keeps `el` where it is on screen while an accordion above or below it opens and closes. */
export function holdInPlace(el: HTMLElement, ms = 650) {
  const top = el.getBoundingClientRect().top
  const until = performance.now() + ms
  const stop = new AbortController()
  const step = () => {
    if (stop.signal.aborted) return
    const moved = el.getBoundingClientRect().top - top
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: 'instant' })
    if (performance.now() < until) requestAnimationFrame(step)
    else stop.abort()
  }
  // The visitor's own scroll always wins.
  for (const type of ['touchmove', 'wheel', 'keydown'])
    window.addEventListener(type, () => stop.abort(), { passive: true, signal: stop.signal })
  requestAnimationFrame(step)
}
