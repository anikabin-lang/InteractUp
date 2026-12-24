import { links } from './links.ts'

export interface Audience {
  id: string
  name: string
  hook: string
  summary: string
  offers: string[]
  actions: { label: string; href: string }[]
  field: string
  photo: string
  photoAlt: string
}

/** Offers paraphrase the "Our work promise" pathways on interactup.in. */
export const audiences: Audience[] = [
  {
    id: 'students',
    name: 'Students',
    hook: 'I want to find my voice and get job-ready.',
    summary: 'Start with one weekend session. Every discipline is welcome, from engineering and medicine to law and the arts.',
    offers: [
      'Weekly debates, fluency batches and speaking contests',
      'CV building and mock interviews',
      'Live projects, internships and freelancing',
      'Volunteering, plus resources on the latest AI tools',
    ],
    actions: [
      { label: 'Find your circle', href: '#find-your-circle' },
      { label: 'Join on WhatsApp', href: links.community },
    ],
    field: 'var(--color-petal)',
    photo: 'classroom',
    photoAlt: 'A student standing with her books while classmates write at their desks',
  },
  {
    id: 'colleges',
    name: 'Colleges',
    hook: 'I want more for the students on my campus.',
    summary: 'Open an official InteractUp chapter and bring competitions, live projects and internships to every stream.',
    offers: [
      'Official campus chapter with national support',
      'Live projects shaped around your campus',
      'Internships that fit your academic calendar',
      'Immersion programmes in New Delhi',
    ],
    actions: [
      { label: 'Start a chapter', href: '#partner' },
      { label: 'See the Delhi immersion', href: '#immersion' },
    ],
    field: 'var(--color-marigold)',
    photo: 'lecture',
    photoAlt: 'A full lecture room listening to a speaker beside a projector screen',
  },
  {
    id: 'companies',
    name: 'Companies and brands',
    hook: 'I need people on the ground.',
    summary: 'Brief one team and reach student cohorts across Indian cities for audits, research and campus campaigns.',
    offers: [
      'Mystery, stock and fixed asset audits',
      'Market and youth research',
      'Campus activations and product launches',
      'Managed competitions and case leagues',
    ],
    actions: [
      { label: 'Brief a project', href: '#partner' },
      { label: 'See the work', href: '#live-projects' },
    ],
    field: 'var(--color-tangerine)',
    photo: 'warehouse',
    photoAlt: 'Rows of packed shelves and pallets in a large warehouse',
  },
  {
    id: 'professionals',
    name: 'Professionals, founders and communities',
    hook: 'I want to meet people worth building with.',
    summary: 'Meet people from other fields, trade referrals, and get early feedback on what you are building.',
    offers: [
      'City meetups and communities for each field',
      'Referrals and career transitions',
      'Pitch arenas, startup summits and co-founder matching',
      'A saving and investment community',
    ],
    actions: [
      { label: 'Join a city meetup', href: links.forms.cityMeetups },
      { label: 'Pitch your startup', href: links.startupPitch },
    ],
    field: 'var(--color-sky)',
    photo: 'discussion',
    photoAlt: 'A group in the middle of a lively discussion in a room hung with art',
  },
]
