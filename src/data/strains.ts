import type { Strain } from './types'

/**
 * PLACEHOLDER DATA — illustrative only.
 * Names are common strain names, but every rating, percentage and note below
 * is an example to drive the UI. Replace with the shop's real menu.
 */
export const STRAINS: Strain[] = [
  {
    id: 'amnesia-haze', name: 'Amnesia Haze', type: 'Sativa', thc: 20, cbd: 0.2, color: '#faed34',
    smells: 'Lemon & earthy spice', taste: 'Citrus, pepper', duration: '2–3 hours', burn: 'Medium burn', bestSeller: true,
    idealFor: 'Daytime wandering, music and long chats.',
    ratings: { energy: 4, relaxation: 2, sleep: 1, euphoria: 5, creativity: 4, focus: 3, appetite: 2 },
  },
  {
    id: 'northern-lights', name: 'Northern Lights', type: 'Indica', thc: 18, cbd: 0.3, color: '#7953a2',
    smells: 'Sweet pine', taste: 'Honey, wood', duration: '3–4 hours', burn: 'Slow burn', bestSeller: true,
    idealFor: 'Sofa, blanket, a movie and an early night.',
    ratings: { energy: 1, relaxation: 5, sleep: 5, euphoria: 3, creativity: 1, focus: 1, appetite: 4 },
  },
  {
    id: 'super-lemon-haze', name: 'Super Lemon Haze', type: 'Sativa', thc: 21, cbd: 0.1, color: '#e5e877',
    smells: 'Like fresh grapefruit', taste: 'Lemon candy', duration: '2 hours', burn: 'Fast burn',
    idealFor: 'Bike rides along the canals and sunny afternoons.',
    ratings: { energy: 5, relaxation: 2, sleep: 1, euphoria: 4, creativity: 4, focus: 4, appetite: 2 },
  },
  {
    id: 'white-widow', name: 'White Widow', type: 'Hybrid', thc: 19, cbd: 0.2, color: '#eff8f4',
    smells: 'Earthy, a little woody', taste: 'Pine, herbs', duration: '2–3 hours', burn: 'Medium burn',
    idealFor: 'A balanced classic for hanging out with friends.',
    ratings: { energy: 3, relaxation: 3, sleep: 2, euphoria: 4, creativity: 3, focus: 3, appetite: 3 },
  },
  {
    id: 'gorilla-glue', name: 'Gorilla Glue', type: 'Hybrid', thc: 25, cbd: 0.1, color: '#fcbd88',
    smells: 'Diesel & chocolate', taste: 'Coffee, earth', duration: '3–4 hours', burn: 'Slow burn', bestSeller: true,
    idealFor: 'Couch-lock evenings. Go slow, it is strong.',
    ratings: { energy: 2, relaxation: 5, sleep: 4, euphoria: 4, creativity: 2, focus: 1, appetite: 4 },
  },
  {
    id: 'blue-dream', name: 'Blue Dream', type: 'Hybrid', thc: 18, cbd: 0.2, color: '#8fa3d9',
    smells: 'Blueberries', taste: 'Sweet berry', duration: '2–3 hours', burn: 'Medium burn',
    idealFor: 'Drawing, writing, playing guitar.',
    ratings: { energy: 3, relaxation: 4, sleep: 2, euphoria: 4, creativity: 5, focus: 3, appetite: 3 },
  },
  {
    id: 'jack-herer', name: 'Jack Herer', type: 'Sativa', thc: 19, cbd: 0.1, color: '#00aa79',
    smells: 'Pine forest', taste: 'Spicy, woody', duration: '2–3 hours', burn: 'Medium burn',
    idealFor: 'Museums, games and anything that needs a clear head.',
    ratings: { energy: 4, relaxation: 2, sleep: 1, euphoria: 4, creativity: 5, focus: 5, appetite: 2 },
  },
  {
    id: 'gelato', name: 'Gelato', type: 'Hybrid', thc: 22, cbd: 0.1, color: '#edbdd8',
    smells: 'Sweet sherbet', taste: 'Berries & cream', duration: '2–3 hours', burn: 'Slow burn', bestSeller: true,
    idealFor: 'Dates, giggles and dessert.',
    ratings: { energy: 2, relaxation: 4, sleep: 3, euphoria: 5, creativity: 3, focus: 2, appetite: 4 },
  },
  {
    id: 'purple-kush', name: 'Purple Kush', type: 'Indica', thc: 20, cbd: 0.1, color: '#b49ad6',
    smells: 'Grape & earth', taste: 'Sweet grape', duration: '3–4 hours', burn: 'Slow burn',
    idealFor: 'Lazy days and a big dinner.',
    ratings: { energy: 1, relaxation: 5, sleep: 5, euphoria: 3, creativity: 1, focus: 1, appetite: 5 },
  },
  {
    id: 'durban-poison', name: 'Durban Poison', type: 'Sativa', thc: 18, cbd: 0.1, color: '#fec878',
    smells: 'Anise & sweet spice', taste: 'Licorice', duration: '2 hours', burn: 'Fast burn',
    idealFor: 'Active days, skating, cleaning the house (really).',
    ratings: { energy: 5, relaxation: 1, sleep: 1, euphoria: 4, creativity: 4, focus: 5, appetite: 2 },
  },
  {
    id: 'og-kush', name: 'OG Kush', type: 'Hybrid', thc: 21, cbd: 0.2, color: '#dc2826',
    smells: 'Fuel & lemon', taste: 'Earthy citrus', duration: '2–3 hours', burn: 'Medium burn',
    idealFor: 'Cooking something big and eating all of it.',
    ratings: { energy: 2, relaxation: 4, sleep: 3, euphoria: 4, creativity: 2, focus: 2, appetite: 5 },
  },
  {
    id: 'charlottes-web', name: "Charlotte's Web", type: 'CBD', thc: 0.3, cbd: 15, color: '#d8f0e4',
    smells: 'Fresh herbs', taste: 'Mild, grassy', duration: '3–5 hours', burn: 'Slow burn',
    idealFor: 'Calm without the high. Good first try.',
    ratings: { energy: 1, relaxation: 4, sleep: 2, euphoria: 1, creativity: 1, focus: 3, appetite: 1 },
  },
  {
    id: 'acdc', name: 'ACDC', type: 'CBD', thc: 1, cbd: 18, color: '#fff1aa',
    smells: 'Cherry & earth', taste: 'Sweet wood', duration: '3–4 hours', burn: 'Slow burn',
    idealFor: 'Sunbathing, stretching and doing nothing at all.',
    ratings: { energy: 1, relaxation: 4, sleep: 3, euphoria: 1, creativity: 2, focus: 3, appetite: 1 },
  },
]

export const strainById = (id: string) => STRAINS.find((s) => s.id === id)
