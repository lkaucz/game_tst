import { useState, type FormEvent } from 'react'
import { ACTIVITIES } from '../data/activities'
import { EFFECTS } from '../data/effects'
import { matchScore } from '../data/match'
import { addReview, getReviews } from '../data/reviews'
import { strainById } from '../data/strains'
import { href } from '../router'
import { ActivityCard } from '../components/ActivityCard'
import { StrainBadge } from '../components/StrainBadge'
import { StarInput, Stars } from '../components/Stars'

export function StrainScreen({ id }: { id: string }) {
  const s = strainById(id)
  const [reviews, setReviews] = useState(() => getReviews(id))
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [stars, setStars] = useState(0)

  if (!s) return <p>Strain not found. <a href={href.catalog}>Catalog</a></p>

  const bestFor = ACTIVITIES.map((a) => ({ a, score: matchScore(s, a.weights) }))
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
  const avg = reviews.length ? reviews.reduce((t, r) => t + r.stars, 0) / reviews.length : 0

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!stars || !text.trim()) return
    addReview(id, { name: name.trim() || 'Anonymous penguin', stars, text: text.trim(), date: new Date().toISOString().slice(0, 10) })
    setReviews(getReviews(id))
    setName('')
    setText('')
    setStars(0)
  }

  return (
    <>
      <a className="back" href="#" onClick={(e) => { e.preventDefault(); history.back() }}>← Back</a>
      <header className="strain-head" style={{ background: s.color }}>
        <StrainBadge s={s} size={72} />
        <div>
          <h1>{s.name}</h1>
          <p>
            {s.type} · THC {s.thc}% · CBD {s.cbd}%
          </p>
          {reviews.length > 0 && (
            <p className="avg">
              <Stars value={Math.round(avg)} /> {avg.toFixed(1)} ({reviews.length})
            </p>
          )}
        </div>
      </header>

      <div className="chips">
        {s.bestSeller && <span className="chip hot">🔥 Best seller</span>}
        <span className="chip">🕯️ {s.burn}</span>
        <span className="chip">⏱️ Lasts {s.duration}</span>
      </div>

      <section className="panel">
        <h2>Qualities</h2>
        <ul className="qualities">
          <li><span>👃 Smells like</span> {s.smells}</li>
          <li><span>👅 Tastes like</span> {s.taste}</li>
          <li><span>⏱️ Lasts</span> {s.duration}</li>
        </ul>
      </section>

      <section className="panel">
        <h2>Effects</h2>
        <ul className="effects">
          {EFFECTS.map((e) => (
            <li key={e.key}>
              <span>{e.emoji} {e.label}</span>
              <Stars value={s.ratings[e.key]} />
            </li>
          ))}
        </ul>
      </section>

      <section className="panel ideal">
        <h2>This strain is ideal for…</h2>
        <p>{s.idealFor}</p>
        <div className="card-scroller small">
          {bestFor.map(({ a }) => (
            <ActivityCard key={a.id} a={a} />
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Tell us your experience!</h2>
        <form className="review-form" onSubmit={submit}>
          <StarInput value={stars} onChange={setStars} />
          <input placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
          <textarea placeholder="How was it?" value={text} onChange={(e) => setText(e.target.value)} maxLength={400} rows={3} />
          <button type="submit" disabled={!stars || !text.trim()}>Post review</button>
        </form>
        <ul className="reviews">
          {reviews.map((r, i) => (
            <li key={i}>
              <div>
                <strong>{r.name}</strong> <Stars value={r.stars} size={13} /> <small className="muted">{r.date}</small>
              </div>
              <p>{r.text}</p>
            </li>
          ))}
          {reviews.length === 0 && <li className="muted">No reviews yet. Be the first!</li>}
        </ul>
      </section>
    </>
  )
}
