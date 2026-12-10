const BASE = import.meta.env.BASE_URL

export function Penguin({ anim = 'bounce', size = 120 }: { anim?: string; size?: number }) {
  return (
    <img
      className={`penguin anim-${anim}`}
      src={`${BASE}art/pinguim.svg`}
      alt="Pingu, the shop penguin"
      width={size}
      height={size * (808 / 680)}
    />
  )
}
