import { ArrowDown } from 'lucide-react'
import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { StageArt } from '@/components/sections/StageArt.tsx'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { WhatsAppIcon } from '@/components/ui/Icons.tsx'
import { ways } from '@/data/ways.ts'
import { links } from '@/data/links.ts'
import { type Fit, fitText } from '@/lib/fitText.ts'
import { runLoader } from '@/lib/loader.ts'
import { gsap, media, ScrollTrigger, useGSAP } from '@/lib/motion.ts'
import { openInitiative } from '@/lib/openInitiative.ts'
import { scrollToHash, scrollToY } from '@/lib/scroll.ts'
import { smallViewportHeight } from '@/lib/viewport.ts'

const last = ways.length - 1
const stateOf = (i: number, active: number) => (i === active ? 'active' : i < active ? 'after' : 'before')
const wordStyle = (fit?: Fit) =>
  fit && ({ '--fit': `${fit.stretch}%`, '--spacing': `${fit.spacing}em`, fontSize: fit.size } as CSSProperties)

/** First screen: "Up" stays put while the verb, the colour and the scene change. */
export function Ways({ onTone }: { onTone: (on: string) => void }) {
  const root = useRef<HTMLElement>(null)
  const type = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const [fits, setFits] = useState<{ size: number; words: Fit[]; up: Fit }>()
  const state = ways[active]

  /** How far the page scrolls while the stage is held in place. */
  const travel = () => root.current!.offsetHeight - root.current!.querySelector<HTMLElement>('.hero-stage')!.offsetHeight

  // Fit every verb to the same width and height for this viewport.
  useLayoutEffect(() => {
    let width = 0
    let height = 0
    const measure = () => {
      const w = type.current!.clientWidth
      // Unlike innerHeight, this does not change when a phone hides its toolbars, so the type stays put.
      const h = smallViewportHeight()
      if (w === width && h === height) return
      width = w
      height = h
      const wide = window.innerWidth >= 1024
      const el = root.current!
      // Small screens show less copy. Set here, not in a media query, so it holds steady when toolbars hide.
      el.dataset.fit = wide ? 'full' : h < 540 ? 'short' : h <= 700 ? 'compact' : 'full'
      const copyHeight = copy.current!.offsetHeight
      let size = wide ? Math.min((h * 0.335) / 0.7, w * 0.36) : Math.min((h * (h < 700 ? 0.165 : 0.2)) / 0.7, w * 0.62)
      // Upright phones stack the type above the copy, so both lines have to fit in what is left.
      if (!wide && h >= 500 - (window.innerWidth < 600 ? 100 : 0)) size = Math.min(size, (h - copyHeight - 88) / 1.54)
      setFits({
        size,
        words: ways.map((s) => fitText(s.verb.toUpperCase(), w, size)),
        up: fitText('UP', w * (wide ? 0.4 : 0.52), size),
      })
      el.style.setProperty('--copy-h', `${copyHeight}px`)
    }
    measure()
    document.fonts.load('900 100px "Anybody Variable"').then(() => {
      width = 0
      measure()
    })
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(media.motion, () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: () => `+=${travel()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(last, Math.floor(self.progress * (last + 0.85)))),
        })
        return () => setActive(0)
      })
    },
    { scope: root },
  )

  // The loader says hello, then hands over to the first verb.
  useEffect(() => void runLoader(() => setReady(true)), [])

  // Rest the artwork while it is out of view.
  useEffect(() => {
    const el = root.current!
    const watch = new IntersectionObserver(([e]) => el.toggleAttribute('data-away', !e.isIntersecting))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // Scenes lean gently towards the pointer. Written straight to CSS, so nothing re-renders.
  const lean = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    el.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
    el.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
  }

  useEffect(() => onTone(state.on), [state.on, onTone])

  const jump = (i: number) => {
    if (travel() < 10) return scrollToHash('#initiatives')
    scrollToY(root.current!.offsetTop + (travel() * (i + 0.35)) / (last + 0.85))
  }

  return (
    <section
      id="top"
      ref={root}
      className="hero"
      style={{ '--steps': last, '--size': `${fits?.size ?? 200}px` } as CSSProperties}
      aria-labelledby="ways-title"
    >
      <div
        className={`hero-stage ${state.on.includes('chalk') ? 'on-dark' : ''}`}
        data-ready={ready}
        data-verb={state.verb}
        onPointerMove={lean}
        style={{ '--field': state.field, '--on': state.on } as CSSProperties}
      >
        <h1 id="ways-title" className="sr-only">
          InteractUp. Speak up, skill up, show up, start up, link up.
        </h1>

        <div ref={type} className="hero-type" aria-hidden="true">
          <div className="hero-row">
            {ways.map((s, i) => (
              <span key={s.verb} className="hero-word" data-state={stateOf(i, active)} style={wordStyle(fits?.words[i])}>
                {s.verb}
              </span>
            ))}
          </div>
          <div className="hero-row">
            <span className="hero-word" data-state="active" style={wordStyle(fits?.up)}>
              Up
            </span>
          </div>
        </div>

        <div className="hero-cast">
          {ways.map((s, i) => (
            <StageArt key={s.verb} verb={s.verb} state={stateOf(i, active)} />
          ))}
        </div>

        <div ref={copy} className="hero-copy">
          <div className="hero-talk">
            {ways.map((s, i) => (
              <ul key={s.verb} data-state={stateOf(i, active)} aria-label={`${s.verb} up`}>
                {s.bubbles.map((b, n) => (
                  <li key={b.text} style={{ '--n': n } as CSSProperties}>
                    <button type="button" onClick={() => (b.initiative ? openInitiative(b.initiative) : scrollToHash(b.href!))}>
                      {b.text}
                    </button>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="hero-lines text-lead font-medium">
            {ways.map((s, i) => (
              <p key={s.verb} data-state={stateOf(i, active)}>
                {s.copy}
              </p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={links.community} tone={state.field.includes('marigold') ? 'ink' : 'marigold'}>
              <WhatsAppIcon /> Join free
            </ButtonLink>
            <ButtonLink href="#find-your-circle" tone="outline">
              Find your circle
            </ButtonLink>
            <button
              type="button"
              className="scroll-cue lg:hidden!"
              onClick={() => (active < last ? jump(active + 1) : scrollToHash('#room'))}
              aria-label={active < last ? `Next: ${ways[active + 1].verb} up` : 'Next section'}
            >
              <ArrowDown className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="hero-index" aria-label="Five ways up">
          {ways.slice(0, -1).map((s, i) => (
            <button key={s.verb} type="button" aria-current={i === active} onClick={() => jump(i)}>
              {s.verb}
            </button>
          ))}
          <button
            type="button"
            className="hero-hint ml-auto max-sm:hidden! gap-2 [font-family:var(--font-sans)]! text-base!"
            onClick={() => scrollToHash('#room')}
          >
            What we do <ArrowDown className="size-5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </section>
  )
}
