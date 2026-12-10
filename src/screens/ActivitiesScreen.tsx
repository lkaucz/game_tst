import { ACTIVITIES } from '../data/activities'
import { ActivityCard } from '../components/ActivityCard'

export function ActivitiesScreen() {
  return (
    <>
      <h1 className="page-title">What are you up to?</h1>
      <p className="muted">Tap a card to see which strains go well with it.</p>
      <div className="card-grid">
        {ACTIVITIES.map((a) => (
          <ActivityCard key={a.id} a={a} />
        ))}
      </div>
    </>
  )
}
