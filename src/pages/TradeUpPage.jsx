import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import RarityBadge from '../components/RarityBadge'
import {
  PRODUCTS,
  getImageSrc,
  getNextRarity,
  getRarity,
  getWearMeta,
  getWearOption,
} from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { buildTradeUp, getWearMidFloat, TRADE_UP_RARITIES } from '../utils/tradeUp'
import { formatFloat } from '../utils/format'

export default function TradeUpPage() {
  const { formatPrice } = useSettings()
  const [rarityId, setRarityId] = useState('classified')
  const [selection, setSelection] = useState({})
  const products = useMemo(
    () => PRODUCTS.filter((product) => product.rarity === rarityId),
    [rarityId],
  )

  const nextRarity = getNextRarity(rarityId)

  const entries = useMemo(
    () =>
      products
        .map((product) => {
          const selected = selection[product.id]
          if (!selected || selected.count === 0) return null
          return { productId: product.id, wearId: selected.wearId, count: selected.count }
        })
        .filter(Boolean),
    [products, selection],
  )

  const summary = useMemo(() => {
    const details = entries
      .map((entry) => {
        const product = PRODUCTS.find((item) => item.id === entry.productId)
        const wear = getWearOption(product, entry.wearId)
        return product && wear ? { product, wear, count: entry.count } : null
      })
      .filter(Boolean)

    const totalCount = details.reduce((sum, item) => sum + item.count, 0)
    const totalCost = details.reduce((sum, item) => sum + item.wear.price * item.count, 0)
    const averageFloat =
      totalCount > 0
        ? details.reduce((sum, item) => sum + getWearMidFloat(item.wear) * item.count, 0) /
          totalCount
        : 0

    return { totalCount, totalCost, averageFloat }
  }, [entries])

  const tradeUp = summary.totalCount === 10 ? buildTradeUp(entries) : null

  const changeRarity = (id) => {
    setRarityId(id)
    setSelection({})
  }

  const getSelection = (product) => {
    const selected = selection[product.id]
    const wearId = selected?.wearId ?? product.defaultWear
    const wear = getWearOption(product, wearId) ?? product.wears[0]
    return { wearId, wear, count: selected?.count ?? 0 }
  }

  const changeCount = (product, delta) => {
    setSelection((current) => {
      const currentTotal = Object.values(current).reduce((sum, item) => sum + item.count, 0)
      const previous = current[product.id] ?? { wearId: product.defaultWear, count: 0 }
      if (delta > 0 && currentTotal >= 10) return current
      const count = Math.max(0, Math.min(10, previous.count + delta))
      if (count === 0) {
        const next = { ...current }
        delete next[product.id]
        return next
      }
      return { ...current, [product.id]: { ...previous, count } }
    })
  }

  const changeWear = (product, wearId) => {
    setSelection((current) => {
      const previous = current[product.id] ?? { count: 0 }
      return { ...current, [product.id]: { ...previous, wearId } }
    })
  }

  const fillRandom = () => {
    const next = {}
    for (let index = 0; index < 10; index += 1) {
      const product = products[Math.floor(Math.random() * products.length)]
      const previous = next[product.id] ?? { wearId: product.defaultWear, count: 0 }
      next[product.id] = { ...previous, count: previous.count + 1 }
    }
    setSelection(next)
  }

  const reset = () => setSelection({})

  return (
    <div className="page tradeup-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Трейд-ап
        </span>
      </nav>

      <header className="page-head">
        <p className="page-head__eyebrow">Калькулятор</p>
        <h1 className="page-head__title">Трейд-ап 10 к 1</h1>
        <p className="page-head__text">
          Соберите 10 скинов одного качества и посмотрите, какие скины следующего качества
          могут получиться, с каким шансом и float.
        </p>
      </header>

      <div className="tradeup-tabs" role="tablist" aria-label="Качество набора">
        {TRADE_UP_RARITIES.map((id) => {
          const next = getNextRarity(id)
          return (
            <button
              key={id}
              className={`tradeup-tab${rarityId === id ? ' tradeup-tab--active' : ''}`}
              type="button"
              role="tab"
              aria-selected={rarityId === id}
              onClick={() => changeRarity(id)}
            >
              <RarityBadge rarity={id} />
              <span className="tradeup-tab__next">
                → {next ? next.label : 'нет следующего качества'}
              </span>
            </button>
          )
        })}
      </div>

      <div className="tradeup-layout">
        <div className="tradeup-main">
          <div className="tradeup-main__head">
            <h2 className="tradeup-main__title">
              Выберите 10 скинов качества «{getRarity(rarityId)?.label}»
            </h2>
            <span className="tradeup-main__hint">Один скин можно добавлять несколько раз</span>
          </div>

          <div className="tradeup-grid">
            {products.map((product) => {
              const { wearId, wear, count } = getSelection(product)
              const plusDisabled = summary.totalCount >= 10
              return (
                <article
                  className={`tradeup-item${count > 0 ? ' tradeup-item--selected' : ''}`}
                  key={product.id}
                >
                  <div className="tradeup-item__media">
                    <img
                      className="tradeup-item__image"
                      src={getImageSrc(product.image, 480)}
                      alt={`Скин ${product.name}`}
                      width="480"
                      height="360"
                      loading="lazy"
                    />
                    {count > 0 ? <span className="tradeup-item__count">×{count}</span> : null}
                  </div>

                  <div className="tradeup-item__body">
                    <RarityBadge rarity={product.rarity} />
                    <h3 className="tradeup-item__title">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>

                    <label className="tradeup-item__wear">
                      <span>Износ</span>
                      <select
                        value={wearId}
                        onChange={(event) => changeWear(product, event.target.value)}
                      >
                        {product.wears.map((option) => (
                          <option key={option.wear} value={option.wear}>
                            {getWearMeta(option.wear)?.short} · {formatPrice(option.price)}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="tradeup-item__foot">
                      <span className="tradeup-item__price">{formatPrice(wear.price)}</span>
                      <div className="qty-control">
                        <button
                          className="qty-control__button"
                          type="button"
                          aria-label={`Убрать ${product.name}`}
                          disabled={count === 0}
                          onClick={() => changeCount(product, -1)}
                        >
                          <Icon name="minus" size={14} />
                        </button>
                        <span className="qty-control__value">{count}</span>
                        <button
                          className="qty-control__button"
                          type="button"
                          aria-label={`Добавить ${product.name}`}
                          disabled={plusDisabled}
                          onClick={() => changeCount(product, 1)}
                        >
                          <Icon name="plus" size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <aside className="tradeup-summary" aria-label="Итоги трейд-апа">
          <div className="tradeup-progress">
            <div className="tradeup-progress__head">
              <span>Выбрано скинов</span>
              <strong>{summary.totalCount} / 10</strong>
            </div>
            <div
              className="tradeup-progress__bar"
              role="progressbar"
              aria-valuenow={summary.totalCount}
              aria-valuemin={0}
              aria-valuemax={10}
            >
              <span style={{ width: `${summary.totalCount * 10}%` }} />
            </div>
            <p className="tradeup-progress__hint">
              {summary.totalCount === 10
                ? 'Набор готов — результат рассчитан.'
                : `Добавьте ещё ${10 - summary.totalCount} скин(ов) того же качества.`}
            </p>
          </div>

          <dl className="tradeup-stats">
            <div>
              <dt>Стоимость набора</dt>
              <dd>{formatPrice(summary.totalCost)}</dd>
            </div>
            <div>
              <dt>Средний float</dt>
              <dd>{summary.totalCount > 0 ? formatFloat(summary.averageFloat) : '—'}</dd>
            </div>
            <div>
              <dt>Следующее качество</dt>
              <dd>{nextRarity ? <RarityBadge rarity={nextRarity.id} /> : '—'}</dd>
            </div>
          </dl>

          <div className="tradeup-summary__actions">
            <button className="button button--secondary button--small" type="button" onClick={fillRandom}>
              <Icon name="spark" size={15} />
              Заполнить случайно
            </button>
            <button
              className="button button--ghost button--small"
              type="button"
              onClick={reset}
              disabled={summary.totalCount === 0}
            >
              Сбросить
            </button>
          </div>

          {tradeUp ? (
            <div className="tradeup-results">
              <h2 className="tradeup-results__title">Возможные исходы</h2>
              <ul className="tradeup-results__list">
                {tradeUp.outcomes.map((outcome) => (
                  <li className="tradeup-outcome" key={outcome.product.id}>
                    <img
                      className="tradeup-outcome__image"
                      src={getImageSrc(outcome.product.image, 480)}
                      alt={`Скин ${outcome.product.name}`}
                      width="480"
                      height="360"
                      loading="lazy"
                    />
                    <div className="tradeup-outcome__info">
                      <Link
                        className="tradeup-outcome__name"
                        to={`/product/${outcome.product.id}`}
                      >
                        {outcome.product.name}
                      </Link>
                      <span className="tradeup-outcome__meta">
                        float {formatFloat(outcome.float)} ·{' '}
                        {getWearMeta(outcome.outcomeWear.wear)?.short} от{' '}
                        {formatPrice(outcome.outcomeWear.price)}
                      </span>
                      <span className="tradeup-outcome__bar">
                        <span style={{ width: `${outcome.chance}%` }} />
                      </span>
                    </div>
                    <div className="tradeup-outcome__numbers">
                      <strong>{outcome.chance.toFixed(1)}%</strong>
                      <span
                        className={
                          outcome.potentialProfit >= 0
                            ? 'tradeup-outcome__profit tradeup-outcome__profit--up'
                            : 'tradeup-outcome__profit tradeup-outcome__profit--down'
                        }
                      >
                        {outcome.potentialProfit >= 0 ? '+' : '−'}
                        {formatPrice(Math.abs(outcome.potentialProfit))}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="tradeup-results__note">
                Упрощённая модель: шансы делятся поровну между скинами следующего качества.
                Float исхода рассчитывается от среднего float набора.
              </p>
            </div>
          ) : (
            <p className="tradeup-summary__empty">
              Результат появится, когда в наборе будет ровно 10 скинов одного качества.
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}
