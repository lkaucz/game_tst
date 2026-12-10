import { href } from '../router'
import type { Strain } from '../data/types'
import { StrainBadge } from './StrainBadge'

export function StrainRow({ s, score }: { s: Strain; score?: number }) {
  return (
    <a className="strain-row" href={href.strain(s.id)}>
      <StrainBadge s={s} />
      <span className="strain-row-main">
        <strong>{s.name}</strong>
        <small>
          {s.type} · THC {s.thc}% · CBD {s.cbd}%
        </small>
        <small className="muted">{s.smells}</small>
      </span>
      {score !== undefined && <span className="match">{score}%</span>}
      {s.bestSeller && score === undefined && <span className="chip hot">Best seller</span>}
    </a>
  )
}
