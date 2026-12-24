import { type CSSProperties, useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { Photo } from '@/components/ui/Photo.tsx'
import { beats } from '@/data/opening.ts'
import { gsap, media, useGSAP } from '@/lib/motion.ts'
import { smallViewportHeight } from '@/lib/viewport.ts'

/**
 * Second section: a speech bubble opens into a full room and InteractUp's own line,
 * then folds back to say what InteractUp is.
 */
export function Opening() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  // -1 is the full-screen line; 0 to 2 are the beats.
  const [beat, setBeat] = useState(-1)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ side: media.sideBySide, any: media.motion }, (ctx) => {
        const { side, any } = ctx.conditions as { side: boolean; any: boolean }
        if (!any) return
        const bubble = side ? 'inset(26% 34% 26% 34% round 56px 56px 56px 8px)' : 'inset(34% 18% 38% 18% round 36px 36px 36px 6px)'
        const full = 'inset(0px 0% 0% 0% round 0px 0px 0px 0px)'
        const stage = root.current!.querySelector<HTMLElement>('.opening-stage')!
        // On phones the photo folds to just above the text, which is placed by the height with toolbars showing.
        const folded = () => {
          if (side) return 'inset(92px 3.2% 9% 51% round 56px 56px 56px 8px)'
          const h = smallViewportHeight()
          // Short phones give the text more of the screen.
          const fold = h < 600 ? 38 : h < 700 ? 53 : 59
          root.current!.style.setProperty('--fold', String(fold))
          return `inset(84px 5% ${(100 - (fold * h) / stage.offsetHeight).toFixed(2)}% 5% round 32px 32px 32px 6px)`
        }
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${root.current!.offsetHeight - stage.offsetHeight}`,
              invalidateOnRefresh: true,
              scrub: 0.5,
              onUpdate: ({ progress: p }) => {
                setOpen(p > 0.1)
                setBeat(p < 0.45 ? -1 : p < 0.63 ? 0 : p < 0.81 ? 1 : 2)
              },
            },
          })
          .fromTo('.opening-photo', { clipPath: bubble }, { clipPath: full, duration: 0.16 }, 0)
          .to('.opening-photo', { clipPath: folded, duration: 0.15 }, 0.31)
          .to('.opening-line', { yPercent: -35, duration: 0.12 }, 0.33)
          .to('.opening-shade', { opacity: 0, duration: 0.12 }, 0.33)
          .to({}, { duration: 0.54 }, 0.46)
        return () => setBeat(-1)
      })
    },
    { scope: root },
  )

  return (
    <section id="room" ref={root} className="opening on-dark" data-open={open} data-beat={beat} aria-labelledby="room-title">
      <div className="opening-stage">
        <div className="opening-reveal">
          <div className="opening-photo">
            {beats.map((b, i) => (
              <div key={b.photo} className="opening-frame" data-on={i <= Math.max(0, beat)} style={{ '--i': i } as CSSProperties}>
                <Photo
                  name={b.photo}
                  // Fetch all three once the scene begins, so a photo is ready before its text.
                  eager={open}
                                    alt={i === 0 ? 'A speaker, seen from behind, addressing a full auditorium' : ''}
                  sizes={i === 0 ? '100vw' : '(min-width: 1024px) 50vw, 100vw'}
                />
              </div>
            ))}
            <div className="opening-shade" />
          </div>
        </div>

        <div className="opening-line px-(--gutter)" inert={beat >= 0}>
          <h2 id="room-title">
            <span className="opening-quiet">You don’t have to be great to start.</span>
            <span className="opening-loud">You have to start to be great.</span>
          </h2>
          <div className="opening-foot">
            <p>
              InteractUp was built on that idea. You practise in small, friendly groups until a full room feels normal.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#speaker-lab" tone="marigold">
                Try speaking for 30 seconds
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="opening-beats">
          <p className="opening-is">InteractUp is</p>
          <ul>
            {beats.map((b, i) => (
              <li key={b.title} data-state={i === beat ? 'active' : i < beat ? 'after' : 'before'}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
