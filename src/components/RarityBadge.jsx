import { getRarity } from '../data/products'

export default function RarityBadge({ rarity, withEnglish = false }) {
  const meta = getRarity(rarity)
  if (!meta) return null
  return (
    <span className={`rarity rarity--${meta.id}`}>
      <span className="rarity__dot" aria-hidden="true" />
      {meta.label}
      {withEnglish ? <span className="rarity__english"> · {meta.english}</span> : null}
    </span>
  )
}
