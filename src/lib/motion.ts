import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

/** Shared media conditions, so every scene agrees on when to run. */
export const media = {
  motion: '(prefers-reduced-motion: no-preference)',
  wideMotion: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  /** Matches the two-column opening in opening.css: wide screens, and phones held sideways. */
  sideBySide: '(min-width: 1024px), (min-width: 600px) and (max-height: 500px)',
} as const

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger, useGSAP }
