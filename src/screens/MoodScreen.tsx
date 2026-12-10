import { activityById } from '../data/activities'
import { rankStrains } from '../data/match'
import { moodById } from '../data/moods'
import { href } from '../router'
import { Penguin } from '../components/Penguin'
import { StrainRow } from '../components/StrainRow'
import { ActivityCard } from '../components/ActivityCard'

export function MoodScreen({ id }: { id: string }) {
  const mood = moodById(id)
  if (!mood) return <p>Mood not found. <a href={href.home}>Back</a></p>
  const ranked = rankStrains(mood.weights, 5)
  return (
    <>
      <a className="back" href={href.home}>← Moods</a>
      <header className="scene" style={{ background: mood.color, color: mood.color === '#7953a2' ? '#fff' : undefined }}>
        <span className={`scene-emoji anim-${mood.anim}`}>{mood.emoji}</span>
        <Penguin anim={mood.anim} size={120} />
        <div>
          <h1>{mood.label}</h1>
          <p>{mood.tagline}</p>
        </div>
      </header>

      <h2 className="section-title">Recommended strains</h2>
      <div className="list">
        {ranked.map(({ strain, score }) => (
          <StrainRow key={strain.id} s={strain} score={score} />
        ))}
      </div>

      <h2 className="section-title">Recommended activities</h2>
      <div className="card-scroller">
        {mood.activities.map((aid) => {
          const a = activityById(aid)
          return a ? <ActivityCard key={a.id} a={a} /> : null
        })}
      </div>
    </>
  )
}
