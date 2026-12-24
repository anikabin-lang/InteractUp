import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, prefersReducedMotion, ScrollTrigger } from './motion.ts'

let lenis: Lenis | null = null
let locked = false

/** Lenis eases the wheel only. Native scrolling, keyboard and touch all behave as usual. */
export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ lerp: 0.12, anchors: false })
  // The loader can lock the page before Lenis exists.
  if (locked) lenis.stop()
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToY(y: number, onComplete?: () => void) {
  if (!lenis) {
    window.scrollTo({ top: y })
    return onComplete?.()
  }
  lenis.resize()
  lenis.scrollTo(y, { duration: 1.1, onComplete })
}

export function scrollToHash(hash: string) {
  const target = document.getElementById(hash.replace('#', ''))
  if (!target) return
  const offset = hash === '#top' ? 0 : 56
  const position = () => Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
  // Images and scenes can settle while we travel, so check the landing once and correct it.
  scrollToY(position(), () => {
    if (Math.abs(position() - window.scrollY) > 4) scrollToY(position())
  })
  history.replaceState(null, '', hash === '#top' ? location.pathname : hash)
  // Move keyboard focus with the view, without drawing a ring on the section itself.
  target.setAttribute('tabindex', '-1')
  target.style.outline = 'none'
  target.focus({ preventScroll: true })
}

export const lockScroll = (lock: boolean) => {
  locked = lock
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
