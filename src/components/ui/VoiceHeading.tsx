import { useRef } from 'react'
import { gsap, media, ScrollTrigger, useGSAP } from '@/lib/motion.ts'

interface Props {
  children: string
  as?: 'h2' | 'h3'
  className?: string
  id?: string
}

/**
 * Section headings start narrow and light, then widen as they arrive, like a voice gaining confidence.
 * Height is locked first so a change in line breaks can never move the page.
 */
export function VoiceHeading({ children, as: Tag = 'h2', className = '', id }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(() => {
    const el = ref.current!
    const mm = gsap.matchMedia()
    mm.add(media.motion, () => {
      const target = getComputedStyle(el).fontStretch
      // Measure at full width, then hold that height. Repeats on refresh, so late fonts and resizes are covered.
      const lock = () => {
        const { fontStretch, fontWeight } = el.style
        el.style.fontStretch = el.style.fontWeight = el.style.minHeight = ''
        const height = el.offsetHeight
        Object.assign(el.style, { fontStretch, fontWeight, minHeight: `${height}px` })
      }
      const unlock = () => ScrollTrigger.removeEventListener('refreshInit', lock)
      ScrollTrigger.addEventListener('refreshInit', lock)
      lock()
      gsap.fromTo(
        el,
        { fontStretch: '50%', fontWeight: 300 },
        {
          fontStretch: target,
          fontWeight: 800,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'fontStretch,fontWeight,minHeight',
          onStart: unlock,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        },
      )
      return unlock
    })
  })
  return (
    <Tag ref={ref} id={id} className={`display text-head ${className}`}>
      {children}
    </Tag>
  )
}
