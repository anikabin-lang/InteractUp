import assert from 'node:assert/strict'
import { test } from 'node:test'
import { newcomer, play, ranks } from '../src/lib/streak.ts'

const run = (results: string) => [...results].reduce((s, r) => play(s, r === 'w'), newcomer)

test('six straight wins reach Gold 1, and further wins stay there', () => {
  assert.equal(ranks[run('wwwwww').rank], 'Gold 1')
  assert.equal(run('wwwwwwww').rank, 5)
  assert.equal(run('wwwwwwww').wins, 8)
})

test('a loss keeps the rank, and the next win only defends it', () => {
  assert.deepEqual([run('wwl').rank, run('wwl').paused], [1, true])
  assert.deepEqual([run('wwlw').rank, run('wwlw').wins], [1, 1])
  assert.equal(run('wwlww').rank, 2)
})

test('a newcomer who loses is still a newcomer', () => assert.equal(run('ll').rank, -1))
