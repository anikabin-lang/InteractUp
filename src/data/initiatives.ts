import type { ChapterId } from './chapters.ts'
import { links, whatsappMessage } from './links.ts'

export type Goal =
  | 'confidence' | 'career' | 'hard-skills' | 'field' | 'startup' | 'visibility' | 'friends' | 'give-back' | 'global'
export type Activity =
  | 'speak' | 'debate' | 'perform' | 'small-group' | 'teach' | 'on-ground' | 'build' | 'listen' | 'network'
export type Profile = 'student' | 'professional' | 'founder' | 'creative'
export type Rhythm = 'weekly' | 'monthly' | 'project'

export interface Initiative {
  id: string
  name: string
  chapter: ChapterId
  focus: string
  description: string
  /** How it runs, from the programme details on interactup.in. */
  format: string
  rhythmLabel: string
  cost: string
  image: string
  actions: { label: string; href: string }[]
  match: { goals: Goal[]; activities: Activity[]; profiles: Profile[]; rhythm: Rhythm }
}

const img = (name: string) => `/media/initiatives/${name}.webp`

/** The 13 initiatives listed on interactup.in, with names and descriptions preserved. */
export const initiatives: Initiative[] = [
  {
    id: 'core',
    name: 'Core Student Community',
    chapter: 'speak',
    focus: 'Mock interviews and contests',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    format:
      'Weekend showcases run on Saturday and Sunday with debates, speech contests and open fluency rounds. Regulars earn CV review credits and mentorship circles.',
    rhythmLabel: 'Every weekend',
    cost: 'Free',
    image: img('core-community'),
    actions: [{ label: 'Join the community', href: links.community }],
    match: { goals: ['confidence', 'career'], activities: ['speak', 'debate'], profiles: ['student'], rhythm: 'weekly' },
  },
  {
    id: 'fluency',
    name: 'Fluency & Weekend Sessions',
    chapter: 'speak',
    focus: 'Soft and interpersonal skills',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear.',
    format:
      'Coaching is led by certified trainer Mrs. Shweta Shukla in batches of four, with slots on Monday, Wednesday and Friday.',
    rhythmLabel: 'Weekly batches',
    cost: 'Free',
    image: img('fluency'),
    actions: [{ label: 'Register for a batch', href: links.forms.fluency }],
    match: {
      goals: ['confidence'],
      activities: ['speak', 'small-group'],
      profiles: ['student', 'professional'],
      rhythm: 'weekly',
    },
  },
  {
    id: 'inspiretalk',
    name: 'InspireTalk',
    chapter: 'speak',
    focus: 'Leaders and founders',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    format: 'Held online and open to all. Dates are announced in the WhatsApp community.',
    rhythmLabel: 'As announced',
    cost: 'Free',
    image: img('inspire-talk'),
    actions: [{ label: 'Get session invites', href: links.community }],
    match: {
      goals: ['career', 'startup'],
      activities: ['listen'],
      profiles: ['student', 'professional', 'founder'],
      rhythm: 'monthly',
    },
  },
  {
    id: 'theatre',
    name: 'Theatre Group',
    chapter: 'speak',
    focus: 'Stage acting and expression',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    format: 'Open to absolute beginners. Practice happens through virtual script-reading rounds and performance exercises.',
    rhythmLabel: 'Weekend practice',
    cost: 'Free',
    image: img('theatre-group'),
    actions: [{ label: 'Join the collective', href: links.forms.theatre }],
    match: {
      goals: ['confidence', 'friends'],
      activities: ['perform', 'speak'],
      profiles: ['creative', 'student'],
      rhythm: 'weekly',
    },
  },
  {
    id: 'professionals',
    name: 'InteractUp Professionals',
    chapter: 'skill',
    focus: 'Networking and career moves',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    format: 'Two ways in: city meetups in person, or the wider network for corporate chapters and referrals.',
    rhythmLabel: 'City meetups',
    cost: 'Free',
    image: img('professionals'),
    actions: [
      { label: 'Join a city meetup', href: links.forms.cityMeetups },
      { label: 'Join for referrals', href: links.forms.referrals },
    ],
    match: { goals: ['career', 'friends'], activities: ['network'], profiles: ['professional'], rhythm: 'monthly' },
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    chapter: 'skill',
    focus: 'Valuations, AI and strategy',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    format: 'Groups of six or seven each study a new topic, then teach it to the others in ten minutes.',
    rhythmLabel: 'Weekly sessions',
    cost: 'Free, by invitation',
    image: img('mind-nutrients'),
    actions: [{ label: 'Apply for an invite', href: links.forms.mindNutrients }],
    match: {
      goals: ['hard-skills', 'career'],
      activities: ['teach', 'small-group'],
      profiles: ['student', 'professional'],
      rhythm: 'weekly',
    },
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Personal Branding',
    chapter: 'skill',
    focus: 'Profile and audience growth',
    description:
      'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    format: 'Weekly content prompts, profile audits and joint mastermind sessions. This is the one paid programme on the list.',
    rhythmLabel: 'Lifetime access',
    cost: '₹2,500 once',
    image: img('linkedin-branding'),
    actions: [{ label: 'See the programme', href: links.forms.linkedinBranding }],
    match: {
      goals: ['visibility', 'career'],
      activities: ['network'],
      profiles: ['professional', 'founder', 'student'],
      rhythm: 'weekly',
    },
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    chapter: 'show',
    focus: 'Audits, research and corporate work',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    format: 'Trained student cohorts work on the ground, with structured briefs and reporting. Openings are posted in the community.',
    rhythmLabel: 'Per project',
    cost: 'Free to join',
    image: img('live-projects'),
    actions: [
      { label: 'Hear about openings', href: links.community },
      {
        label: 'Ask about live projects',
        href: whatsappMessage("Hi InteractUp team, I'd like to take part in a live project. Which ones are open near me?"),
      },
    ],
    match: {
      goals: ['field', 'career'],
      activities: ['on-ground'],
      profiles: ['student'],
      rhythm: 'project',
    },
  },
  {
    id: 'blueprint',
    name: 'Blueprint Syndicate',
    chapter: 'start',
    focus: 'Build and test new ideas',
    description:
      'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    format: 'Partners take ownership inside the core team: project management, team leading, visual marketing and operations. The form asks for a Google sign-in.',
    rhythmLabel: 'Per project',
    cost: 'Free',
    image: img('blueprint-syndicate'),
    actions: [
      { label: 'Apply to join', href: links.startupPitch },
      {
        label: 'Ask on WhatsApp',
        href: whatsappMessage("Hi InteractUp team, I'd like to apply to the Blueprint Syndicate. Could you share the next step?"),
      },
    ],
    match: {
      goals: ['startup', 'hard-skills', 'field'],
      activities: ['build', 'small-group'],
      profiles: ['founder', 'student', 'creative'],
      rhythm: 'project',
    },
  },
  {
    id: 'startup',
    name: 'Start-Up Group',
    chapter: 'start',
    focus: 'Funding expos and summits',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    format: 'Weekly check-ins for early feedback, launch roadblocks and first products, with help finding a co-founder.',
    rhythmLabel: 'Weekly check-ins',
    cost: 'Free',
    image: img('startup-group'),
    actions: [
      {
        label: 'Join on WhatsApp',
        href: whatsappMessage("Hi! I'm interested in joining the InteractUp Start-Up Group."),
      },
    ],
    match: { goals: ['startup'], activities: ['build', 'network'], profiles: ['founder'], rhythm: 'weekly' },
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    chapter: 'link',
    focus: 'Friendships and wellbeing',
    description:
      'Warm, supportive peer circles where strangers become real friends, helping members beat stress, isolation, and loneliness.',
    format: 'Curated groups of 10 to 12 meet online every other week, with some offline socials.',
    rhythmLabel: 'Every two weeks',
    cost: 'Free',
    image: img('connect-circle'),
    actions: [{ label: 'Join a circle', href: links.forms.connectCircle }],
    match: {
      goals: ['friends', 'confidence'],
      activities: ['small-group'],
      profiles: ['student', 'professional', 'creative', 'founder'],
      rhythm: 'monthly',
    },
  },
  {
    id: 'social',
    name: 'InteractUp Social',
    chapter: 'link',
    focus: 'Schools and community care',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    format: 'Monthly projects run by local volunteer chapters: donation drives, youth mental health support and community service.',
    rhythmLabel: 'Monthly projects',
    cost: 'Free',
    image: img('interactup-social'),
    actions: [{ label: 'Volunteer with us', href: links.community }],
    match: {
      goals: ['give-back', 'field'],
      activities: ['on-ground'],
      profiles: ['student', 'professional', 'creative'],
      rhythm: 'monthly',
    },
  },
  {
    id: 'international',
    name: 'InteractUp International',
    chapter: 'link',
    focus: 'Global delegates and summits',
    description:
      'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    format: 'Monthly meets are online, so you can take part from any time zone. The International Youth Summit brings country delegations together, and partner campuses can send students.',
    rhythmLabel: 'Monthly meets',
    cost: 'Free',
    image: img('interactup-international'),
    actions: [{ label: 'Ask for the next meet', href: links.community }],
    match: {
      goals: ['global'],
      activities: ['debate', 'network', 'listen'],
      profiles: ['student', 'professional'],
      rhythm: 'monthly',
    },
  },
]
