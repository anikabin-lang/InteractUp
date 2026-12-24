import { useRef } from 'react'
import { Volume } from '@/components/sections/Volume.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { gsap, media, useGSAP } from '@/lib/motion.ts'

const facts = [
  { value: 6000, suffix: '+', text: 'members' },
  { value: 45, suffix: '+', text: 'campuses' },
  { value: 13, suffix: '', text: 'initiatives' },
]

export function Discover() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(media.motion, () => {
        // Each figure pushes out to its full width as it scrolls in.
        gsap.utils.toArray<HTMLElement>('.fact').forEach((el) => {
          gsap.fromTo(
            el.querySelector('dd'),
            { fontStretch: '50%', fontWeight: 200 },
            { fontStretch: '125%', fontWeight: 900, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.4 } },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="discover" ref={root} aria-labelledby="discover-title" className="wrap pt-(--section) pb-(--section)">
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <VoiceHeading id="discover-title" className="lg:col-span-9">
          Where nervous talkers become national leaders
        </VoiceHeading>
        <div className="max-w-[62ch] text-lead lg:col-span-6 lg:col-start-7">
          <p>
            InteractUp is a registered national-level NGO that began by helping people past stage fear. Volunteers run it, and it is
            open to students in every discipline, working professionals and founders.
          </p>
          <p className="mt-4">
            Members meet every week to speak, debate and learn from each other. From there you can join live projects, a campus chapter
            or the core team.
          </p>
        </div>
      </div>
      <dl className="facts">
        {facts.map((f) => (
          <div key={f.text} className="fact">
            <dt>{f.text}</dt>
            <dd>
              {f.value.toLocaleString('en-IN')}
              {f.suffix}
            </dd>
          </div>
        ))}
      </dl>
      <Volume />
    </section>
  )
}
