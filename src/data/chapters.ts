/** The five verbs that organise the whole site. Each one owns a colour field and a group of initiatives. */
export type ChapterId = 'speak' | 'skill' | 'show' | 'start' | 'link'

export interface Chapter {
  id: ChapterId
  verb: string
  title: string
  line: string
  /** Colour field and the type colour that sits on it. All pairs pass 4.5:1. */
  field: string
  on: string
}

export const chapters: Chapter[] = [
  {
    id: 'speak',
    verb: 'Speak',
    title: 'Communication and leadership',
    line: 'Debates, extempore, theatre and weekly fluency sessions, in small groups that want you to do well.',
    field: 'var(--color-emerald)',
    on: 'var(--color-chalk)',
  },
  {
    id: 'skill',
    verb: 'Skill',
    title: 'Career and professional development',
    line: 'Mock interviews, CV reviews and peer sessions on valuation, AI tools and strategy.',
    field: 'var(--color-petal)',
    on: 'var(--color-ink)',
  },
  {
    id: 'show',
    verb: 'Show',
    title: 'Live projects and execution',
    line: 'Mystery audits, stock audits, market research and campus drives, on the ground across India.',
    field: 'var(--color-tangerine)',
    on: 'var(--color-ink)',
  },
  {
    id: 'start',
    verb: 'Start',
    title: 'Entrepreneurship and innovation',
    line: 'Bring a rough idea. Test it with real people, find a co-founder and learn to pitch it.',
    field: 'var(--color-marigold)',
    on: 'var(--color-ink)',
  },
  {
    id: 'link',
    verb: 'Link',
    title: 'Community and global opportunities',
    line: 'Friendship circles, city meetups, social drives and a monthly youth meet with delegates worldwide.',
    field: 'var(--color-sky)',
    on: 'var(--color-ink)',
  },
]

export const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c])) as Record<ChapterId, Chapter>
