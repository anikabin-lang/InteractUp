import { ArrowDown, Check, Copy, RotateCcw } from 'lucide-react'
import { type CSSProperties, useMemo, useState } from 'react'
import { Button, ButtonLink, SmartLink } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { chapterById } from '@/data/chapters.ts'
import { type Activity, type Goal, initiatives, type Profile, type Rhythm } from '@/data/initiatives.ts'
import { activityLabels, type Answers, goalLabels, type Match, matchInitiatives, profileLabels, rhythmLabels } from '@/lib/match.ts'

const empty: Answers = { profile: null, goals: [], activities: [], rhythm: null }
const toggle = <T,>(list: T[], item: T, max: number) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item].slice(-max)

export function FindYourCircle() {
  const [answers, setAnswers] = useState<Answers>(empty)
  const [copied, setCopied] = useState(false)
  const matches = useMemo(() => matchInitiatives(initiatives, answers), [answers])
  const top = matches.filter((m) => m.score > 0).slice(0, 3)
  const touched = answers !== empty

  const set = (patch: Partial<Answers>) => {
    setCopied(false)
    setAnswers((a) => ({ ...a, ...patch }))
  }
  const copy = async () => {
    const text = `My InteractUp circle: ${top.map((m) => m.initiative.name).join(', ')}.`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      window.prompt('Copy your circle:', text)
    }
  }

  return (
    <section id="find-your-circle" aria-labelledby="circle-title" className="bg-petal">
      <div className="wrap py-(--section)">
        <VoiceHeading id="circle-title">Find your circle</VoiceHeading>
        <p className="mt-6 max-w-[52ch] text-lead">
          Tell us what you want and how you like to spend your time. The initiatives that suit you move in closer.
        </p>

        <div className="mt-[clamp(2.5rem,5vw,5rem)] grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <form className="grid content-start gap-10" onSubmit={(e) => e.preventDefault()}>
            <Choices legend="What do you want most?" hint="Pick up to three">
              {(Object.keys(goalLabels) as Goal[]).map((g) => (
                <Chip key={g} name="goals" label={goalLabels[g]} on={answers.goals.includes(g)} onChange={() => set({ goals: toggle(answers.goals, g, 3) })} />
              ))}
            </Choices>
            <Choices legend="What sounds like a good evening?" hint="Pick up to three">
              {(Object.keys(activityLabels) as Activity[]).map((a) => (
                <Chip key={a} name="activities" label={activityLabels[a]} on={answers.activities.includes(a)} onChange={() => set({ activities: toggle(answers.activities, a, 3) })} />
              ))}
            </Choices>
            <Choices legend="Which one are you?">
              {(Object.keys(profileLabels) as Profile[]).map((p) => (
                <Chip key={p} radio name="profile" label={profileLabels[p]} on={answers.profile === p} onChange={() => set({ profile: p })} />
              ))}
            </Choices>
            <Choices legend="How often can you turn up?">
              {(Object.keys(rhythmLabels) as Rhythm[]).map((r) => (
                <Chip key={r} radio name="rhythm" label={rhythmLabels[r]} on={answers.rhythm === r} onChange={() => set({ rhythm: r })} />
              ))}
              <Chip radio name="rhythm" label="Whatever works" on={touched && answers.rhythm === null} onChange={() => set({ rhythm: null })} />
            </Choices>
            {top.length > 0 && (
              <SmartLink href="#circle-results" className="circle-peek">
                <span className="min-w-0">
                  <span className="block text-[0.9375rem]">Closest to you</span>
                  <span className="block truncate text-lg font-semibold leading-tight">{top[0].initiative.name}</span>
                </span>
                <ArrowDown className="size-6 shrink-0" aria-hidden="true" />
              </SmartLink>
            )}
          </form>

          <div id="circle-results" className="lg:sticky lg:top-20 lg:self-start">
            <Orbit matches={matches} />
            <div className="mt-8" aria-live="polite">
              {top.length ? (
                <ol className="border-t-2 border-ink">
                  {top.map((m) => (
                    <li key={m.initiative.id} className="border-b-2 border-ink py-4">
                      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                        <div className="min-w-0 flex-1 basis-64">
                          <h3 className="display text-2xl leading-tight">{m.initiative.name}</h3>
                          <p className="mt-1">
                            Matches: {m.reasons.join(', ').toLowerCase()}. {m.initiative.cost}.
                          </p>
                        </div>
                        <ButtonLink href={m.initiative.actions[0].href} tone="ink" className="min-h-11! px-5! py-2!">
                          {m.initiative.actions[0].label}
                        </ButtonLink>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="border-y-2 border-ink py-6 text-lead">Choose a goal or an activity and your first match appears here.</p>
              )}
            </div>
            {touched && (
              <div className="mt-5 flex flex-wrap gap-3">
                {top.length > 0 && (
                  <Button tone="outline" onClick={copy} className="min-h-11! px-5! py-2!">
                    {copied ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy my circle'}
                  </Button>
                )}
                <Button tone="outline" onClick={() => { setCopied(false); setAnswers(empty) }} className="min-h-11! px-5! py-2!">
                  <RotateCcw className="size-5" aria-hidden="true" /> Start over
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Choices({ legend, hint, children }: { legend: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="display text-2xl leading-tight">
        {legend}
        {hint && <span className="ml-3 font-sans text-base font-normal tracking-normal [font-stretch:100%]">{hint}</span>}
      </legend>
      <div className="mt-4 flex flex-wrap gap-2.5">{children}</div>
    </fieldset>
  )
}

function Chip({ label, on, onChange, name, radio }: { label: string; on: boolean; onChange: () => void; name: string; radio?: boolean }) {
  return (
    <label className="chip">
      <input type={radio ? 'radio' : 'checkbox'} name={name} checked={on} onChange={onChange} className="sr-only" />
      {label}
    </label>
  )
}

/** Thirteen voices around you. The stronger the match, the closer it sits. */
function Orbit({ matches }: { matches: Match[] }) {
  const best = Math.max(matches[0].score, 8)
  const rank = new Map(matches.map((m, i) => [m.initiative.id, m.score > 0 ? i : 99]))
  const score = new Map(matches.map((m) => [m.initiative.id, m.score]))
  return (
    <div className="orbit" aria-hidden="true">
      <span className="orbit-ring" style={{ inset: '4%' }} />
      <span className="orbit-ring" style={{ inset: '19%' }} />
      <span className="orbit-ring" style={{ inset: '33%' }} />
      <span className="orbit-you">You</span>
      {initiatives.map((i, n) => {
        const angle = (n / initiatives.length) * Math.PI * 2 - Math.PI / 2
        const near = Math.min(1, score.get(i.id)! / best)
        const r = 46 - near * 21
        const isTop = rank.get(i.id)! < 3
        const c = chapterById[i.chapter]
        return (
          <span
            key={i.id}
            className="orbit-dot"
            data-top={isTop}
            style={{ '--x': `${Math.cos(angle) * r}cqw`, '--y': `${Math.sin(angle) * r}cqw`, '--field': c.field, '--on': c.on } as CSSProperties}
          >
            <span className="orbit-label">{i.name.replace('InteractUp ', '').replace(' & Weekend Sessions', '').replace(' Personal Branding', ' Branding').replace('Core Student Community', 'Core Community')}</span>
          </span>
        )
      })}
    </div>
  )
}
