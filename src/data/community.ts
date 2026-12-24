import { links } from './links.ts'

export interface EventItem {
  id: string
  title: string
  kind: 'Talk' | 'Contest' | 'Workshop' | 'Reel'
  text: string
  image: string
  width: number
  height: number
  video?: string
}

const poster = (id: string, width: number, height: number) => ({ id, image: `/media/events/${id}.webp`, width, height })

/** Real posters and recordings from past InteractUp events, as published in the official gallery. */
export const events: EventItem[] = [
  { ...poster('turncoat', 568, 717), title: 'Turncoat', kind: 'Contest', text: 'Argue for the motion. On command, switch sides and argue against yourself.' },
  { ...poster('inspire_rajeev', 533, 679), title: 'InspireTalk: Rajeev Tiwary', kind: 'Talk', text: 'Consulting unlocked: how to break in from any background, and what firms look for.' },
  { id: 'jam-1', title: 'JAM 2.0', kind: 'Reel', text: 'A real Just A Minute round. The topic: "Honesty is overrated in a world built on comfort."', image: '/media/events/jam-1.jpg', video: '/media/events/jam-1.mp4', width: 540, height: 960 },
  { ...poster('orators_arena', 573, 717), title: "The Orator's Arena", kind: 'Contest', text: 'Public speaking battles with critical thinking drills, extempore and a case round.' },
  { ...poster('volvo_talk', 508, 721), title: 'Shaping Leaders: The HR Talk', kind: 'Talk', text: 'Aravind Warrier on recruitment and talent, followed by an impromptu speaking battle.' },
  { ...poster('meetup_bangalore', 478, 717), title: 'Professionals Meetup, Bangalore', kind: 'Workshop', text: 'An evening in Indiranagar for people who had only met on LinkedIn.' },
  { ...poster('speaking_battle_intense', 477, 703), title: 'Intense Speaking Battle, Grand Finale', kind: 'Contest', text: 'Five rounds: debate, turncoat, JAM, mock press and extempore.' },
  { ...poster('bain_talk', 473, 575), title: 'Think You Need an IIM ABC to Crack MBB?', kind: 'Talk', text: 'Shailendra Singh on breaking into consulting without the conventional path.' },
  { id: 'jam-2', title: 'JAM 2.0, round five', kind: 'Reel', text: 'The topic: "If life had a customer care helpline." Objections included.', image: '/media/events/jam-2.jpg', video: '/media/events/jam-2.mp4', width: 540, height: 960 },
  { ...poster('hustle_market', 717, 724), title: 'Hustle and Market', kind: 'Workshop', text: 'Start with ₹100 in Connaught Place. Turn it into ₹1,000 through ethical, creative selling.' },
  { ...poster('inspire_agam', 541, 676), title: 'InspireTalk: Agam Agarwal', kind: 'Talk', text: 'The courage to choose uncertainty, and leaving a safe path to start something.' },
  { ...poster('cv_review', 538, 534), title: 'CV Reviews and Mock Interviews', kind: 'Workshop', text: 'Free one-to-one feedback, open to everyone.' },
  { ...poster('darpan_talk', 521, 724), title: 'Learn from a CXO-Level Leader', kind: 'Talk', text: 'Darpan Vashishtha on interviews, recruiting and a career across several industries.' },
  { ...poster('speaking_battle', 720, 401), title: 'Battle of Nations', kind: 'Contest', text: 'Ten teams, ten nations: part Model UN, part debate, with a new power each turn.' },
  { ...poster('startup_scaleup', 497, 721), title: 'Startup to Scaleup: Satya Mehta', kind: 'Talk', text: 'Lessons from a founder of several ventures, then a surprise group discussion round.' },
  { ...poster('cfa_talk', 575, 723), title: 'Breaking Into Finance', kind: 'Talk', text: 'CA Sai Charan and Unnati Jain on CA, CFA and careers in finance.' },
  { ...poster('paytm_talk', 509, 718), title: 'Leadership Insights: Ashish Agarwal', kind: 'Talk', text: 'Skills for senior roles, resumes and communication.' },
]

export interface Contest {
  title: string
  text: string
  action: string
  href: string
  /** Registration deadline from Unstop. A midnight deadline is written as the evening before. Left out where the official site lists none. */
  closes?: string
}

/** Checked against Unstop and interactup.in on this date. Contests hide themselves once they close. */
export const contestsChecked = '24 December 2026'
const contests: Contest[] = [
  { title: 'Your Idea. Our Capital', text: 'Pitch a business in a 90-second video. Selected teams can receive ₹10,000 a month for five months to run it. First come, first served, so it may close early.', action: 'See the contest', href: 'https://unstop.com/competitions/your-idea-our-capital-season-2-interactup-1773293', closes: '2026-12-31T07:04:00+05:30' },
  { title: 'Join the National Core Committee', text: 'Fill in a form, then give a five-minute pitch: three on what InteractUp does, two on what you would add.', action: 'See the selection', href: 'https://unstop.com/competitions/national-level-ngos-core-committee-selection-challenge-2026-nov-2026-aug-2027-interactup-1818674', closes: '2026-12-31T12:39:00+05:30' },
  { title: 'Be a Co-Founder', text: 'Help build a social experiences brand. The strongest candidates may join as co-founders, with investment of up to ₹1,00,000 subject to evaluation and terms.', action: 'See the contest', href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465', closes: '2027-01-30T02:20:00+05:30' },
  { title: 'Valuation Vanguard 2026', text: 'Free live mentorship in financial modelling, then value a real company in a short research report.', action: 'See the contest', href: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496', closes: '2027-01-31T06:48:00+05:30' },
  { title: 'NEXUS National Hackathon', text: 'Redesign, build and deploy a working version of InteractUp’s website. ₹50,000 prize pool.', action: 'See the contest', href: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645', closes: '2026-12-30T23:59:59+05:30' },
  { title: 'Impromptu debates and stage presence', text: 'Get a surprise topic and two minutes to make your case.', action: 'Ask to take part', href: links.community },
  { title: 'Connect Circle wellness mixer', text: 'Share stories, play a few games and leave with friends.', action: 'Register', href: links.forms.connectCircle },
  { title: 'Soft skills casing challenge', text: 'Solve a business or social problem in a team of three.', action: 'Ask to take part', href: links.community },
]

export const openContests = (now = new Date()) => contests.filter((c) => !c.closes || new Date(c.closes) > now)

export const closingDate = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' }).format(new Date(iso))

export const faqs = [
  { q: 'Is it really free?', a: 'Joining the community, the weekly sessions and most initiatives cost nothing. LinkedIn Personal Branding is a paid programme (₹2,500), and immersion programmes are priced per student for partner colleges.' },
  { q: 'I freeze when I have to speak. Is this for me?', a: 'Yes, you are who it was built for. You start in a small, supportive group and move through short rounds such as JAM, debate, mock press and storytelling as you feel ready.' },
  { q: 'Can I join from outside India?', a: 'Yes. InteractUp International holds monthly online meets and open speaking cohorts, so you can take part from any time zone.' },
  { q: 'How do colleges and companies work with InteractUp?', a: 'Colleges open an official chapter for competitions, internships and delegations. Companies commission field audits, research, campus campaigns and competitions. Both start with a message through the enquiry form.' },
  { q: 'How do certificates work?', a: 'Contest wins earn certificates with a verification ID, which employers and colleges can check in the Streak Arena on interactup.in. Losing a round pauses your streak without resetting it.' },
]
