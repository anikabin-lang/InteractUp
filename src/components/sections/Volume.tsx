import { type CSSProperties, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button.tsx'
import { volumes } from '@/data/volume.ts'

/** A volume control for nerves: slide to where you are today and get a round that fits. */
export function Volume() {
  const [level, setLevel] = useState(1)
  const v = volumes[level]
  return (
    <div className="volume" style={{ '--at': level / (volumes.length - 1) } as CSSProperties}>
      <label htmlFor="volume" className="text-lead">
        How loud do you feel today? Slide to find a first round.
      </label>
      <p className="volume-word" aria-hidden="true" style={{ fontStretch: `${v.stretch}%`, fontWeight: v.weight }}>
        {v.word}
      </p>
      <input
        id="volume"
        type="range"
        min={0}
        max={volumes.length - 1}
        step={1}
        value={level}
        aria-valuetext={`${v.word}: ${v.name}`}
        onChange={(e) => setLevel(Number(e.target.value))}
      />
      <p className="flex justify-between text-slate" aria-hidden="true">
        <span>Quiet</span>
        <span>Loud</span>
      </p>
      <div className="volume-round" aria-live="polite">
        <h3 className="display text-title">{v.name}</h3>
        <p className="max-w-[46ch] text-lead">{v.text}</p>
        <ButtonLink href={v.href} className="justify-self-start">
          {v.action}
        </ButtonLink>
      </div>
    </div>
  )
}
