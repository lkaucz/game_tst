import { activityById } from '../data/activities'
import { rankStrains } from '../data/match'
import { href } from '../router'
import { ActivityCard } from '../components/ActivityCard'
import { StrainRow } from '../components/StrainRow'

export function ActivityScreen({ id }: { id: string }) {
  const a = activityById(id)
  if (!a) return <p>Activity not found. <a href={href.activities}>Back</a></p>
  return (
    <>
      <a className="back" href={href.activities}>← Activities</a>
      <div className="activity-head">
        <ActivityCard a={a} big />
        <div>
          <h1>{a.label}</h1>
          <p>{a.blurb}</p>
        </div>
      </div>
      <h2 className="section-title">Good strains for this</h2>
      <div className="list">
        {rankStrains(a.weights, 4).map(({ strain, score }) => (
          <StrainRow key={strain.id} s={strain} score={score} />
        ))}
      </div>
    </>
  )
}
