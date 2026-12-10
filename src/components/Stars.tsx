export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="stars" aria-label={`${value} of 5`} style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= value ? 'on' : 'off'}>
          ★
        </span>
      ))}
    </span>
  )
}

export function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <span className="stars input" role="radiogroup" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          type="button"
          key={i}
          role="radio"
          aria-checked={i === value}
          aria-label={`${i} star${i > 1 ? 's' : ''}`}
          className={i <= value ? 'on' : 'off'}
          onClick={() => onChange(i)}
        >
          ★
        </button>
      ))}
    </span>
  )
}
