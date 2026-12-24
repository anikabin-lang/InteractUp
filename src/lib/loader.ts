import { prefersReducedMotion } from './motion.ts'
import { lockScroll } from './scroll.ts'

const FIRST_VISIT_MS = 800
const GIVE_UP_MS = 4000
const SEEN_KEY = 'interactup-seen'

let release = () => {}
/** Resolves once the page may scroll. Links to a #section wait for this. */
export const pageOpen = new Promise<void>((r) => (release = r))

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

const seen = () => {
  try {
    const before = sessionStorage.getItem(SEEN_KEY) === '1'
    sessionStorage.setItem(SEEN_KEY, '1')
    return before
  } catch {
    return false
  }
}

/**
 * The loader markup lives in index.html, so it is on screen before any script arrives.
 * Its three dots track real loading: the app, the headline font and the text font.
 * A first visit also holds for a moment, so the bubble can be read.
 * `onOpen` runs at the moment the bubble should start to open.
 */
export async function runLoader(onOpen: () => void) {
  const el = document.getElementById('loader')
  if (!el) {
    release()
    return onOpen()
  }
  // Already running: React mounts twice in development. The first call will open the scene.
  if (el.dataset.state) return
  el.dataset.state = 'loading'

  const quick = seen() || location.hash.length > 1 || prefersReducedMotion()
  lockScroll(true)
  const steps = { n: 0 }
  const tick = () => el.style.setProperty('--loaded', String(++steps.n))

  tick()
  await Promise.race([
    Promise.all([
      document.fonts.load('900 100px "Anybody Variable"').then(tick, tick),
      document.fonts.load('500 20px "Instrument Sans Variable"').then(tick, tick),
      quick ? null : wait(FIRST_VISIT_MS),
    ]),
    wait(GIVE_UP_MS),
  ])

  if (!quick) {
    el.dataset.state = 'hello'
    el.dataset.greeted = ''
    await wait(550)
  }
  el.dataset.state = 'open'
  // Let the bubble shrink away before the first word arrives.
  await wait(quick ? 420 : 380)
  lockScroll(false)
  onOpen()
  release()
  await wait(quick ? 300 : 900)
  el.remove()
}
