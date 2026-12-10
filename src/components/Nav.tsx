import { href, type Route } from '../router'

export function Nav({ route }: { route: Route }) {
  const tab =
    route.name === 'catalog' ? 'catalog' : route.name === 'activities' || route.name === 'activity' ? 'activities' : 'mood'
  return (
    <nav className="nav">
      <a href={href.home} className={tab === 'mood' ? 'on' : ''}>
        <span>🐧</span>Mood
      </a>
      <a href={href.activities} className={tab === 'activities' ? 'on' : ''}>
        <span>🃏</span>Activities
      </a>
      <a href={href.catalog} className={tab === 'catalog' ? 'on' : ''}>
        <span>⭐</span>Catalog
      </a>
    </nav>
  )
}
