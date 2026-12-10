import { useMemo, useState } from 'react'
import { EFFECTS } from '../data/effects'
import { STRAINS } from '../data/strains'
import type { EffectKey, Strain } from '../data/types'
import { href } from '../router'
import { StrainBadge } from '../components/StrainBadge'
import { Stars } from '../components/Stars'

const TYPES: (Strain['type'] | 'All')[] = ['All', 'Sativa', 'Indica', 'Hybrid', 'CBD']

export function CatalogScreen() {
  const [q, setQ] = useState('')
  const [type, setType] = useState<(typeof TYPES)[number]>('All')
  const [sort, setSort] = useState<EffectKey | 'name'>('name')

  const list = useMemo(() => {
    const out = STRAINS.filter(
      (s) => (type === 'All' || s.type === type) && s.name.toLowerCase().includes(q.trim().toLowerCase()),
    )
    return out.sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b.ratings[sort] - a.ratings[sort]))
  }, [q, type, sort])

  return (
    <>
      <h1 className="page-title">Catalog</h1>
      <div className="filters">
        <input type="search" placeholder="Search strains…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="seg">
          {TYPES.map((t) => (
            <button key={t} className={t === type ? 'on' : ''} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
        <label>
          Sort by{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value as EffectKey | 'name')}>
            <option value="name">Name</option>
            {EFFECTS.map((e) => (
              <option key={e.key} value={e.key}>
                {e.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="catalog">
        {list.map((s) => (
          <a key={s.id} href={href.strain(s.id)} className="catalog-item">
            <div className="catalog-top">
              <StrainBadge s={s} size={44} />
              <div>
                <strong>{s.name}</strong>
                <small>
                  {s.type} · THC {s.thc}% · CBD {s.cbd}%
                </small>
              </div>
              {s.bestSeller && <span className="chip hot">Best seller</span>}
            </div>
            <ul className="effects compact">
              {EFFECTS.map((e) => (
                <li key={e.key} className={sort === e.key ? 'hl' : ''}>
                  <span>{e.emoji} {e.label}</span>
                  <Stars value={s.ratings[e.key]} size={14} />
                </li>
              ))}
            </ul>
          </a>
        ))}
        {list.length === 0 && <p className="muted">Nothing found.</p>}
      </div>
    </>
  )
}
