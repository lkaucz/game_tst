import type { EffectKey } from './types'

export const EFFECTS: { key: EffectKey; label: string; emoji: string }[] = [
  { key: 'energy', label: 'Agitation / energy', emoji: '⚡' },
  { key: 'relaxation', label: 'Relaxation', emoji: '🫠' },
  { key: 'sleep', label: 'Sleep', emoji: '😴' },
  { key: 'euphoria', label: 'Euphoria', emoji: '🤩' },
  { key: 'creativity', label: 'Creativity', emoji: '🎨' },
  { key: 'focus', label: 'Focus', emoji: '🎯' },
  { key: 'appetite', label: 'Munchies', emoji: '🍕' },
]

export const effectLabel = (k: EffectKey) => EFFECTS.find((e) => e.key === k)!.label
