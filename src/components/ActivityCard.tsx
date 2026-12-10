import { href } from '../router'
import type { Activity } from '../data/types'

const BASE = import.meta.env.BASE_URL

export function ActivityCard({ a, big = false }: { a: Activity; big?: boolean }) {
  const img = (
    <figure className={`card ${big ? 'big' : ''}`} style={{ background: a.color }}>
      <img src={`${BASE}cards/${a.card}`} alt="" loading="lazy" />
      <figcaption style={{ color: a.ink }}>{a.label}</figcaption>
    </figure>
  )
  return big ? img : <a href={href.activity(a.id)} className="card-link">{img}</a>
}
