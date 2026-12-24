import { Plus } from 'lucide-react'
import { type CSSProperties, useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { Photo } from '@/components/ui/Photo.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { audiences } from '@/data/audiences.ts'
import { useNear } from '@/hooks/useNear.ts'
import { holdInPlace } from '@/lib/viewport.ts'

/** Four doors. On wide screens they slide open sideways; on small ones they stack as an accordion. */
export function Journeys() {
  const [open, setOpen] = useState(audiences[0].id)
  const root = useRef<HTMLElement>(null)
  const near = useNear(root)
  return (
    <section id="journeys" ref={root} aria-labelledby="journeys-title" className="overflow-clip">
      <div className="wrap pb-[clamp(2rem,4vw,4rem)]">
        <VoiceHeading id="journeys-title">What brings you here?</VoiceHeading>
      </div>
      <div className="doors">
        {audiences.map((a) => {
          const isOpen = open === a.id
          return (
            <div key={a.id} className="door" data-open={isOpen} style={{ '--field': a.field } as CSSProperties}>
              <h3 className="door-head">
                <button
                  type="button"
                  id={`door-${a.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${a.id}`}
                  onClick={(e) => {
                    holdInPlace(e.currentTarget)
                    setOpen(a.id)
                  }}
                >
                  <span className="door-name">{a.name}</span>
                  <Plus className="door-icon size-7 shrink-0" aria-hidden="true" />
                </button>
              </h3>
              <div className="door-panel" id={`panel-${a.id}`} role="region" aria-labelledby={`door-${a.id}`} inert={!isOpen}>
                <div className="door-inner">
                  <div className="door-copy">
                    <p className="display text-[clamp(1.7rem,1rem+1.9vw,2.75rem)] leading-[1.02] text-balance">{a.hook}</p>
                    <div>
                      <p className="max-w-[46ch] text-lead">{a.summary}</p>
                      <ul className="mt-6 max-w-[52ch] border-t-2 border-ink">
                        {a.offers.map((o) => (
                          <li key={o} className="border-b-2 border-ink/20 py-2.5 last:border-0">
                            {o}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {a.actions.map((x, i) => (
                          <ButtonLink key={x.label} href={x.href} tone={i ? 'outline' : 'ink'}>
                            {x.label}
                          </ButtonLink>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="door-photo">
                    <Photo name={a.photo} alt={a.photoAlt} eager={near} sizes="(min-width: 1024px) 30vw, 100vw" />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
