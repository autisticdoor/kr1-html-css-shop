import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import OrderSummary from '../components/OrderSummary'
import { getWearMeta } from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { ORDER_STATUSES, useStore } from '../context/StoreContext'
import { pluralize } from '../utils/format'

const PAYMENT_OPTIONS = [
  { id: 'card', label: 'Банковская карта' },
  { id: 'sbp', label: 'СБП' },
  { id: 'wallet', label: 'Кошелёк' },
]

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  steam: '',
  comment: '',
  payment: 'card',
  agreement: false,
}

const FIELD_ORDER = ['name', 'email', 'phone', 'steam', 'agreement']

const formatPhone = (value) => {
  let digits = value.replace(/\D/g, '')
  if (digits.startsWith('7') || digits.startsWith('8')) digits = digits.slice(1)
  digits = digits.slice(0, 10)
  if (!digits) return ''

  let result = `+7 (${digits.slice(0, 3)}`
  if (digits.length >= 3) result += ')'
  if (digits.length > 3) result += ` ${digits.slice(3, 6)}`
  if (digits.length > 6) result += `-${digits.slice(6, 8)}`
  if (digits.length > 8) result += `-${digits.slice(8, 10)}`
  return result
}

const validateSteamLink = (value) => {
  const trimmed = value.trim()
  if (!trimmed) return 'Укажите ссылку для обмена в Steam'
  let url
  try {
    url = new URL(trimmed)
  } catch {
    return 'Введите полную ссылку, начиная с https://'
  }
  if (url.protocol !== 'https:') return 'Ссылка должна начинаться с https://'
  if (!['steamcommunity.com', 'www.steamcommunity.com'].includes(url.hostname)) {
    return 'Ссылка должна вести на steamcommunity.com'
  }
  if (!url.pathname.startsWith('/tradeoffer/new/')) {
    return 'Нужна ссылка вида steamcommunity.com/tradeoffer/new/?partner=…&token=…'
  }
  const partner = url.searchParams.get('partner')
  const token = url.searchParams.get('token')
  if (!partner || !/^\d+$/.test(partner)) return 'В ссылке нет корректного partner'
  if (!token || token.length < 6) return 'В ссылке нет корректного token'
  return ''
}

const validateField = (name, data) => {
  switch (name) {
    case 'name':
      return data.name.trim().length >= 2 ? '' : 'Введите имя — хотя бы 2 символа'
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())
        ? ''
        : 'Введите корректный e-mail, например example@mail.ru'
    case 'phone': {
      const digits = data.phone.replace(/\D/g, '')
      return digits.length === 11 && digits.startsWith('7')
        ? ''
        : 'Введите телефон в формате +7 (900) 000-00-00'
    }
    case 'steam':
      return validateSteamLink(data.steam)
    case 'agreement':
      return data.agreement ? '' : 'Нужно согласие на обработку персональных данных'
    default:
      return ''
  }
}

function TextField({ id, name, label, type = 'text', value, error, hint, ...props }) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')

  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        className="field__input"
        id={id}
        name={name}
        type={type}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        {...props}
      />
      {hint ? (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default function CheckoutPage() {
  const { formatPrice } = useSettings()
  const { cartItems, cartCount, promoCode, total, addOrder, clearCart } = useStore()
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [successOrder, setSuccessOrder] = useState(null)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    let nextValue = type === 'checkbox' ? checked : value
    if (name === 'phone') nextValue = formatPhone(value)

    const next = { ...values, [name]: nextValue }
    setValues(next)
    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, next) }))
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, values) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    FIELD_ORDER.forEach((name) => {
      nextErrors[name] = validateField(name, values)
    })
    setErrors(nextErrors)
    setTouched(Object.fromEntries(FIELD_ORDER.map((name) => [name, true])))

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name])
    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid}`)?.focus()
      return
    }

    const order = addOrder({
      customer: {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone,
        steam: values.steam.trim(),
        comment: values.comment.trim(),
        payment: values.payment,
      },
      promo: promoCode,
    })
    clearCart()
    setSuccessOrder(order)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (successOrder) {
    const status = ORDER_STATUSES[successOrder.status]
    return (
      <div className="page checkout-success">
        <div className="success-card">
          <span className="success-card__icon">
            <Icon name="check" size={34} />
          </span>
          <p className="success-card__eyebrow">Заказ оформлен</p>
          <h1 className="success-card__title">Спасибо, {successOrder.customer.name}!</h1>
          <p className="success-card__text">
            Заказ <strong>{successOrder.number}</strong> создан. Мы проверим ссылку обмена и
            передадим скин после оплаты.
          </p>

          <dl className="success-card__details">
            <div>
              <dt>Сумма заказа</dt>
              <dd>{formatPrice(successOrder.total)}</dd>
            </div>
            <div>
              <dt>Статус</dt>
              <dd>
                <span className={`status-badge status-badge--${status.id}`}>{status.label}</span>
              </dd>
            </div>
            <div>
              <dt>Ссылка Steam</dt>
              <dd className="success-card__link">{successOrder.customer.steam}</dd>
            </div>
          </dl>

          <p className="success-card__note">
            Статус заказа можно менять в истории — это демонстрация полного цикла покупки.
          </p>

          <div className="success-card__actions">
            <Link className="button button--primary" to="/orders">
              Мои заказы
            </Link>
            <Link className="button button--secondary" to="/catalog">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <header className="page-head">
          <p className="page-head__eyebrow">Оформление</p>
          <h1 className="page-head__title">Корзина пуста</h1>
        </header>
        <EmptyState
          icon="cart"
          title="Нечего оформлять"
          text="Сначала добавьте скин в корзину — затем вернитесь на эту страницу."
          actionLabel="В каталог"
          actionTo="/catalog"
        />
      </div>
    )
  }

  return (
    <div className="page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <Link className="breadcrumbs__link" to="/cart">
          Корзина
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Оформление
        </span>
      </nav>

      <header className="page-head">
        <p className="page-head__eyebrow">Оформление</p>
        <h1 className="page-head__title">Оформить заказ</h1>
        <p className="page-head__text">
          Заполните контакты и укажите ссылку для обмена в Steam. Все поля проверяются до
          отправки.
        </p>
      </header>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <section className="form-section" aria-labelledby="checkout-contacts">
            <div className="form-section__head">
              <span className="form-section__number">01</span>
              <h2 className="form-section__title" id="checkout-contacts">
                Контакты
              </h2>
            </div>
            <div className="form-grid">
              <TextField
                id="checkout-name"
                name="name"
                label="Имя"
                value={values.name}
                error={errors.name}
                autoComplete="name"
                placeholder="Руслан"
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <TextField
                id="checkout-email"
                name="email"
                label="E-mail"
                type="email"
                value={values.email}
                error={errors.email}
                autoComplete="email"
                placeholder="example@mail.ru"
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <TextField
                id="checkout-phone"
                name="phone"
                label="Телефон"
                type="tel"
                value={values.phone}
                error={errors.phone}
                hint="Формат: +7 (900) 000-00-00"
                autoComplete="tel"
                placeholder="+7 (900) 000-00-00"
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
          </section>

          <section className="form-section" aria-labelledby="checkout-steam-title">
            <div className="form-section__head">
              <span className="form-section__number">02</span>
              <h2 className="form-section__title" id="checkout-steam-title">
                Получение в Steam
              </h2>
            </div>
            <TextField
              id="checkout-steam"
              name="steam"
              label="Ссылка для обмена"
              type="url"
              value={values.steam}
              error={errors.steam}
              hint="Откройте Steam → «Обмен» → «Создать ссылку». Пример: https://steamcommunity.com/tradeoffer/new/?partner=123456789&token=AbCdEfGh"
              placeholder="https://steamcommunity.com/tradeoffer/new/?partner=…&token=…"
              autoComplete="off"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <div className="field">
              <label className="field__label" htmlFor="checkout-comment">
                Комментарий <span className="field__optional">необязательно</span>
              </label>
              <textarea
                className="field__input field__input--textarea"
                id="checkout-comment"
                name="comment"
                rows="3"
                value={values.comment}
                placeholder="Например, удобное время для передачи"
                onChange={handleChange}
              />
            </div>
          </section>

          <section className="form-section" aria-labelledby="checkout-payment">
            <div className="form-section__head">
              <span className="form-section__number">03</span>
              <h2 className="form-section__title" id="checkout-payment">
                Оплата
              </h2>
            </div>
            <fieldset className="payment-options">
              <legend className="visually-hidden">Способ оплаты</legend>
              {PAYMENT_OPTIONS.map((option) => (
                <label
                  className={`payment-option${values.payment === option.id ? ' payment-option--active' : ''}`}
                  key={option.id}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.id}
                    checked={values.payment === option.id}
                    onChange={handleChange}
                  />
                  <span className="payment-option__mark" aria-hidden="true" />
                  <span className="payment-option__label">{option.label}</span>
                </label>
              ))}
            </fieldset>
          </section>

          <label className={`checkbox${errors.agreement ? ' checkbox--invalid' : ''}`}>
            <input
              id="checkout-agreement"
              name="agreement"
              type="checkbox"
              checked={values.agreement}
              aria-invalid={Boolean(errors.agreement)}
              aria-describedby={errors.agreement ? 'checkout-agreement-error' : undefined}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <span className="checkbox__box" aria-hidden="true">
              <Icon name="check" size={13} />
            </span>
            <span className="checkbox__label">
              Я согласен на обработку персональных данных и принимаю условия магазина
            </span>
          </label>
          {errors.agreement ? (
            <p className="field__error" id="checkout-agreement-error" role="alert">
              {errors.agreement}
            </p>
          ) : null}

          <div className="checkout-form__submit">
            <button className="button button--primary button--block" type="submit">
              Оформить заказ на {formatPrice(total)}
            </button>
            <p className="checkout-form__note">
              Скидка по промокоду и итоговая сумма пересчитываются автоматически.
            </p>
          </div>
        </form>

        <div className="checkout-aside">
          <div className="checkout-items" aria-label="Состав заказа">
            <h2 className="checkout-items__title">В заказе</h2>
            <ul className="checkout-items__list">
              {cartItems.map((item) => (
                <li className="checkout-items__item" key={item.key}>
                  <span>
                    {item.product.name}
                    <span className="checkout-items__meta">
                      {getWearMeta(item.wearId)?.short} × {item.qty}
                    </span>
                  </span>
                  <strong>{formatPrice(item.lineTotal)}</strong>
                </li>
              ))}
            </ul>
            <p className="checkout-items__count">
              Всего {cartCount} {pluralize(cartCount, 'товар', 'товара', 'товаров')}
            </p>
          </div>

          <OrderSummary title="К оплате" />
        </div>
      </div>
    </div>
  )
}
