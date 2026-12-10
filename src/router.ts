import { useEffect, useState } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'mood'; id: string }
  | { name: 'strain'; id: string }
  | { name: 'activities' }
  | { name: 'activity'; id: string }
  | { name: 'catalog' }

function parse(hash: string): Route {
  const [, a, b] = hash.replace(/^#/, '').split('/')
  if (a === 'mood' && b) return { name: 'mood', id: b }
  if (a === 'strain' && b) return { name: 'strain', id: b }
  if (a === 'activity' && b) return { name: 'activity', id: b }
  if (a === 'activities') return { name: 'activities' }
  if (a === 'catalog') return { name: 'catalog' }
  return { name: 'home' }
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash))
  useEffect(() => {
    const on = () => {
      setRoute(parse(location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export const href = {
  home: '#/',
  mood: (id: string) => `#/mood/${id}`,
  strain: (id: string) => `#/strain/${id}`,
  activities: '#/activities',
  activity: (id: string) => `#/activity/${id}`,
  catalog: '#/catalog',
}
