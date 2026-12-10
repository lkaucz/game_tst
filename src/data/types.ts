export type EffectKey =
  | 'energy'
  | 'relaxation'
  | 'sleep'
  | 'euphoria'
  | 'creativity'
  | 'focus'
  | 'appetite'

export type Weights = Partial<Record<EffectKey, number>>

export interface Strain {
  id: string
  name: string
  type: 'Sativa' | 'Indica' | 'Hybrid' | 'CBD'
  thc: number // %
  cbd: number // %
  color: string
  smells: string
  taste: string
  duration: string
  burn: 'Slow burn' | 'Medium burn' | 'Fast burn'
  bestSeller?: boolean
  idealFor: string
  ratings: Record<EffectKey, 1 | 2 | 3 | 4 | 5>
}

export interface Mood {
  id: string
  label: string
  emoji: string
  color: string
  tagline: string
  anim: 'bounce' | 'wiggle' | 'float' | 'sway'
  weights: Weights
  activities: string[]
}

export interface Activity {
  id: string
  label: string
  card: string
  color: string
  ink: string
  blurb: string
  weights: Weights
}

export interface Review {
  name: string
  stars: number
  text: string
  date: string
}
