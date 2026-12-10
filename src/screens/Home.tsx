import { ACTIVITIES } from '../data/activities'
import { MOODS } from '../data/moods'
import { href } from '../router'
import { Penguin } from '../components/Penguin'
import { ActivityCard } from '../components/ActivityCard'

export function Home() {
  return (
    <>
      <p className="tagline">Find the weed</p>
      <header className="hero">
        <Penguin anim="bounce" size={110} />
        <div className="bubble">
          <small>Hi! Today I'm feeling…</small>
          <h1>My mood for today is…</h1>
        </div>
      </header>

      <section className="mood-grid">
        {MOODS.map((m) => (
          <a key={m.id} href={href.mood(m.id)} className="mood-tile" style={{ background: m.color, color: m.color === '#7953a2' ? '#fff' : undefined }}>
            <span className={`emoji anim-${m.anim}`}>{m.emoji}</span>
            <strong>{m.label}</strong>
          </a>
        ))}
      </section>

      <h2 className="section-title">…or pick what you're about to do</h2>
      <div className="card-scroller">
        {ACTIVITIES.map((a) => (
          <ActivityCard key={a.id} a={a} />
        ))}
      </div>
    </>
  )
}
