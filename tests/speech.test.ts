import assert from 'node:assert/strict'
import { test } from 'node:test'
import { analyseLevels, countFillers, countWords, voiceThreshold } from '../src/lib/speech.ts'

const run = (level: number, ms: number) => Array<number>(ms / 50).fill(level)

test('silence measures as nothing', () => {
  assert.deepEqual(analyseLevels(run(0, 3000), 0.02), { speakingSeconds: 0, pauses: 0, longestPause: 0 })
})

test('counts a pause between phrases but ignores short gaps and the edges', () => {
  const levels = [...run(0, 2000), ...run(0.2, 3000), ...run(0, 300), ...run(0.2, 2700), ...run(0, 1500), ...run(0.2, 2000), ...run(0, 4000)]
  assert.deepEqual(analyseLevels(levels, 0.02), { speakingSeconds: 8, pauses: 1, longestPause: 1.5 })
})

test('threshold follows room noise within limits', () => {
  assert.equal(voiceThreshold([]), 0.015)
  assert.equal(voiceThreshold(run(0.001, 1000)), 0.012)
  assert.equal(voiceThreshold(run(0.02, 1000)), 0.05)
  assert.equal(voiceThreshold(run(0.5, 1000)), 0.08)
})

test('counts words and fillers', () => {
  assert.equal(countWords('  one two  three '), 3)
  assert.equal(countWords(''), 0)
  assert.equal(countFillers('Um, so basically I, uh, went there, you know. Summer umbrella.'), 4)
})
