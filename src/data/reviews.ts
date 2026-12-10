import type { Review } from './types'

// Example comments (placeholder) + anything the user adds, kept in localStorage.
const SEED: Record<string, Review[]> = {
  'amnesia-haze': [{ name: 'Marta', stars: 5, text: 'Walked the whole Jordaan smiling.', date: '2026-11-02' }],
  'northern-lights': [{ name: 'Tom', stars: 4, text: 'Slept like a baby penguin.', date: '2026-10-21' }],
  gelato: [{ name: 'Aiko', stars: 5, text: 'Sweet and giggly, perfect for a date.', date: '2026-11-18' }],
}

const key = (id: string) => `reviews:${id}`

export function getReviews(id: string): Review[] {
  let mine: Review[] = []
  try {
    mine = JSON.parse(localStorage.getItem(key(id)) || '[]')
  } catch {
    mine = []
  }
  return [...mine, ...(SEED[id] ?? [])]
}

export function addReview(id: string, r: Review) {
  let mine: Review[] = []
  try {
    mine = JSON.parse(localStorage.getItem(key(id)) || '[]')
  } catch {
    mine = []
  }
  localStorage.setItem(key(id), JSON.stringify([r, ...mine]))
}
