import { STRAINS } from './strains'
import type { Strain, Weights } from './types'

/** Score 0–100: how well a strain's 1–5 ratings fit a set of effect weights. */
export function matchScore(s: Strain, w: Weights): number {
  let score = 0
  let max = 0
  let min = 0
  for (const [k, weight] of Object.entries(w) as [keyof Strain['ratings'], number][]) {
    const r = s.ratings[k]
    score += weight * r
    max += weight > 0 ? weight * 5 : weight * 1
    min += weight > 0 ? weight * 1 : weight * 5
  }
  if (max === min) return 0
  return Math.round(((score - min) / (max - min)) * 100)
}

export function rankStrains(w: Weights, limit = 5) {
  return STRAINS.map((s) => ({ strain: s, score: matchScore(s, w) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
