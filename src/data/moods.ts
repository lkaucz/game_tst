import type { Mood } from './types'

export const MOODS: Mood[] = [
  { id: 'creative', label: 'Creative', emoji: '🎨', color: '#faed34', anim: 'wiggle',
    tagline: 'Ideas flowing, pencil in hand.',
    weights: { creativity: 3, euphoria: 1, focus: 1 }, activities: ['playing-guitar', 'cooking', 'playing-games-2'] },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', color: '#00aa79', anim: 'bounce',
    tagline: 'Skate, bike, go go go.',
    weights: { energy: 3, focus: 1, euphoria: 1 }, activities: ['sunny-day', 'riding-a-bike', 'playing-video-games'] },
  { id: 'lazy-day', label: 'Lazy day', emoji: '🏝️', color: '#fec878', anim: 'sway',
    tagline: 'Hammock mode. Nothing to do.',
    weights: { relaxation: 3, sleep: 1, appetite: 1 }, activities: ['sunbathing', 'eating', 'playing-games-2'] },
  { id: 'social', label: 'Social', emoji: '💬', color: '#edbdd8', anim: 'bounce',
    tagline: 'Friends, laughs, maybe a date.',
    weights: { euphoria: 3, energy: 1, relaxation: 1 }, activities: ['dating', 'playing-games-2', 'eating'] },
  { id: 'sleepy', label: 'Sleepy', emoji: '🌙', color: '#7953a2', anim: 'float',
    tagline: 'Wind down and drift off.',
    weights: { sleep: 3, relaxation: 2 }, activities: ['sunbathing', 'eating'] },
  { id: 'calm', label: 'Just calm (CBD)', emoji: '🍃', color: '#d8f0e4', anim: 'float',
    tagline: 'Relax without the high.',
    weights: { relaxation: 3, focus: 1, euphoria: -2, energy: -1 }, activities: ['sunbathing', 'cooking'] },
]

export const moodById = (id: string) => MOODS.find((m) => m.id === id)
