import { useRef } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { Photo } from '@/components/ui/Photo.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { cities, projects } from '@/data/projects.ts'
import { fitText } from '@/lib/fitText.ts'
import { gsap, media, useGSAP } from '@/lib/motion.ts'

/**
 * Six briefs on one long strip. On wide screens vertical scroll moves the strip sideways;
 * elsewhere it is an ordinary swipeable row.
 */
export function LiveProjects() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(media.wideMotion, () => {
        const scene = root.current!.querySelector<HTMLElement>('.strip')!
        const track = root.current!.querySelector<HTMLElement>('.strip-track')!
        const travel = () => track.offsetWidth - window.innerWidth
        const size = () => scene.style.setProperty('height', `${window.innerHeight + travel()}px`)
        size()
        scene.dataset.live = 'true'
        const slide = gsap.to(track, {
          x: () => -travel(),
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefreshInit: size },
        })
        gsap.utils.toArray<HTMLElement>('.brief').forEach((brief) => {
          gsap.fromTo(
            brief.querySelector('img'),
            { xPercent: -8 },
            { xPercent: 8, ease: 'none', scrollTrigger: { trigger: brief, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } },
          )
          // Widen each name as it arrives, but never past the edge of its own panel.
          const name = brief.querySelector('h3')!
          const widest = () => {
            const fit = fitText(name.textContent!, brief.offsetWidth * 0.86, parseFloat(getComputedStyle(name).fontSize))
            return `${Math.min(112, fit.stretch)}%`
          }
          gsap.fromTo(
            name,
            { fontStretch: '50%', fontWeight: 300 },
            { fontStretch: widest, fontWeight: 900, ease: 'none', scrollTrigger: { trigger: brief, containerAnimation: slide, start: 'left 88%', end: 'left 38%', scrub: true, invalidateOnRefresh: true } },
          )
        })
        return () => {
          scene.style.height = ''
          delete scene.dataset.live
        }
      })
    },
    { scope: root },
  )

  return (
    <section id="live-projects" ref={root} aria-labelledby="projects-title" className="bg-tangerine">
      <div className="wrap grid gap-8 pt-(--section) lg:grid-cols-12 lg:items-end">
        <VoiceHeading id="projects-title" className="lg:col-span-8">
          Work that happens outside the classroom
        </VoiceHeading>
        <p className="max-w-[44ch] text-lead lg:col-span-4">
          Companies set the brief. Trained student cohorts carry it out, on the ground, in {cities.slice(0, -1).join(', ')} and smaller cities.
        </p>
      </div>

      <div className="strip">
        <div className="strip-stage" tabIndex={0} role="group" aria-label="Live project tracks, scrolls sideways">
          <ul className="strip-track">
            {projects.map((p) => (
              <li key={p.id} className="brief">
                <div className="brief-photo bubble-lg">
                  <Photo name={p.photo} alt={p.photoAlt} sizes="(min-width: 1024px) 45vw, 85vw" />
                </div>
                <h3 className="brief-name">{p.name}</h3>
                <div className="brief-copy">
                  <p className="text-title font-medium">{p.task}</p>
                  <div>
                    <p>{p.detail}</p>
                    <p className="mt-2 font-semibold">{p.status}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-5 pt-6 pb-(--section)">
        <ButtonLink href="#partner">Brief a project</ButtonLink>
        <p className="max-w-[48ch]">Students: join the WhatsApp community to hear about openings. Photos here are illustrative.</p>
      </div>
    </section>
  )
}
