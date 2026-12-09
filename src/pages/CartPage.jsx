import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import OrderSummary from '../components/OrderSummary'
import RarityBadge from '../components/RarityBadge'
import { getImageSrc, getWearMeta } from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { formatFloat, pluralize } from '../utils/format'

export default function CartPage() {
  const { formatPrice } = useSettings()
  const { cartItems, cartCount, updateQty, removeFromCart, clearCart } = useStore()

  const handleClear = () => {
    if (window.confirm('Очистить корзину? Все товары и промокод будут удалены.')) {
      clearCart()
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <header className="page-head">
          <p className="page-head__eyebrow">Корзина</p>
          <h1 className="page-head__title">Пока пусто</h1>
        </header>
        <EmptyState
          icon="cart"
          title="В корзине нет скинов"
          text="Откройте каталог, выберите скин и износ — он появится здесь."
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
          Корзина
        </span>
      </nav>

      <header className="page-head page-head--row">
        <div>
          <p className="page-head__eyebrow">Корзина</p>
          <h1 className="page-head__title">
            {cartCount} {pluralize(cartCount, 'товар', 'товара', 'товаров')}
          </h1>
          <p className="page-head__text">
            Проверьте износ и количество, примените промокод и переходите к оформлению.
          </p>
        </div>
        <button className="button button--ghost" type="button" onClick={handleClear}>
          <Icon name="trash" size={16} />
          Очистить корзину
        </button>
      </header>

      <div className="cart-layout">
        <section className="cart-list" aria-label="Товары в корзине">
          {cartItems.map((item) => {
            const wearMeta = getWearMeta(item.wearId)
            return (
              <article className="cart-item" key={item.key}>
                <Link className="cart-item__image-link" to={`/product/${item.product.id}`}>
                  <img
                    className="cart-item__image"
                    src={getImageSrc(item.product.image, 480)}
                    alt={`Скин ${item.product.name}`}
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </Link>

                <div className="cart-item__body">
                  <div className="cart-item__head">
                    <div>
                      <RarityBadge rarity={item.product.rarity} />
                      <h2 className="cart-item__title">
                        <Link to={`/product/${item.product.id}`}>{item.product.name}</Link>
                      </h2>
                      <p className="cart-item__meta">
                        {wearMeta?.label} · {wearMeta?.short} · float{' '}
                        {formatFloat(item.wear.floatMin)}–{formatFloat(item.wear.floatMax)}
                      </p>
                    </div>
                    <button
                      className="icon-button icon-button--danger"
                      type="button"
                      aria-label={`Удалить ${item.product.name} из корзины`}
                      onClick={() => removeFromCart(item.key)}
                    >
                      <Icon name="trash" size={18} />
                    </button>
                  </div>

                  <div className="cart-item__foot">
                    <div className="qty-control" aria-label="Количество">
                      <button
                        className="qty-control__button"
                        type="button"
                        aria-label="Уменьшить количество"
                        onClick={() => updateQty(item.key, item.qty - 1)}
                      >
                        <Icon name="minus" size={14} />
                      </button>
                      <span className="qty-control__value">{item.qty}</span>
                      <button
                        className="qty-control__button"
                        type="button"
                        aria-label="Увеличить количество"
                        onClick={() => updateQty(item.key, item.qty + 1)}
                      >
                        <Icon name="plus" size={14} />
                      </button>
                    </div>

                    <div className="cart-item__prices">
                      <span className="cart-item__unit">{formatPrice(item.wear.price)} за шт.</span>
                      <strong className="cart-item__total">{formatPrice(item.lineTotal)}</strong>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}

          <Link className="cart-list__continue" to="/catalog">
            <Icon name="arrowLeft" size={16} />
            Продолжить покупки
          </Link>
        </section>

        <OrderSummary editablePromo title="Ваш заказ">
          <Link className="button button--primary button--block" to="/checkout">
            Перейти к оформлению
            <Icon name="arrowRight" size={18} />
          </Link>
        </OrderSummary>
      </div>
    </div>
  )
}
