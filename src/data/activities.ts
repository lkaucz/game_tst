import type { Activity } from './types'

// Card art: léo's hand-drawn cards, vectorised in Illustrator (public/cards).
export const ACTIVITIES: Activity[] = [
  { id: 'dating', label: 'Dating', card: 'card-1.svg', color: '#edbdd8', ink: '#1f1d3d',
    blurb: 'Two penguins, some hearts. Keep it light and giggly.',
    weights: { euphoria: 3, relaxation: 2, energy: 1 } },
  { id: 'eating', label: 'Eating', card: 'card-2.svg', color: '#fec878', ink: '#1f1d3d',
    blurb: 'Snack attack. Strains that bring the munchies.',
    weights: { appetite: 3, relaxation: 2, euphoria: 1 } },
  { id: 'riding-a-bike', label: 'Riding a bike', card: 'card-3.svg', color: '#150e20', ink: '#fcbd88',
    blurb: 'Canal rides need a clear head. Light and uplifting only.',
    weights: { energy: 3, focus: 3, euphoria: 1 } },
  { id: 'playing-games-2', label: 'Playing Games', card: 'card-4.svg', color: '#00aa79', ink: '#fbf06d',
    blurb: 'Board games, card games, whatever is on the table.',
    weights: { focus: 2, euphoria: 2, creativity: 2 } },
  { id: 'sunbathing', label: 'Sunbathing', card: 'card-5.svg', color: '#fff1aa', ink: '#1f1d3d',
    blurb: 'Park, towel, sun. Mellow and easy.',
    weights: { relaxation: 3, euphoria: 1, sleep: 1 } },
  { id: 'playing-video-games', label: 'Playing Games', card: 'card-6.svg', color: '#7953a2', ink: '#ffffff',
    blurb: 'Controller in hand. Focus plus a bit of fun.',
    weights: { focus: 3, euphoria: 2, energy: 1 } },
  { id: 'playing-guitar', label: 'Playing Guitar', card: 'card-7.svg', color: '#faed34', ink: '#1f1d3d',
    blurb: 'Jam session. Creativity first.',
    weights: { creativity: 3, euphoria: 2, relaxation: 1 } },
  { id: 'cooking', label: 'Cooking', card: 'card-8.svg', color: '#eff8f4', ink: '#1f1d3d',
    blurb: 'Chef penguin. Creative, focused, and hungry.',
    weights: { creativity: 2, appetite: 2, focus: 1 } },
  { id: 'sunny-day', label: 'Sunny Day', card: 'card-9.svg', color: '#fff1aa', ink: '#1f1d3d',
    blurb: 'Skateboard out, sun out. Energy and good vibes.',
    weights: { energy: 3, euphoria: 2, creativity: 1 } },
]

export const activityById = (id: string) => ACTIVITIES.find((a) => a.id === id)
