import { type CSSProperties, useState } from 'react'
import { PostWriter } from '@/components/sections/PostWriter.tsx'
import { Button, SmartLink } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { links } from '@/data/links.ts'
import { newcomer, play, ranks } from '@/lib/streak.ts'

/** The certificate ladder as a staircase you can climb. A demo: nothing is saved. */
export function StreakLadder() {
  const [s, setS] = useState(newcomer)
  return (
    <section id="streak" aria-labelledby="streak-title" className="overflow-clip bg-marigold">
      <div className="wrap pt-(--section)">
        <VoiceHeading id="streak-title" className="max-w-[13ch]">
          Lose a round, keep your rank
        </VoiceHeading>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-[56ch] text-lead">
            Winning InteractUp contests moves you up a ladder of verified certificates. A loss pauses your streak and takes nothing away.
            Try it here: this is a demo, so nothing is saved.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setS(play(s, true))}>Win a round</Button>
            <Button tone="outline" onClick={() => setS(play(s, false))}>
              Lose a round
            </Button>
            <Button tone="outline" onClick={() => setS(newcomer)} disabled={s === newcomer}>
              Start again
            </Button>
          </div>
        </div>
        <p className="mt-6 min-h-[2.8em] text-title font-medium sm:min-h-[1.4em]" aria-live="polite">
          {s.message}
        </p>
      </div>
      <div className="stairs" style={{ '--rank': s.rank } as CSSProperties} data-paused={s.paused} aria-hidden="true">
        <span className="climber">You</span>
        {ranks.map((r, i) => (
          <span key={r} className="stair" data-reached={i <= s.rank} style={{ '--i': i } as CSSProperties}>
            {r}
          </span>
        ))}
      </div>
      <div className="on-dark bg-ink text-chalk">
        <p className="wrap border-b-2 border-chalk/20 py-6">
          Win a central event and you also claim a block on the Streak Arena map, which other players can challenge you for. Every
          certificate has an ID that colleges and employers can check.{' '}
          <SmartLink href={links.streakArena} className="link font-semibold">
            Open the Streak Arena
          </SmartLink>
        </p>
      </div>
      <PostWriter />
    </section>
  )
}
