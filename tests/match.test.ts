import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initiatives, type Activity, type Goal, type Profile, type Rhythm } from '../src/data/initiatives.ts'
import { activityLabels, goalLabels, matchInitiatives, profileLabels, rhythmLabels } from '../src/lib/match.ts'

const goals = Object.keys(goalLabels) as Goal[]
const activities = Object.keys(activityLabels) as Activity[]
const profiles = Object.keys(profileLabels) as Profile[]
const rhythms = Object.keys(rhythmLabels) as Rhythm[]

test('there are 13 initiatives with unique ids', () => {
  assert.equal(initiatives.length, 13)
  assert.equal(new Set(initiatives.map((i) => i.id)).size, 13)
})

test('every initiative can come first for some set of answers', () => {
  const winners = new Set<string>()
  for (const g of goals) for (const a of activities) for (const p of profiles) for (const r of [null, ...rhythms]) {
    winners.add(matchInitiatives(initiatives, { profile: p, goals: [g], activities: [a], rhythm: r })[0].initiative.id)
  }
  assert.deepEqual(initiatives.filter((i) => !winners.has(i.id)).map((i) => i.id), [])
})

test('every goal and every activity leads to at least one initiative', () => {
  for (const g of goals) assert.ok(initiatives.some((i) => i.match.goals.includes(g)), g)
  for (const a of activities) assert.ok(initiatives.some((i) => i.match.activities.includes(a)), a)
})

test('profile and rhythm alone recommend nothing', () => {
  const [top] = matchInitiatives(initiatives, { profile: 'student', goals: [], activities: [], rhythm: 'weekly' })
  assert.equal(top.score, 0)
})

test('results explain themselves', () => {
  const [top] = matchInitiatives(initiatives, { profile: null, goals: ['global'], activities: [], rhythm: 'monthly' })
  assert.equal(top.initiative.id, 'international')
  assert.deepEqual(top.reasons, ['Meet people worldwide', 'Once or twice a month'])
})
