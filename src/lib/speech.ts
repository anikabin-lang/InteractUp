export const SAMPLE_MS = 50
/** Silences shorter than this are normal phrasing, not pauses. */
const PAUSE_MS = 700

export interface VoiceStats {
  speakingSeconds: number
  pauses: number
  longestPause: number
}

/**
 * Turns loudness samples into speaking time and pauses.
 * Silence before the first word and after the last does not count as a pause.
 */
export function analyseLevels(levels: number[], threshold: number): VoiceStats {
  const voiced = levels.map((l) => l > threshold)
  const first = voiced.indexOf(true)
  const last = voiced.lastIndexOf(true)
  if (first === -1) return { speakingSeconds: 0, pauses: 0, longestPause: 0 }

  let pauses = 0
  let longest = 0
  let gap = 0
  let pausedMs = 0
  for (let i = first; i <= last; i++) {
    if (!voiced[i]) {
      gap += SAMPLE_MS
      continue
    }
    if (gap >= PAUSE_MS) {
      pauses++
      pausedMs += gap
      longest = Math.max(longest, gap)
    }
    gap = 0
  }
  const span = (last - first + 1) * SAMPLE_MS
  return {
    speakingSeconds: Math.round((span - pausedMs) / 100) / 10,
    pauses,
    longestPause: Math.round(longest / 100) / 10,
  }
}

/** Ambient noise sampled during the countdown sets the bar for "speaking". */
export function voiceThreshold(ambient: number[]) {
  if (!ambient.length) return 0.015
  const sorted = [...ambient].sort((a, b) => a - b)
  const median = sorted[Math.floor(sorted.length / 2)]
  return Math.min(0.08, Math.max(0.012, median * 2.5))
}

export const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length

const FILLERS = /\b(u+m+|u+h+|e+r+m*|h+m+|you know|i mean|basically|actually|sort of|kind of)\b/gi
export const countFillers = (text: string) => (text.match(FILLERS) ?? []).length

export interface Result extends VoiceStats {
  mode: 'mic' | 'manual'
  seconds: number
  words: number | null
  pace: number | null
  fillers: number
  transcript: string
}

/** One practical suggestion, chosen from what was measured. */
export function nextStep(r: Result): string {
  if (r.seconds < 20) return 'You stopped early. Next time, add one example: "Let me tell you about a time when…"'
  if (r.fillers >= 4) return 'Try closing your mouth when an "um" is coming. A silent second sounds like confidence.'
  if (r.mode === 'manual') return 'Go again on the same topic and open with your main point in the first five seconds.'
  if (r.speakingSeconds < 1) return 'We could not hear you. Move closer to the microphone, or use the timer without it.'
  if (r.longestPause > 3) return 'One long gap got in. When you lose the thread, repeat your main point and carry on from there.'
  if (r.pace !== null && r.pace > 170) return 'That was quick. Pick the one line that matters most and say it at half the speed.'
  if (r.pace !== null && r.pace < 100) return 'You had room for more. Give one example to support your main point.'
  if (r.pauses === 0) return 'You kept going throughout. Now add one deliberate pause, just before your best line.'
  return 'Steady work. Take the same topic and argue the opposite side. That is how a turncoat round works.'
}
