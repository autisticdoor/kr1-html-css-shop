import { useState } from 'react'
import Icon from './Icon'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'

export default function OrderSummary({ editablePromo = false, title = 'Итого', children }) {
  const { formatPrice } = useSettings()
  const {
    cartItems,
    subtotal,
    discount,
    total,
    promoCode,
    promoInfo,
    promoValid,
    applyPromo,
    removePromo,
  } = useStore()
  const [code, setCode] = useState('')
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (applyPromo(code)) setCode('')
  }

  return (
    <aside className="summary" aria-labelledby="summary-title">
      <h2 className="summary__title" id="summary-title">
        {title}
      </h2>

      <dl className="summary__rows">
        <div className="summary__row">
          <dt>Товары ({count})</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>

        {promoCode ? (
          <div className="summary__row summary__row--discount">
            <dt>
              <span className="summary__promo-code">
                <Icon name="spark" size={14} />
                {promoCode}
              </span>
              <button
                className="summary__promo-remove"
                type="button"
                onClick={removePromo}
                aria-label="Убрать промокод"
              >
                убрать
              </button>
            </dt>
            <dd>{promoValid ? `−${formatPrice(discount)}` : 'условия не выполнены'}</dd>
          </div>
        ) : null}

        <div className="summary__row summary__row--total">
          <dt>Итого</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {editablePromo ? (
        <div className="promo">
          {promoCode ? (
            <p className="promo__applied">
              {promoInfo?.description ?? 'Промокод применён'}
              {promoValid ? '' : ' · сумма заказа пока не дотягивает до условия'}
            </p>
          ) : (
            <form className="promo__form" onSubmit={handleSubmit}>
              <label className="promo__label" htmlFor="promo-code">
                Промокод
              </label>
              <div className="promo__row">
                <input
                  className="promo__input"
                  id="promo-code"
                  type="text"
                  value={code}
                  placeholder="SKIN10"
                  autoComplete="off"
                  onChange={(event) => setCode(event.target.value)}
                />
                <button className="button button--secondary" type="submit" disabled={!code.trim()}>
                  Применить
                </button>
              </div>
            </form>
          )}
          <p className="promo__hint">Промокоды: SKIN10, STEAM15, FIRST500</p>
        </div>
      ) : null}

      <p className="summary__note">
        Цены указаны с учётом всех комиссий и пересчитываются по фиксированному курсу.
        Передача скина выполняется после подтверждения оплаты.
      </p>

      {children ? <div className="summary__actions">{children}</div> : null}
    </aside>
  )
}
