import { useId, useMemo, useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import { formatDate } from '../utils/format'

const WIDTH = 720
const HEIGHT = 280
const PADDING = { top: 24, right: 18, bottom: 34, left: 18 }

export default function PriceChart({ points, productName, wearLabel }) {
  const { formatPrice } = useSettings()
  const rawId = useId()
  const gradientId = `price-gradient-${rawId.replace(/:/g, '')}`
  const [hoverIndex, setHoverIndex] = useState(null)

  const chart = useMemo(() => {
    const prices = points.map((point) => point.price)
    const rawMin = Math.min(...prices)
    const rawMax = Math.max(...prices)
    const margin = Math.max((rawMax - rawMin) * 0.14, rawMax * 0.01, 1)
    const min = rawMin - margin
    const max = rawMax + margin
    const span = max - min || 1
    const innerWidth = WIDTH - PADDING.left - PADDING.right
    const innerHeight = HEIGHT - PADDING.top - PADDING.bottom

    const xFor = (index) => PADDING.left + (index / (points.length - 1)) * innerWidth
    const yFor = (price) => PADDING.top + (1 - (price - min) / span) * innerHeight

    const line = points
      .map((point, index) => `${index === 0 ? 'M' : 'L'}${xFor(index).toFixed(1)},${yFor(point.price).toFixed(1)}`)
      .join(' ')

    const area = `${line} L${xFor(points.length - 1).toFixed(1)},${HEIGHT - PADDING.bottom} L${xFor(0).toFixed(1)},${HEIGHT - PADDING.bottom} Z`
    const first = points[0].price
    const last = points[points.length - 1].price
    const change = ((last - first) / first) * 100

    return { xFor, yFor, line, area, min: rawMin, max: rawMax, change, first, last }
  }, [points])

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const index = Math.round(ratio * (points.length - 1))
    setHoverIndex(index)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      setHoverIndex((current) => {
        const base = current ?? points.length - 1
        const next = event.key === 'ArrowLeft' ? base - 1 : base + 1
        return Math.max(0, Math.min(points.length - 1, next))
      })
    }
    if (event.key === 'Escape') setHoverIndex(null)
  }

  const hovered = hoverIndex !== null ? points[hoverIndex] : null
  const trendClass = chart.change >= 0 ? 'price-chart__line--up' : 'price-chart__line--down'

  return (
    <section className="price-chart" aria-labelledby="price-chart-title">
      <div className="price-chart__head">
        <div>
          <h2 className="price-chart__title" id="price-chart-title">
            Цена за 30 дней
          </h2>
          <p className="price-chart__subtitle">
            {productName} · {wearLabel}
          </p>
        </div>
        <div className="price-chart__current">
          <strong>{formatPrice(chart.last)}</strong>
          <span className={`price-chart__change price-chart__change--${chart.change >= 0 ? 'up' : 'down'}`}>
            {chart.change >= 0 ? '+' : ''}
            {chart.change.toFixed(1)}%
          </span>
        </div>
      </div>

      <div
        className="price-chart__canvas"
        onMouseMove={handleMove}
        onMouseLeave={() => setHoverIndex(null)}
        onFocus={() => setHoverIndex(points.length - 1)}
        onBlur={() => setHoverIndex(null)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="img"
        aria-label={`График цены ${productName} за 30 дней. Минимум ${formatPrice(chart.min)}, максимум ${formatPrice(chart.max)}, изменение ${chart.change.toFixed(1)} процента.`}
      >
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={`price-chart__svg ${trendClass}`} aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 1, 2, 3].map((line) => {
            const y = PADDING.top + (line / 3) * (HEIGHT - PADDING.top - PADDING.bottom)
            return (
              <line
                key={line}
                className="price-chart__grid-line"
                x1={PADDING.left}
                x2={WIDTH - PADDING.right}
                y1={y}
                y2={y}
              />
            )
          })}

          <path className="price-chart__area" d={chart.area} fill={`url(#${gradientId})`} />
          <path className="price-chart__line" d={chart.line} />

          {points.map((point, index) => (
            <circle
              key={point.date}
              className={`price-chart__point${hoverIndex === index ? ' price-chart__point--active' : ''}`}
              cx={chart.xFor(index)}
              cy={chart.yFor(point.price)}
              r={hoverIndex === index ? 5 : 2.5}
            />
          ))}

          {hovered ? (
            <line
              className="price-chart__crosshair"
              x1={chart.xFor(hoverIndex)}
              x2={chart.xFor(hoverIndex)}
              y1={PADDING.top}
              y2={HEIGHT - PADDING.bottom}
            />
          ) : null}
        </svg>

        {hovered ? (
          <div
            className="price-chart__tooltip"
            style={{
              left: `${(chart.xFor(hoverIndex) / WIDTH) * 100}%`,
              top: `${(chart.yFor(hovered.price) / HEIGHT) * 100}%`,
            }}
          >
            <span className="price-chart__tooltip-date">{formatDate(hovered.date)}</span>
            <strong>{formatPrice(hovered.price)}</strong>
          </div>
        ) : null}
      </div>

      <div className="price-chart__axis" aria-hidden="true">
        <span>{formatDate(points[0].date)}</span>
        <span>{formatDate(points[Math.floor(points.length / 2)].date)}</span>
        <span>{formatDate(points[points.length - 1].date)}</span>
      </div>

      <dl className="price-chart__stats">
        <div>
          <dt>Минимум</dt>
          <dd>{formatPrice(chart.min)}</dd>
        </div>
        <div>
          <dt>Максимум</dt>
          <dd>{formatPrice(chart.max)}</dd>
        </div>
        <div>
          <dt>Изменение</dt>
          <dd className={chart.change >= 0 ? 'price-chart__stat--up' : 'price-chart__stat--down'}>
            {chart.change >= 0 ? '+' : ''}
            {chart.change.toFixed(1)}%
          </dd>
        </div>
      </dl>
    </section>
  )
}
