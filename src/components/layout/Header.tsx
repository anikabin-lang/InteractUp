import { Menu, X } from 'lucide-react'
import { type CSSProperties, useEffect, useState } from 'react'
import { ButtonLink, SmartLink } from '@/components/ui/Button.tsx'
import { BubbleMark, InstagramIcon, LinkedInIcon, WhatsAppIcon } from '@/components/ui/Icons.tsx'
import { Modal } from '@/components/ui/Modal.tsx'
import { links } from '@/data/links.ts'
import { navigation } from '@/data/navigation.ts'
import { prefersReducedMotion } from '@/lib/motion.ts'
import { scrollToHash } from '@/lib/scroll.ts'

/** Tracks which section is under the header, and whether the hero has been passed. */
function useScrollSpy() {
  const [state, setState] = useState({ solid: false, field: false, current: '' })
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const hero = document.getElementById('top')!.getBoundingClientRect()
      const room = document.getElementById('room')!.getBoundingClientRect()
      // Both scenes are held in place, so nothing slides under the header until they let go.
      const leavingHero = hero.bottom < innerHeight - 2
      const solid = room.bottom < innerHeight - 2 || (prefersReducedMotion() && leavingHero)
      const field = !solid && leavingHero && hero.bottom > 64
      let current = ''
      for (const { href } of navigation) {
        const el = document.getElementById(href.slice(1))
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.4) current = href
      }
      setState((s) => (s.solid === solid && s.field === field && s.current === current ? s : { solid, field, current }))
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(read)
    }
    read()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return state
}

export function Header({ heroTone }: { heroTone: string }) {
  const { solid, field, current } = useScrollSpy()
  const [open, setOpen] = useState(false)
  const onDark = !solid && heroTone.includes('chalk')

  const go = (href: string) => {
    setOpen(false)
    // Let the dialog release the scroll lock first.
    setTimeout(() => scrollToHash(href), 30)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color] duration-500 ease-voice ${solid ? 'bg-chalk' : field ? 'bg-ink' : ''} ${onDark ? 'on-dark' : ''}`}
      style={{ color: solid ? 'var(--color-ink)' : heroTone, '--dots': onDark ? 'var(--color-emerald)' : 'var(--color-chalk)' } as CSSProperties}
    >
      <div className={`flex items-center gap-8 px-(--gutter) transition-[height] duration-500 ease-voice ${solid ? 'h-16' : 'h-(--nav-h)'}`}>
        <SmartLink href="#top" className="flex min-h-11 items-center gap-2.5" aria-label="InteractUp, back to top">
          <BubbleMark className="h-8 w-auto" />
          <span className="display text-xl">InteractUp</span>
        </SmartLink>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 xl:flex">
          {navigation.map((n) => (
            <SmartLink
              key={n.href}
              href={n.href}
              aria-current={current === n.href ? 'location' : undefined}
              className="relative py-2 text-[0.975rem] font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-voice hover:after:scale-x-100 aria-[current]:after:scale-x-100"
            >
              {n.label}
            </SmartLink>
          ))}
        </nav>
        <ButtonLink href={links.community} tone={onDark ? 'chalk' : 'ink'} className="max-xl:ml-auto max-sm:hidden whitespace-nowrap min-h-11! px-5! py-2!">
          Join free
        </ButtonLink>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid size-12 place-items-center max-sm:ml-auto xl:hidden"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <Menu className="size-7" aria-hidden="true" />
        </button>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label="Menu"
        className="menu on-dark fixed inset-0 m-0 size-full overflow-y-auto bg-emerald text-chalk"
      >
        <div className="flex min-h-full flex-col px-(--gutter) pb-8">
          <div className="flex h-(--nav-h) shrink-0 items-center justify-between">
            <span className="display text-xl">InteractUp</span>
            <button type="button" onClick={() => setOpen(false)} className="grid size-12 place-items-center" aria-label="Close menu">
              <X className="size-7" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            {[...navigation, { label: 'Find your circle', href: '#find-your-circle' }].map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(n.href)
                }}
                className="menu-item display block py-1.5 text-[clamp(2.1rem,10vw,3.5rem)] leading-tight"
                style={{ '--i': i } as CSSProperties}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ButtonLink href={links.community} tone="marigold" className="flex-1">
              <WhatsAppIcon /> Join on WhatsApp
            </ButtonLink>
            <SmartLink href={links.instagram} aria-label="Instagram" className="grid size-12 place-items-center">
              <InstagramIcon className="size-6" />
            </SmartLink>
            <SmartLink href={links.linkedin} aria-label="LinkedIn" className="grid size-12 place-items-center">
              <LinkedInIcon className="size-6" />
            </SmartLink>
          </div>
        </div>
      </Modal>
    </header>
  )
}
