import { useEffect, useState } from 'react'
import { Footer } from '@/components/layout/Footer.tsx'
import { Header } from '@/components/layout/Header.tsx'
import { Community } from '@/components/sections/Community.tsx'
import { Discover } from '@/components/sections/Discover.tsx'
import { Explorer } from '@/components/sections/Explorer.tsx'
import { Faq, Finale } from '@/components/sections/Finale.tsx'
import { FindYourCircle } from '@/components/sections/FindYourCircle.tsx'
import { Immersion } from '@/components/sections/Immersion.tsx'
import { Journeys } from '@/components/sections/Journeys.tsx'
import { LiveProjects } from '@/components/sections/LiveProjects.tsx'
import { Opening } from '@/components/sections/Opening.tsx'
import { Partner } from '@/components/sections/Partner.tsx'
import { Rooms } from '@/components/sections/Rooms.tsx'
import { SpeakerLab } from '@/components/sections/SpeakerLab.tsx'
import { StreakLadder } from '@/components/sections/StreakLadder.tsx'
import { Ways } from '@/components/sections/Ways.tsx'
import { SmartLink } from '@/components/ui/Button.tsx'
import { pageOpen } from '@/lib/loader.ts'
import { ScrollTrigger } from '@/lib/motion.ts'
import { scrollToHash, startSmoothScroll } from '@/lib/scroll.ts'

export function App() {
  const [heroTone, setHeroTone] = useState('var(--color-chalk)')

  useEffect(() => {
    const stop = startSmoothScroll()
    // Text metrics change when the fonts arrive, so measure the scenes again once the loader is done, then honour any #section link.
    Promise.all([document.fonts.ready, pageOpen]).then(() => {
      ScrollTrigger.refresh()
      if (location.hash.length > 1) scrollToHash(location.hash)
    })
    // Accordions, filters and results change the page height. Keep every scene in the right place.
    let timer = 0
    let height = document.body.offsetHeight
    const watch = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        height = document.body.offsetHeight
        ScrollTrigger.refresh()
      }, 250)
    })
    watch.observe(document.body)
    return () => {
      stop()
      watch.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <SmartLink href="#room" className="skip-link">
        Skip to content
      </SmartLink>
      <Header heroTone={heroTone} />
      <main>
        <Ways onTone={setHeroTone} />
        <Opening />
        <Discover />
        <Journeys />
        <Explorer />
        <LiveProjects />
        <FindYourCircle />
        <SpeakerLab />
        <StreakLadder />
        <Rooms />
        <Immersion />
        <Partner />
        <Community />
        <Faq />
        <Finale />
      </main>
      <Footer />
    </>
  )
}
