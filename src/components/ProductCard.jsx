import { Link } from 'react-router-dom'
import Icon from './Icon'
import RarityBadge from './RarityBadge'
import { getCategory, getDefaultWear, getImageSrc, getWearMeta } from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { formatFloat } from '../utils/format'

export default function ProductCard({ product }) {
  const { formatPrice } = useSettings()
  const { addToCart, toggleFavorite, isFavorite, toggleCompare, isInCompare } = useStore()
  const category = getCategory(product.category)
  const priceWear = getDefaultWear(product)
  const favorite = isFavorite(product.id)
  const compared = isInCompare(product.id)

  return (
    <article className={`product-card product-card--${product.rarity}`}>
      <div className="product-card__media">
        <Link
          className="product-card__image-link"
          to={`/product/${product.id}`}
          aria-label={`Открыть страницу ${product.name}`}
        >
          <picture>
            <source
              type="image/webp"
              srcSet={`${getImageSrc(product.image, 480).replace('.jpg', '.webp')} 480w, ${getImageSrc(product.image, 640).replace('.jpg', '.webp')} 640w, ${getImageSrc(product.image, 960).replace('.jpg', '.webp')} 960w`}
              sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 260px"
            />
            <img
              className="product-card__image"
              src={getImageSrc(product.image, 640)}
              srcSet={`${getImageSrc(product.image, 480)} 480w, ${getImageSrc(product.image, 640)} 640w, ${getImageSrc(product.image, 960)} 960w`}
              sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 260px"
              alt={`Скин ${product.name} для CS2 (иллюстрация)`}
              width="640"
              height="480"
              loading="lazy"
            />
          </picture>
        </Link>

        {product.badge ? (
          <span className={`product-card__badge product-card__badge--${product.badgeType}`}>
            {product.badge}
          </span>
        ) : null}

        <button
          className={`product-card__favorite${favorite ? ' product-card__favorite--active' : ''}`}
          type="button"
          aria-label={favorite ? `Убрать ${product.name} из избранного` : `Добавить ${product.name} в избранное`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product.id)}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <RarityBadge rarity={product.rarity} />
          <span className="product-card__category">{category?.label}</span>
        </div>

        <h3 className="product-card__title">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="product-card__float">
          Float {formatFloat(product.floatMin)}–{formatFloat(product.floatMax)}
          <span className="product-card__dot" aria-hidden="true">
            ·
          </span>
          {getWearMeta(priceWear.wear)?.short}
        </p>

        <div className="product-card__price-row">
          <p className="product-card__price">{formatPrice(priceWear.price)}</p>
          {product.oldPrice ? (
            <s className="product-card__old-price">{formatPrice(product.oldPrice)}</s>
          ) : null}
        </div>

        <div className="product-card__actions">
          <button
            className="button button--primary button--small"
            type="button"
            onClick={() => addToCart(product.id, priceWear.wear)}
          >
            <Icon name="cart" size={16} />
            В корзину
          </button>
          <button
            className={`button button--ghost button--small product-card__compare${compared ? ' product-card__compare--active' : ''}`}
            type="button"
            aria-pressed={compared}
            onClick={() => toggleCompare(product.id)}
          >
            <Icon name="compare" size={16} />
            {compared ? 'В сравнении' : 'Сравнить'}
          </button>
        </div>
      </div>
    </article>
  )
}
