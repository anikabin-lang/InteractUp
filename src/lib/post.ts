/** The five achievements offered by the post builder on interactup.in, with plainer wording. */
export const achievements = [
  { id: 'fluency', label: 'Finished a fluency session', open: 'I spoke in front of a group this week.', close: 'InteractUp runs these sessions in batches of four, so everyone gets a turn and honest feedback.' },
  { id: 'certificate', label: 'Earned a streak certificate', open: 'I moved up a rank on the InteractUp streak ladder.', close: 'You keep your rank when you lose a round, which makes it easier to keep turning up.' },
  { id: 'case', label: 'Solved a case challenge', open: 'Three of us took on a business case together.', close: 'It was an InteractUp challenge, with teammates from completely different fields.' },
  { id: 'circle', label: 'Took part in a Connect Circle', open: 'I spent an evening talking with people I had never met.', close: 'InteractUp calls it a Connect Circle: ten to twelve people, no stage and no audience.' },
  { id: 'pitch', label: 'Pitched a startup idea', open: 'I pitched an idea before it was ready.', close: 'The InteractUp startup check-in is a good place to hear what is missing.' },
] as const

export type AchievementId = (typeof achievements)[number]['id']

/** Drafts a short post around the writer's own sentence. Fixed templates, no AI. */
export function draftPost(id: AchievementId, detail: string): string {
  const a = achievements.find((x) => x.id === id)!
  const own = detail.trim().replace(/\s+/g, ' ')
  const sentence = own && (/[.!?…]$/.test(own) ? own : `${own}.`)
  return [a.open, sentence, a.close, '#InteractUp'].filter(Boolean).join('\n\n')
}
