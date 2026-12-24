import { useState } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { links } from '@/data/links.ts'

/** Topics named on the official Mind Nutrients page. */
const seats = ['AI workflows', 'Policy and law', 'Healthcare systems', 'Strategy', 'Valuation', 'Personal growth']
const launch = [
  { name: 'Test it', text: 'Put a simple working version of your idea in front of the community.' },
  { name: 'Find your other half', text: 'Meet people from engineering, medicine, law, design and business who are good at what you are not.' },
  { name: 'Pitch it', text: 'Present your outline or deck at a weekend showcase, where the questions are friendly.' },
]

export function Rooms() {
  const [seat, setSeat] = useState(0)
  return (
    <section id="weekly-rooms" aria-labelledby="rooms-title" className="wrap py-(--section)">
      <VoiceHeading id="rooms-title" className="ml-auto max-w-[14ch] lg:text-right">
        Two rooms that meet every week
      </VoiceHeading>

      <div className="mt-[clamp(3rem,6vw,6rem)] grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-[clamp(3rem,7vw,8rem)]">
        <div className="hour" role="group" aria-label="One hour of Mind Nutrients, six people, ten minutes each">
          {seats.map((s, i) => (
            <button
              key={s}
              type="button"
              className="hour-seat"
              aria-pressed={seat === i}
              aria-label={`Minutes ${i * 10} to ${i * 10 + 10}: ${s}`}
              onClick={() => setSeat(i)}
              style={{ '--a': `${i * 60 + 30}deg` } as React.CSSProperties}
            >
              <span>{i + 1}</span>
            </button>
          ))}
          <p className="hour-face" aria-live="polite">
            <strong className="display">{seats[seat]}</strong>
            <span>
              minutes {seat * 10} to {seat * 10 + 10}
            </span>
          </p>
        </div>
        <div>
          <h3 className="display text-[clamp(1.75rem,2.9vw,2.9rem)] leading-none">Mind Nutrients</h3>
          <p className="mt-5 max-w-[50ch] text-lead">
            Six or seven people each study something difficult during the week, then teach it to the others in ten minutes. You leave an
            hour later knowing six new things, and having taught one.
          </p>
          <p className="mt-4 max-w-[50ch]">Places are by invitation. Turn up to a weekend showcase first, then apply.</p>
          <ButtonLink href={links.forms.mindNutrients} className="mt-7">
            Apply for an invite
          </ButtonLink>
        </div>
      </div>

      <div className="launch on-dark">
        <div>
          <h3 className="display text-[clamp(1.75rem,2.9vw,2.9rem)] leading-none">Startup Launchpad</h3>
          <p className="mt-5 max-w-[42ch] text-lead">A weekly check-in for people building something, with honest feedback and no card swapping.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={links.startupPitch} tone="marigold">
              Submit a pitch
            </ButtonLink>
          </div>
          <p className="mt-3 text-chalk/80">The form asks for a Google sign-in.</p>
        </div>
        <ol className="launch-steps">
          {launch.map((l) => (
            <li key={l.name}>
              <h4 className="display text-2xl leading-tight">{l.name}</h4>
              <p className="mt-2 max-w-[44ch] text-chalk/85">{l.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
