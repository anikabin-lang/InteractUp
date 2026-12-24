import assert from 'node:assert/strict'
import { test } from 'node:test'
import { openContests } from '../src/data/community.ts'
import { achievements, draftPost } from '../src/lib/post.ts'

test('every achievement drafts a post that keeps the writer’s own words', () => {
  for (const a of achievements) assert.ok(draftPost(a.id, 'I argued both sides').includes('\n\nI argued both sides.\n\n'), a.id)
})

test('an empty sentence leaves no gap, and end punctuation is not doubled', () => {
  assert.ok(!draftPost('case', '  ').includes('\n\n\n'))
  assert.ok(draftPost('case', 'We won!').includes('We won!\n'))
})

test('contests disappear once they close', () => {
  const now = openContests(new Date('2026-12-24T12:00:00+05:30')).map((c) => c.title)
  const later = openContests(new Date('2027-01-05T12:00:00+05:30')).map((c) => c.title)
  assert.ok(now.includes('Your Idea. Our Capital') && !later.includes('Your Idea. Our Capital'))
  assert.ok(later.includes('Valuation Vanguard 2026') && later.includes('Impromptu debates and stage presence'))
  assert.ok(!now.includes('The Great Debate'))
})
