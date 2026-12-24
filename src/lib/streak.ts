/** The six ranks of the InteractUp streak ladder, lowest first. */
export const ranks = ['Bronze 2', 'Bronze 1', 'Silver 2', 'Silver 1', 'Gold 2', 'Gold 1'] as const

export interface Streak {
  /** -1 is a newcomer with no rank yet. */
  rank: number
  wins: number
  /** After a loss the rank is kept, but the next win only defends it. */
  paused: boolean
  message: string
}

export const newcomer: Streak = { rank: -1, wins: 0, paused: false, message: 'You start as a newcomer. Win a round to reach Bronze 2.' }

/** Same rules as the official ladder: a loss pauses you and never drops you. */
export function play(s: Streak, won: boolean): Streak {
  if (!won) {
    return s.rank < 0
      ? { ...newcomer, message: 'No rank to lose yet. Try another round.' }
      : { ...s, wins: 0, paused: true, message: `You keep ${ranks[s.rank]}. Win the next round to pick up where you left off.` }
  }
  if (s.paused) return { ...s, wins: 1, paused: false, message: `${ranks[s.rank]} defended. The next win moves you up.` }
  if (s.rank === ranks.length - 1) return { ...s, wins: s.wins + 1, message: `Still Gold 1, with ${s.wins + 1} wins in a row. There is nothing higher.` }
  const rank = s.rank + 1
  return { rank, wins: s.wins + 1, paused: false, message: `Up to ${ranks[rank]}.` }
}
