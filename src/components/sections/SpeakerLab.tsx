import { Mic, Shuffle, Timer } from 'lucide-react'
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button.tsx'
import { VoiceHeading } from '@/components/ui/VoiceHeading.tsx'
import { links } from '@/data/links.ts'
import { topics } from '@/data/topics.ts'
import { canTranscribe, canUseMic, ROUND_SECONDS, useSpeakerLab } from '@/hooks/useSpeakerLab.ts'
import { nextStep, type Result } from '@/lib/speech.ts'

export function SpeakerLab() {
  const stage = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)
  const lab = useSpeakerLab(stage)
  const [topic, setTopic] = useState(0)
  const [withTranscript, setWithTranscript] = useState(false)
  const live = lab.phase === 'counting' || lab.phase === 'speaking'

  useEffect(() => {
    if (lab.phase === 'done') resultRef.current?.focus({ preventScroll: true })
  }, [lab.phase])

  const newTopic = () => {
    lab.reset()
    setTopic((t) => (t + 1 + Math.floor(Math.random() * (topics.length - 1))) % topics.length)
  }

  return (
    <section
      id="speaker-lab"
      aria-labelledby="lab-title"
      className="on-dark bg-ink text-chalk"
      style={{ '--dots': 'var(--color-ink)' } as CSSProperties}
    >
      <div className="wrap py-(--section)">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <VoiceHeading id="lab-title" className="lg:col-span-8">
            Speak for thirty seconds
          </VoiceHeading>
          <p className="max-w-[46ch] text-lead lg:col-span-4">
            Get a topic and talk about it until the clock runs out. The louder you are, the wider the clock gets.
          </p>
        </div>

        <div ref={stage} className="lab" data-phase={lab.phase}>
          <div className="lab-topic">
            <p id="lab-topic" className="display text-[clamp(1.6rem,1rem+1.8vw,2.75rem)] leading-[1.04]">
              {topics[topic]}
            </p>
            {!live && lab.phase !== 'asking' && (
              <button type="button" onClick={newTopic} className="mt-5 inline-flex min-h-11 items-center gap-2.5 font-semibold">
                <Shuffle className="size-5" aria-hidden="true" />
                <span className="link">Give me another topic</span>
              </button>
            )}
          </div>

          {lab.phase === 'done' && lab.result ? (
            <Results result={lab.result} topic={topics[topic]} headingRef={resultRef} onAgain={lab.reset} onNew={newTopic} />
          ) : (
            <>
              <div className="lab-clock" role="timer" aria-label={live ? undefined : `${ROUND_SECONDS} seconds`}>
                <span aria-hidden="true">{lab.phase === 'counting' ? lab.clock : String(lab.clock).padStart(2, '0')}</span>
              </div>
              <p className="sr-only" aria-live="assertive">
                {lab.phase === 'counting' && lab.clock === 3 && 'Get ready.'}
                {lab.phase === 'speaking' && (lab.clock > 28 ? 'Speak now.' : lab.clock === 10 ? 'Ten seconds left.' : '')}
              </p>

              <div className="lab-controls">
                {live ? (
                  <>
                    <p className="text-lead font-medium">{lab.phase === 'counting' ? 'Take a breath.' : 'You have the floor.'}</p>
                    <div className="flex flex-wrap gap-3">
                      <Button tone="marigold" onClick={lab.tapFiller} disabled={lab.phase !== 'speaking'}>
                        I said “um” ({lab.fillerTaps})
                      </Button>
                      <Button tone="outline" onClick={lab.phase === 'speaking' ? lab.finish : lab.reset}>
                        {lab.phase === 'speaking' ? 'Finish early' : 'Cancel'}
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap gap-3">
                      {canUseMic() && (
                        <Button tone="marigold" disabled={lab.phase === 'asking'} onClick={() => lab.start('mic', withTranscript)}>
                          <Mic className="size-5" aria-hidden="true" />
                          {lab.phase === 'asking' ? 'Waiting for permission' : 'Start speaking'}
                        </Button>
                      )}
                      <Button tone="outline" onClick={() => lab.start('manual', false)}>
                        <Timer className="size-5" aria-hidden="true" /> Use the timer only
                      </Button>
                    </div>
                    {canUseMic() && canTranscribe() && (
                      <label className="flex max-w-[52ch] items-start gap-3">
                        <input
                          type="checkbox"
                          checked={withTranscript}
                          onChange={(e) => setWithTranscript(e.target.checked)}
                          className="mt-1 size-5 shrink-0 accent-marigold"
                        />
                        <span>
                          Also write down what I say, to measure pace. This uses your browser’s speech service, which may send audio to
                          its provider.
                        </span>
                      </label>
                    )}
                  </>
                )}
                {lab.notice && (
                  <p role="status" className="max-w-[52ch] text-marigold">
                    {lab.notice}
                  </p>
                )}
              </div>
              {lab.transcript && <p className="lab-transcript">{lab.transcript}</p>}
            </>
          )}
        </div>

        <p className="mt-8 max-w-[72ch] text-chalk/80">
          The lab measures volume, pauses and time on your device, and keeps no recording. It does not judge how good your speech was.
          For feedback from people, join a weekend session.
        </p>
      </div>
    </section>
  )
}

function Results({
  result: r,
  topic,
  headingRef,
  onAgain,
  onNew,
}: {
  result: Result
  topic: string
  headingRef: React.RefObject<HTMLHeadingElement | null>
  onAgain: () => void
  onNew: () => void
}) {
  const mic = r.mode === 'mic'
  const stats = [
    mic
      ? { value: `${r.speakingSeconds}s`, label: `speaking, out of ${r.seconds}` }
      : { value: `${r.seconds}s`, label: 'on the clock' },
    ...(mic
      ? [{ value: String(r.pauses), label: r.pauses ? `pauses, the longest ${r.longestPause}s` : 'long pauses' }]
      : []),
    ...(r.pace ? [{ value: String(r.pace), label: `words a minute, from ${r.words} words` }] : []),
    { value: String(r.fillers), label: r.transcript ? 'filler words, roughly' : 'times you tapped “um”' },
  ]
  const share = `I just spoke for ${r.seconds} seconds on "${topic}" in the InteractUp Speaker Lab. Your turn.`
  return (
    <div className="lab-results">
      <h3 ref={headingRef} tabIndex={-1} className="display text-title outline-none">
        {r.seconds >= ROUND_SECONDS ? 'You held the floor for the full thirty.' : `You spoke for ${r.seconds} seconds.`}
      </h3>
      <dl className="lab-stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd className="display">{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="max-w-[56ch] text-lead">{nextStep(r)}</p>
      {r.transcript && (
        <details className="mt-5 max-w-[70ch]">
          <summary className="min-h-11 font-semibold">Read what you said</summary>
          <p className="mt-1">{r.transcript}</p>
        </details>
      )}
      {/* The count is a floor and not a score, so say so. */}
      {r.transcript && (
        <p className="mt-3 max-w-[56ch] text-chalk/80">
          Browsers often leave out “um” and “uh”, so the real filler count may be higher.
        </p>
      )}
      <div className="mt-7 flex flex-wrap gap-3">
        <Button tone="marigold" onClick={onAgain}>
          Same topic again
        </Button>
        <Button tone="outline" onClick={onNew}>
          New topic
        </Button>
        <ButtonLink tone="outline" href={`https://wa.me/?text=${encodeURIComponent(share)}`}>
          Challenge a friend
        </ButtonLink>
        <ButtonLink tone="outline" href={links.community}>
          Speak to a real room
        </ButtonLink>
      </div>
    </div>
  )
}
