import type { Strain } from '../data/types'

export function StrainBadge({ s, size = 52 }: { s: Strain; size?: number }) {
  const initials = s.name
    .replace(/[^A-Za-z ]/g, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
  return (
    <span className="badge" style={{ background: s.color, width: size, height: size, fontSize: size * 0.36 }}>
      {initials}
    </span>
  )
}
