import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import RarityBadge from '../components/RarityBadge'
import { getImageSrc } from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { ORDER_STATUSES, ORDER_STATUS_SEQUENCE, useStore } from '../context/StoreContext'
import { formatDateTime } from '../utils/format'

export default function OrdersPage() {
  const { formatPrice } = useSettings()
  const { orders, advanceOrder, repeatOrder } = useStore()

  if (orders.length === 0) {
    return (
      <div className="page">
        <header className="page-head">
          <p className="page-head__eyebrow">Личный кабинет</p>
          <h1 className="page-head__title">История заказов</h1>
        </header>
        <EmptyState
          icon="package"
          title="Заказов пока нет"
          text="Оформите первый заказ — он появится здесь со статусом «Ожидает оплаты»."
          actionLabel="Перейти в каталог"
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
        <span className="breadcrumbs__current" aria-current="page">
          Заказы
        </span>
      </nav>

      <header className="page-head">
        <p className="page-head__eyebrow">Личный кабинет</p>
        <h1 className="page-head__title">История заказов</h1>
        <p className="page-head__text">
          Все заказы сохраняются в браузере. Статусы можно переключать вручную, чтобы пройти
          весь путь: оплата → передача в Steam.
        </p>
      </header>

      <div className="orders">
        {orders.map((order) => {
          const status = ORDER_STATUSES[order.status] ?? ORDER_STATUSES.pending
          const currentIndex = ORDER_STATUS_SEQUENCE.indexOf(order.status)

          return (
            <article className="order-card" key={order.id}>
              <header className="order-card__head">
                <div>
                  <p className="order-card__number">Заказ {order.number}</p>
                  <p className="order-card__date">{formatDateTime(order.createdAt)}</p>
                </div>
                <span className={`status-badge status-badge--${status.id}`}>{status.label}</span>
              </header>

              <ol className="order-progress" aria-label="Этапы заказа">
                {ORDER_STATUS_SEQUENCE.map((statusId, index) => {
                  const step = ORDER_STATUSES[statusId]
                  const done = index <= currentIndex
                  return (
                    <li
                      className={`order-progress__step${done ? ' order-progress__step--done' : ''}${index === currentIndex ? ' order-progress__step--active' : ''}`}
                      key={statusId}
                    >
                      <span className="order-progress__dot" aria-hidden="true">
                        {done ? <Icon name="check" size={12} /> : index + 1}
                      </span>
                      <span className="order-progress__label">{step.label}</span>
                    </li>
                  )
                })}
              </ol>

              <ul className="order-card__items">
                {order.items.map((item) => (
                  <li className="order-card__item" key={`${item.productId}-${item.wearId}`}>
                    <img
                      className="order-card__image"
                      src={getImageSrc(item.image, 480)}
                      alt={`Скин ${item.name}`}
                      width="480"
                      height="360"
                      loading="lazy"
                    />
                    <div className="order-card__item-info">
                      <Link className="order-card__item-name" to={`/product/${item.productId}`}>
                        {item.name}
                      </Link>
                      <span className="order-card__item-meta">
                        {item.wearLabel} · float {item.floatMin.toFixed(2)}–{item.floatMax.toFixed(2)}
                      </span>
                      <RarityBadge rarity={item.rarity} />
                    </div>
                    <div className="order-card__item-price">
                      <span>{item.qty} шт.</span>
                      <strong>{formatPrice(item.price * item.qty)}</strong>
                    </div>
                  </li>
                ))}
              </ul>

              <footer className="order-card__foot">
                <div className="order-card__total">
                  <span>Итого</span>
                  <strong>{formatPrice(order.total)}</strong>
                  {order.discount > 0 ? (
                    <small>
                      скидка {formatPrice(order.discount)}
                      {order.promo ? ` · ${order.promo}` : ''}
                    </small>
                  ) : null}
                </div>
                <div className="order-card__actions">
                  {status.action ? (
                    <button
                      className="button button--primary"
                      type="button"
                      onClick={() => advanceOrder(order.id)}
                    >
                      {status.action}
                    </button>
                  ) : null}
                  <button
                    className="button button--secondary"
                    type="button"
                    onClick={() => repeatOrder(order)}
                  >
                    Повторить заказ
                  </button>
                </div>
              </footer>

              <details className="order-card__details">
                <summary className="order-card__summary">Данные заказа</summary>
                <dl className="order-card__details-list">
                  <div>
                    <dt>Получатель</dt>
                    <dd>{order.customer?.name}</dd>
                  </div>
                  <div>
                    <dt>E-mail</dt>
                    <dd>{order.customer?.email}</dd>
                  </div>
                  <div>
                    <dt>Телефон</dt>
                    <dd>{order.customer?.phone}</dd>
                  </div>
                  <div>
                    <dt>Steam</dt>
                    <dd className="order-card__steam-link">{order.customer?.steam}</dd>
                  </div>
                  {order.customer?.comment ? (
                    <div>
                      <dt>Комментарий</dt>
                      <dd>{order.customer.comment}</dd>
                    </div>
                  ) : null}
                </dl>
              </details>
            </article>
          )
        })}
      </div>

      <p className="orders__note">
        <Icon name="info" size={16} />
        Статусы переключаются кнопками в карточке заказа — это демонстрация, а не реальная
        оплата.
      </p>
    </div>
  )
}
