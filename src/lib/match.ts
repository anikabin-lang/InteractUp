import type { Activity, Goal, Initiative, Profile, Rhythm } from '../data/initiatives.ts'

export interface Answers {
  profile: Profile | null
  goals: Goal[]
  activities: Activity[]
  /** `null` means "whatever works". */
  rhythm: Rhythm | null
}

export interface Match {
  initiative: Initiative
  score: number
  reasons: string[]
}

export const goalLabels: Record<Goal, string> = {
  confidence: 'Get over stage fear',
  career: 'Get job-ready',
  'hard-skills': 'Learn hard skills',
  field: 'Get real work experience',
  startup: 'Build something of my own',
  visibility: 'Get noticed online',
  friends: 'Make real friends',
  'give-back': 'Give back',
  global: 'Meet people worldwide',
}

export const activityLabels: Record<Activity, string> = {
  speak: 'Speaking live',
  debate: 'Debating',
  perform: 'Acting and stories',
  'small-group': 'Small group talks',
  teach: 'Teaching a topic',
  'on-ground': 'Being out in the field',
  build: 'Building and testing',
  listen: 'Listening to leaders',
  network: 'Meeting new people',
}

export const profileLabels: Record<Profile, string> = {
  student: 'Student',
  professional: 'Working professional',
  founder: 'Founder',
  creative: 'Writer, actor or artist',
}

export const rhythmLabels: Record<Rhythm, string> = {
  weekly: 'Every week',
  monthly: 'Once or twice a month',
  project: 'One project at a time',
}

const WEIGHT = { leadGoal: 6, goal: 4, leadActivity: 5, activity: 3, rhythm: 2, profile: 1.5 }

/**
 * Plain, explainable matching. The first goal and activity listed on an initiative
 * are what it is mainly for, so they count for more. No answer ever subtracts.
 */
export function matchInitiatives(all: Initiative[], answers: Answers): Match[] {
  return all
    .map((initiative) => {
      const { match } = initiative
      const reasons: string[] = []
      let score = 0
      match.goals.forEach((g, i) => {
        if (!answers.goals.includes(g)) return
        score += i === 0 ? WEIGHT.leadGoal : WEIGHT.goal
        reasons.push(goalLabels[g])
      })
      match.activities.forEach((a, i) => {
        if (!answers.activities.includes(a)) return
        score += i === 0 ? WEIGHT.leadActivity : WEIGHT.activity
        reasons.push(activityLabels[a])
      })
      // Profile and rhythm refine a match. They never create one on their own.
      if (score > 0) {
        if (answers.profile && match.profiles.includes(answers.profile)) {
          score += match.profiles[0] === answers.profile ? WEIGHT.profile * 1.5 : WEIGHT.profile
        }
        if (answers.rhythm === match.rhythm) {
          score += WEIGHT.rhythm
          reasons.push(rhythmLabels[match.rhythm])
        }
      }
      return { initiative, score, reasons }
    })
    .sort((a, b) => b.score - a.score)
}
