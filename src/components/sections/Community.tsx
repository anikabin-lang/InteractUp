import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { type CSSProperties, useState } from 'react'
import { Button, ButtonLink, SmartLink } from '@/components/ui/Button.tsx'
import { Modal } from '@/components/ui/Modal.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { type EventItem, closingDate, contestsChecked, events, openContests } from '@/data/community.ts'
import { links } from '@/data/links.ts'
import { committee } from '@/data/people.ts'

const kinds = ['All', 'Talk', 'Contest', 'Workshop', 'Reel'] as const
const kindLabel = { All: 'Everything', Talk: 'Talks', Contest: 'Contests', Workshop: 'Workshops', Reel: 'Recordings' }
const tileFields = ['var(--color-sky)', 'var(--color-marigold)', 'var(--color-emerald)', 'var(--color-tangerine)', 'var(--color-chalk)']

export function Community() {
  const [kind, setKind] = useState<(typeof kinds)[number]>('All')
  const [all, setAll] = useState(false)
  const [viewing, setViewing] = useState<number | null>(null)
  const matching = events.filter((e) => kind === 'All' || e.kind === kind)
  const shown = all || kind !== 'All' ? matching : matching.slice(0, 10)

  return (
    <section id="community" aria-labelledby="community-title">
      <div className="bg-mist">
        <div className="wrap py-(--section)">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <VoiceHeading id="community-title" className="lg:col-span-8">
              What we’ve been up to
            </VoiceHeading>
            <p className="max-w-[44ch] text-lead lg:col-span-4">
              Posters and recordings from past InteractUp events: talks, contests and meetups.
            </p>
          </div>
          <div className="verbs" role="group" aria-label="Filter past events">
            {kinds.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                style={{ '--field': 'var(--color-ink)', '--on': 'var(--color-chalk)' } as CSSProperties}
                className="bg-chalk! aria-pressed:bg-ink!"
              >
                {kindLabel[k]}
              </button>
            ))}
          </div>
          <ul className="wall">
            {shown.map((e, i) => (
              <li key={e.id}>
                <button type="button" className="poster" onClick={() => setViewing(i)} aria-label={`${e.title}. ${e.video ? 'Play recording' : 'View poster'}`}>
                  <img src={e.image} width={e.width} height={e.height} alt="" loading="lazy" />
                  {e.video && (
                    <span className="poster-play">
                      <Play className="size-6 fill-current" aria-hidden="true" />
                    </span>
                  )}
                  <span className="poster-title">{e.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {shown.length < matching.length && <Button onClick={() => setAll(true)}>Show all {matching.length}</Button>}
            <ButtonLink href={links.gallery} tone="outline">
              Open the official gallery
            </ButtonLink>
          </div>
        </div>
      </div>
      <Lightbox items={shown} index={viewing} onIndex={setViewing} />

      <div id="open-now" className="wrap py-(--section)">
        <VoiceHeading as="h3" className="max-w-[14ch]">
          Open contests and sessions
        </VoiceHeading>
        <ul className="mt-10 border-t-2 border-ink">
          {openContests().map((o) => (
            <li key={o.title} className="grid items-center gap-x-10 gap-y-3 border-b-2 border-ink py-6 md:grid-cols-[1.2fr_1.2fr_auto]">
              <h4 className="display text-2xl leading-tight">{o.title}</h4>
              <div className="max-w-[48ch]">
                <p className="text-slate">{o.text}</p>
                <p className="mt-1 font-semibold">{o.closes ? `Closes ${closingDate(o.closes)}` : 'No closing date listed'}</p>
              </div>
              <ButtonLink href={o.href} className="justify-self-start md:min-w-44">
                {o.action}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[60ch]">
          Checked on {contestsChecked}. Contests leave this list when they close.{' '}
          <SmartLink href={links.streakArena} className="link font-semibold">
            Verify a certificate in the Streak Arena
          </SmartLink>
        </p>
      </div>

      <div className="bg-petal">
        <div className="wrap py-(--section)">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <VoiceHeading as="h3" className="lg:col-span-7">
              Meet the core team
            </VoiceHeading>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-lead">
                The National Core Committee for 2026 to 2027. All of them are volunteers.
              </p>
              <p className="mt-4">
                <SmartLink href={links.volunteer} className="link font-semibold">
                  Volunteer for the committee
                </SmartLink>
              </p>
            </div>
          </div>
          <ul className="cast">
            {committee.map((m, i) => (
              <li key={m.name} className="cast-tile" style={{ '--field': tileFields[(i * 2 + Math.floor(i / 7)) % tileFields.length] } as CSSProperties}>
                <div className="cast-frame">
                {m.image ? (
                  <img src={m.image} width={m.width} height={m.height} alt={`Portrait of ${m.name}`} loading="lazy" />
                ) : (
                  <span className="cast-initial" aria-hidden="true">
                    {m.name[0]}
                  </span>
                )}
                </div>
                <p className="mt-3 leading-snug">
                  <strong className="display block text-xl">{m.name}</strong>
                  <span className="block font-semibold">{m.role}</span>
                  <span className="block">{m.trait}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-[clamp(3rem,6vw,6rem)] grid gap-6 border-t-2 border-ink pt-8 lg:grid-cols-[1fr_1.4fr]">
            <h4 className="display text-title">What the committee gets for a year’s work</h4>
            <p className="max-w-[62ch] text-lead">
              An official offer letter at the start. A certificate with a checkable code at the end. A recommendation letter from the
              founders, based on how you did. After that, a place in the alumni network.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Lightbox({ items, index, onIndex }: { items: EventItem[]; index: number | null; onIndex: (i: number | null) => void }) {
  const item = index === null ? null : items[index]
  const move = (by: number) => index !== null && onIndex((index + by + items.length) % items.length)
  return (
    <Modal open={item !== null} onClose={() => onIndex(null)} label={item?.title ?? 'Event'} className="lightbox on-dark">
      {item && (
        <div
          className="lightbox-inner"
          onKeyDown={(e) => {
            if ((e.target as HTMLElement).tagName === 'VIDEO') return
            if (e.key === 'ArrowRight') move(1)
            if (e.key === 'ArrowLeft') move(-1)
          }}
        >
          {item.video ? (
            <video key={item.id} src={item.video} poster={item.image} controls autoPlay playsInline width={item.width} height={item.height} aria-label={item.title} />
          ) : (
            <img src={item.image} width={item.width} height={item.height} alt={`Poster for ${item.title}`} />
          )}
          <div className="lightbox-copy">
            <h3 className="display text-title">{item.title}</h3>
            <p className="mt-3 max-w-[44ch] text-lead">{item.text}</p>
            <p className="mt-3 text-chalk/80">Past event</p>
            <div className="mt-6 flex gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Previous">
                <ChevronLeft className="size-7" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next">
                <ChevronRight className="size-7" aria-hidden="true" />
              </button>
            </div>
          </div>
          <button type="button" className="lightbox-close" onClick={() => onIndex(null)} aria-label="Close">
            <X className="size-7" aria-hidden="true" />
          </button>
        </div>
      )}
    </Modal>
  )
}
