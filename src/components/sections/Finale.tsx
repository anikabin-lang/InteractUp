import { Plus } from 'lucide-react'
import { useRef } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { faqs } from '@/data/community.ts'
import { links } from '@/data/links.ts'
import { memberByName } from '@/data/people.ts'
import { fitText } from '@/lib/fitText.ts'
import { gsap, media, useGSAP } from '@/lib/motion.ts'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="wrap grid gap-12 py-(--section)">
      <VoiceHeading id="faq-title">
        Common questions
      </VoiceHeading>
      <div className="border-t-2 border-ink lg:ml-[33%]">
        {faqs.map((f) => (
          <details key={f.q} name="faq" className="faq border-b-2 border-ink">
            <summary>
              <span>{f.q}</span>
              <Plus className="size-6 shrink-0 transition-transform duration-300" aria-hidden="true" />
            </summary>
            <p className="max-w-[60ch] pb-6 text-lead text-slate">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

const left = ['Farahan', 'Nayna']
const right = ['Vedika', 'Indhuja', 'Deven']

/** The committee lines up, and there is a gap in the row. */
export function Finale() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(media.motion, () => {
        // Wide letters, but never wider than the page column.
        const title = root.current!.querySelector<HTMLElement>('.finale-title')!
        const full = () => {
          const size = parseFloat(getComputedStyle(title).fontSize)
          return `${fitText('Your turn', Math.min(title.clientWidth, size * 6.4), size).stretch}%`
        }
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 55%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }, defaults: { ease: 'none' } })
          .fromTo('.finale-title', { fontStretch: '50%', fontWeight: 200 }, { fontStretch: full, fontWeight: 900, duration: 1 }, 0)
          .fromTo('.finale-person', { yPercent: 70 }, { yPercent: 0, stagger: 0.08, duration: 0.6, ease: 'power2.out' }, 0.2)
          .fromTo('.finale-gap', { scale: 0 }, { scale: 1, duration: 0.25, ease: 'back.out(1.6)' }, 0.75)
      })
    },
    { scope: root },
  )
  const person = (name: string) => {
    const m = memberByName(name)
    return <img key={name} className="finale-person" data-name={name} src={m.image} width={m.width} height={m.height} alt="" loading="lazy" />
  }
  return (
    <section id="join" ref={root} aria-labelledby="join-title" className="finale on-dark bg-emerald text-chalk">
      <div className="wrap finale-copy">
        <h2 id="join-title" className="finale-title">
          Your turn
        </h2>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[40ch] text-title font-medium">There is a space in this row. Come and take it.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={links.community} tone="marigold">
              Join free on WhatsApp
            </ButtonLink>
            <ButtonLink href="#find-your-circle" tone="outline">
              Find your circle
            </ButtonLink>
            <ButtonLink href="#partner" tone="outline">
              Partner with us
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="finale-row" aria-hidden="true">
        {left.map(person)}
        <div className="finale-gap">You</div>
        {right.map(person)}
      </div>
    </section>
  )
}
