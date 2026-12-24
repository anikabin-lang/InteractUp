import { type RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { analyseLevels, countFillers, countWords, type Result, SAMPLE_MS, voiceThreshold } from '@/lib/speech.ts'

export const ROUND_SECONDS = 30
const COUNT_IN = 3

export type Phase = 'idle' | 'asking' | 'counting' | 'speaking' | 'done'
export type Mode = 'mic' | 'manual'

/** Minimal typing for the Web Speech API, which TypeScript does not ship. */
interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  start(): void
  abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
}
type RecognitionClass = new () => Recognition
const RecognitionImpl = (): RecognitionClass | undefined => {
  const w = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export const canUseMic = () => Boolean(navigator.mediaDevices?.getUserMedia)
export const canTranscribe = () => Boolean(RecognitionImpl())

/**
 * Runs one 30-second round. Audio is analysed in the page and never stored or uploaded by this site.
 * `meter` receives the live level as the CSS variable --level (0 to 1), so React does not re-render per frame.
 */
export function useSpeakerLab(meter: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [mode, setMode] = useState<Mode>('mic')
  const [clock, setClock] = useState(ROUND_SECONDS)
  const [fillerTaps, setFillerTaps] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [notice, setNotice] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  const run = useRef({ id: 0, stop: () => {}, finish: () => {}, taps: 0 })

  const reset = useCallback(() => {
    run.current.id++
    run.current.stop()
    run.current = { ...run.current, stop: () => {}, finish: () => {}, taps: 0 }
    setPhase('idle')
    setClock(ROUND_SECONDS)
    setFillerTaps(0)
    setTranscript('')
    setNotice('')
    setResult(null)
  }, [])

  // Release the microphone if the visitor leaves mid-round.
  useEffect(() => () => {
    run.current.id++
    run.current.stop()
  }, [])

  const start = useCallback(
    async (wanted: Mode, withTranscript: boolean) => {
      reset()
      const id = run.current.id
      let stream: MediaStream | null = null
      let context: AudioContext | null = null
      let actual = wanted

      if (wanted === 'mic') {
        setPhase('asking')
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        } catch (e) {
          actual = 'manual'
          const denied = e instanceof DOMException && e.name === 'NotAllowedError'
          if (id === run.current.id) {
            setNotice(
              denied
                ? 'Microphone access is blocked, so this round uses the timer only. You can allow it in your browser settings.'
                : 'No microphone was found, so this round uses the timer only.',
            )
          }
        }
        // The visitor cancelled while the permission prompt was open.
        if (id !== run.current.id) return stream?.getTracks().forEach((t) => t.stop())
      }
      setMode(actual)

      let read = () => 0
      if (stream) {
        context = new AudioContext()
        const analyser = context.createAnalyser()
        analyser.fftSize = 1024
        context.createMediaStreamSource(stream).connect(analyser)
        const data = new Float32Array(analyser.fftSize)
        read = () => {
          analyser.getFloatTimeDomainData(data)
          let sum = 0
          for (const v of data) sum += v * v
          return Math.sqrt(sum / data.length)
        }
      }

      let heard = ''
      let recognition: Recognition | null = null
      const listen = () => {
        const Impl = RecognitionImpl()
        if (!stream || !withTranscript || !Impl) return
        let earlier = ''
        recognition = new Impl()
        recognition.lang = 'en-IN'
        recognition.continuous = true
        recognition.interimResults = true
        recognition.onresult = (e) => {
          heard = `${earlier} ${Array.from(e.results, (r) => r[0].transcript).join(' ')}`.trim()
          setTranscript(heard)
        }
        recognition.onerror = (e) => {
          if (e.error !== 'no-speech' && e.error !== 'aborted') {
            recognition = null
            setNotice('The transcript is not available right now. Everything else still works.')
          }
        }
        // Some browsers stop listening after a silence. Pick up where they left off.
        recognition.onend = () => {
          earlier = heard
          try {
            recognition?.start()
          } catch {
            recognition = null
          }
        }
        recognition.start()
      }

      const ambient: number[] = []
      const levels: number[] = []
      const begun = performance.now()
      let speakingFrom = 0
      let smooth = 0

      const stop = () => {
        clearInterval(timer)
        const r = recognition
        recognition = null
        r?.abort()
        stream?.getTracks().forEach((t) => t.stop())
        if (context && context.state !== 'closed') void context.close()
        meter.current?.style.setProperty('--level', '0')
      }

      const finish = () => {
        if (!speakingFrom) return
        const seconds = Math.min(ROUND_SECONDS, (performance.now() - speakingFrom) / 1000)
        speakingFrom = 0
        stop()
        const stats = analyseLevels(levels, voiceThreshold(ambient))
        const words = heard ? countWords(heard) : null
        setResult({
          mode: actual,
          seconds: Math.round(seconds),
          ...stats,
          speakingSeconds: Math.min(stats.speakingSeconds, Math.round(seconds)),
          words,
          // Pace over speaking time, not the full round. Very short clips give silly numbers, so skip them.
          pace: words && stats.speakingSeconds >= 5 ? Math.round((words / stats.speakingSeconds) * 60) : null,
          fillers: countFillers(heard) + run.current.taps,
          transcript: heard,
        })
        setPhase('done')
      }

      setPhase('counting')
      setClock(COUNT_IN)
      const timer = setInterval(() => {
        const now = performance.now()
        const level = read()
        smooth += (Math.min(1, level * 7) - smooth) * 0.45
        meter.current?.style.setProperty('--level', smooth.toFixed(3))

        if (!speakingFrom) {
          const left = COUNT_IN - (now - begun) / 1000
          ambient.push(level)
          setClock(Math.max(1, Math.ceil(left)))
          if (left > 0) return
          speakingFrom = now
          setPhase('speaking')
          setClock(ROUND_SECONDS)
          listen()
          return
        }
        // Keep one sample per slot even if the browser throttles the timer.
        while (levels.length < (now - speakingFrom) / SAMPLE_MS) levels.push(level)
        const left = ROUND_SECONDS - (now - speakingFrom) / 1000
        setClock(Math.max(0, Math.ceil(left)))
        if (left <= 0) finish()
      }, SAMPLE_MS)

      run.current.stop = stop
      run.current.finish = finish
    },
    [meter, reset],
  )

  const tapFiller = useCallback(() => {
    run.current.taps++
    setFillerTaps(run.current.taps)
  }, [])

  return { phase, mode, clock, fillerTaps, transcript, notice, result, start, finish: () => run.current.finish(), reset, tapFiller }
}
