import { chapters } from './chapters.ts'

/** Something InteractUp offers, spoken as a bubble. Leads to an initiative or to a section. */
export interface Bubble {
  text: string
  initiative?: string
  href?: string
}

export interface Way {
  verb: string
  copy: string
  field: string
  on: string
  bubbles: Bubble[]
}

const say = (text: string, initiative: string): Bubble => ({ text, initiative })
const bubbles: Bubble[][] = [
  [say('Fluency sessions', 'fluency'), say('InspireTalk', 'inspiretalk'), say('Theatre Group', 'theatre')],
  [say('Mind Nutrients', 'mind-nutrients'), say('LinkedIn branding', 'linkedin'), say('InteractUp Professionals', 'professionals')],
  ['Mystery audits', 'Market research', 'Campus activation'].map((text) => ({ text, href: '#live-projects' })),
  [say('Start-Up Group', 'startup'), say('Blueprint Syndicate', 'blueprint'), { text: 'Startup Launchpad', href: '#weekly-rooms' }],
  [say('Connect Circle', 'connect-circle'), say('InteractUp Social', 'social'), say('InteractUp International', 'international')],
]

export const ways: Way[] = [
  ...chapters.map((c, i) => ({
    verb: c.verb,
    copy:
      i === 0
        ? 'A youth community for public speaking, leadership and real-world projects. 6,000+ members, 45+ campuses, free to join.'
        : c.line,
    field: c.field,
    on: c.on,
    bubbles: bubbles[i],
  })),
  {
    verb: 'Interact',
    copy: 'All of it happens in one community, run by volunteers. Join free and start wherever you like.',
    field: 'var(--color-ink)',
    on: 'var(--color-chalk)',
    bubbles: [
      { text: 'Open contests', href: '#open-now' },
      { text: 'Speaker Lab', href: '#speaker-lab' },
      { text: 'New Delhi Immersion', href: '#immersion' },
    ],
  },
]
