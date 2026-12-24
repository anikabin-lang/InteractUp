import { useState } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { Photo } from '@/components/ui/Photo.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { beyond, days, games, landmarks, RATE_PER_DAY } from '@/data/immersion.ts'
import { links, whatsappMessage } from '@/data/links.ts'

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`

export function Immersion() {
  const [day, setDay] = useState(0)
  const [game, setGame] = useState(0)
  const [students, setStudents] = useState(40)
  const [length, setLength] = useState(2)
  const total = students * length * RATE_PER_DAY
  const d = days[day]

  const focusDay = (i: number) => {
    setDay(i)
    document.getElementById(`tab-${days[i].id}`)?.focus()
  }

  return (
    <section id="immersion" aria-labelledby="immersion-title" className="bg-sky">
      <div className="delhi on-dark">
        <Photo name="delhi" alt="India Gate in New Delhi at dusk" sizes="100vw" />
        <div className="wrap delhi-copy">
          <VoiceHeading id="immersion-title" className="max-w-[10ch] text-chalk">
            Take your students to Delhi
          </VoiceHeading>
          <p className="max-w-[46ch] text-lead text-chalk">
            A residential programme for partner colleges. Students trade in a real market, compete in strategy games and see the city.
          </p>
        </div>
      </div>

      <div className="wrap grid gap-x-[clamp(2.5rem,6vw,7rem)] gap-y-14 py-(--section) lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <div role="tablist" aria-label="Programme days" className="day-tabs">
            {days.map((x, i) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={day === i}
                aria-controls="day-panel"
                tabIndex={day === i ? 0 : -1}
                onClick={() => setDay(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') focusDay((i + 1) % days.length)
                  if (e.key === 'ArrowLeft') focusDay((i + days.length - 1) % days.length)
                }}
              >
                {x.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id="day-panel" aria-labelledby={`tab-${d.id}`} className="day-panel">
            <h3 className="display text-title">{d.title}</h3>
            <ul key={d.id} className="day-items">
              {d.items.map((x, i) => (
                <li key={x} style={{ '--i': i } as React.CSSProperties}>
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <h3 className="display mt-14 text-title">Ten games they might play</h3>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {games.map((g, i) => (
              <button key={g.name} type="button" aria-pressed={game === i} className="chip aria-pressed:bg-ink! aria-pressed:text-chalk" onClick={() => setGame(i)}>
                {g.name}
              </button>
            ))}
          </div>
          <p className="mt-5 min-h-[2.8em] max-w-[52ch] text-lead" aria-live="polite">
            {games[game].text}
          </p>
        </div>

        <form className="estimate on-dark" onSubmit={(e) => e.preventDefault()}>
          <h3 className="display text-title">Estimate your budget</h3>
          <label className="mt-8 block font-semibold" htmlFor="est-students">
            Students: {students}
          </label>
          <input id="est-students" type="range" min={20} max={120} step={5} value={students} onChange={(e) => setStudents(Number(e.target.value))} />
          <label className="mt-6 block font-semibold" htmlFor="est-days">
            Days: {length}
          </label>
          <input id="est-days" type="range" min={2} max={7} step={1} value={length} onChange={(e) => setLength(Number(e.target.value))} />
          <output htmlFor="est-students est-days" className="mt-8 block">
            <span className="estimate-total">{rupees(total)}</span>
            <span className="mt-2 block text-chalk/85">
              {rupees(length * RATE_PER_DAY)} per student. This is the starting price; the final quote depends on rooms, workshops and visits.
            </span>
          </output>
          <p className="mt-6 text-chalk/85">Includes stay, meals, workshops, challenges, sightseeing and on-ground coordination.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink
              tone="marigold"
              href={whatsappMessage(
                `Hi InteractUp team, we would like a proposal for the New Delhi Immersion Programme for about ${students} students over ${length} days. The website estimate starts at ${rupees(total)}.`,
              )}
            >
              Ask for a proposal
            </ButtonLink>
            <ButtonLink tone="outline" href={links.immersion}>
              Full programme
            </ButtonLink>
          </div>
        </form>
      </div>

      <div className="wrap pb-(--section)">
        <h3 className="text-lead">Between sessions, students visit</h3>
        <ul className="landmarks">
          {landmarks.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <div className="beyond">
          {beyond.map((b) => (
            <div key={b.name}>
              <h4 className="display text-2xl leading-tight">{b.name}</h4>
              <p className="mt-3 max-w-[44ch]">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
