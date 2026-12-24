import { SmartLink } from '@/components/ui/Button.tsx'
import { links } from '@/data/links.ts'
import { navigation } from '@/data/navigation.ts'

const columns = [
  { title: 'Explore', items: [...navigation.slice(0, 6), { label: 'Questions', href: '#faq' }] },
  {
    title: 'Take part',
    items: [
      { label: 'Find your circle', href: '#find-your-circle' },
      { label: 'Register for fluency sessions', href: links.forms.fluency },
      { label: 'Join a Connect Circle', href: links.forms.connectCircle },
      { label: 'Pitch your startup', href: links.startupPitch },
      { label: 'Volunteer for the committee', href: links.volunteer },
      { label: 'Streak Arena and certificates', href: links.streakArena },
    ],
  },
  {
    title: 'Work with us',
    items: [
      { label: 'Start a campus chapter', href: '#partner' },
      { label: 'Brief a live project', href: '#partner' },
      { label: 'New Delhi Immersion', href: '#immersion' },
      { label: `WhatsApp ${links.phoneDisplay}`, href: links.contact },
    ],
  },
  {
    title: 'Follow',
    items: [
      { label: 'WhatsApp community', href: links.community },
      { label: 'LinkedIn', href: links.linkedin },
      { label: 'Instagram', href: links.instagram },
      { label: 'Team login (official site)', href: links.officialSite },
    ],
  },
]

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-chalk">
      <div className="wrap grid gap-12 pt-[clamp(3.5rem,6vw,6rem)] pb-10 lg:grid-cols-[14rem_1fr] lg:gap-20">
        <img src="/media/logo.webp" width={358} height={359} alt="InteractUp logo" loading="lazy" className="w-36 invert lg:w-48" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-lg font-semibold">{c.title}</h2>
              <ul className="mt-3">
                {c.items.map((i) => (
                  <li key={i.label}>
                    <SmartLink href={i.href} className="inline-block py-1.5 text-chalk/80 underline-offset-4 hover:text-chalk hover:underline">
                      {i.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-chalk/20 py-6 text-[0.9375rem] text-chalk/80">
        <p>A design concept for the InteractUp NEXUS National Hackathon 2026.</p>
        <p>Member numbers and programme details as published on interactup.in, December 2026. Photos are illustrative, except team portraits and event material.</p>
      </div>
    </footer>
  )
}
