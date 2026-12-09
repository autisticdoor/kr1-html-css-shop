import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import PriceChart from '../components/PriceChart'
import ProductCard from '../components/ProductCard'
import RarityBadge from '../components/RarityBadge'
import {
  PRODUCTS,
  getCategory,
  getDefaultWear,
  getImageSrc,
  getProductById,
  getWearMeta,
} from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { formatFloat } from '../utils/format'
import { getPriceHistory } from '../utils/priceHistory'

export default function ProductPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { formatPrice } = useSettings()
  const { addToCart, toggleFavorite, isFavorite, toggleCompare, isInCompare } = useStore()
  const product = getProductById(productId)
  const [wearSelection, setWearSelection] = useState(() => ({
    productId: product?.id,
    wearId: product ? getDefaultWear(product).wear : '',
  }))
  const selectedWearId =
    product && wearSelection.productId === product.id
      ? wearSelection.wearId
      : product
        ? getDefaultWear(product).wear
        : ''

  const selectedWear = useMemo(() => {
    if (!product) return null
    return product.wears.find((option) => option.wear === selectedWearId) ?? getDefaultWear(product)
  }, [product, selectedWearId])

  const relatedProducts = useMemo(() => {
    if (!product) return []
    const sameCategory = PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category,
    )
    const others = PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category,
    )
    return [...sameCategory, ...others].slice(0, 3)
  }, [product])

  const history = useMemo(() => {
    if (!product || !selectedWear) return []
    return getPriceHistory(product.id, selectedWear.wear, selectedWear.price)
  }, [product, selectedWear])

  if (!product || !selectedWear) {
    return (
      <div className="page">
        <EmptyState
          icon="search"
          title="Скин не найден"
          text="Возможно, ссылка устарела. Откройте каталог и выберите скин заново."
          actionLabel="В каталог"
          actionTo="/catalog"
        />
      </div>
    )
  }

  const category = getCategory(product.category)
  const wearMeta = getWearMeta(selectedWear.wear)
  const favorite = isFavorite(product.id)
  const compared = isInCompare(product.id)

  const handleBuyNow = () => {
    addToCart(product.id, selectedWear.wear)
    navigate('/checkout')
  }

  return (
    <div className="page product-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <Link className="breadcrumbs__link" to="/catalog">
          Каталог
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          {product.name}
        </span>
      </nav>

      <div className="product-layout">
        <div className="product__gallery">
          <div className="product__image-wrap">
            <picture>
              <source
                type="image/webp"
                srcSet={`${getImageSrc(product.image, 640).replace('.jpg', '.webp')} 640w, ${getImageSrc(product.image, 960).replace('.jpg', '.webp')} 960w`}
                sizes="(max-width: 900px) 92vw, 560px"
              />
              <img
                className="product__image"
                src={getImageSrc(product.image, 960)}
                srcSet={`${getImageSrc(product.image, 640)} 640w, ${getImageSrc(product.image, 960)} 960w`}
                sizes="(max-width: 900px) 92vw, 560px"
                alt={`Скин ${product.name} для CS2 (иллюстрация)`}
                width="960"
                height="720"
              />
            </picture>
            {product.badge ? (
              <span className={`product-card__badge product-card__badge--${product.badgeType}`}>
                {product.badge}
              </span>
            ) : null}
          </div>

          <div className="product__gallery-actions">
            <button
              className={`button button--secondary${favorite ? ' button--active' : ''}`}
              type="button"
              aria-pressed={favorite}
              onClick={() => toggleFavorite(product.id)}
            >
              <Icon name="heart" size={18} />
              {favorite ? 'В избранном' : 'В избранное'}
            </button>
            <button
              className={`button button--secondary${compared ? ' button--active' : ''}`}
              type="button"
              aria-pressed={compared}
              onClick={() => toggleCompare(product.id)}
            >
              <Icon name="compare" size={18} />
              {compared ? 'В сравнении' : 'Сравнить'}
            </button>
          </div>
        </div>

        <div className="product__info">
          <div className="product__meta">
            <RarityBadge rarity={product.rarity} withEnglish />
            <span className="product__category">{category?.label}</span>
          </div>

          <h1 className="product__title">{product.name}</h1>
          <p className="product__description">{product.description}</p>

          <div className="product__price-row">
            <span className="product__price">{formatPrice(selectedWear.price)}</span>
            <span className="product__price-note">за выбранный износ</span>
          </div>

          <div className="product__float" aria-live="polite">
            <span className="product__float-label">Диапазон float</span>
            <strong>
              {formatFloat(selectedWear.floatMin)} – {formatFloat(selectedWear.floatMax)}
            </strong>
            <span className="product__float-wear">
              {wearMeta?.label} · {wearMeta?.short}
            </span>
          </div>

          <fieldset className="wear-selector">
            <legend className="wear-selector__legend">Выберите износ</legend>
            <div className="wear-selector__options" role="radiogroup" aria-label="Износ скина">
              {product.wears.map((option) => {
                const meta = getWearMeta(option.wear)
                const active = option.wear === selectedWear.wear
                return (
                  <button
                    key={option.wear}
                    className={`wear-option${active ? ' wear-option--active' : ''}`}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setWearSelection({ productId: product.id, wearId: option.wear })}
                  >
                    <span className="wear-option__top">
                      <span className="wear-option__short">{meta?.short}</span>
                      <span className="wear-option__price">{formatPrice(option.price)}</span>
                    </span>
                    <span className="wear-option__label">{meta?.label}</span>
                    <span className="wear-option__float">
                      float {formatFloat(option.floatMin)}–{formatFloat(option.floatMax)}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="product__actions">
            <button
              className="button button--primary"
              type="button"
              onClick={() => addToCart(product.id, selectedWear.wear)}
            >
              <Icon name="cart" size={18} />
              Добавить в корзину
            </button>
            <button className="button button--secondary" type="button" onClick={handleBuyNow}>
              Купить сразу
            </button>
          </div>

          <ul className="product__perks">
            <li>
              <Icon name="zap" size={16} /> Выдача в Steam до 15 минут после оплаты
            </li>
            <li>
              <Icon name="shield" size={16} /> Проверка ссылки обмена перед отправкой
            </li>
            <li>
              <Icon name="wallet" size={16} /> Оплата картой, СБП или кошельком
            </li>
          </ul>
        </div>
      </div>

      <section className="section" aria-labelledby="specs-title">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Характеристики</p>
            <h2 className="section__title" id="specs-title">
              Паспорт скина
            </h2>
          </div>
        </div>
        <dl className="specs">
          <div className="specs__row">
            <dt>Оружие</dt>
            <dd>{product.weapon}</dd>
          </div>
          <div className="specs__row">
            <dt>Категория</dt>
            <dd>{category?.label}</dd>
          </div>
          <div className="specs__row">
            <dt>Качество</dt>
            <dd>
              <RarityBadge rarity={product.rarity} withEnglish />
            </dd>
          </div>
          <div className="specs__row">
            <dt>Коллекция</dt>
            <dd>{product.collection}</dd>
          </div>
          <div className="specs__row">
            <dt>Контейнер</dt>
            <dd>{product.caseName}</dd>
          </div>
          <div className="specs__row">
            <dt>Диапазон износа</dt>
            <dd>
              {formatFloat(product.floatMin)} – {formatFloat(product.floatMax)}
            </dd>
          </div>
          <div className="specs__row">
            <dt>StatTrak™</dt>
            <dd>{product.statTrak ? 'Доступен' : 'Недоступен'}</dd>
          </div>
          <div className="specs__row">
            <dt>Год выхода</dt>
            <dd>{product.year}</dd>
          </div>
          <div className="specs__row">
            <dt>Выдача</dt>
            <dd>В инвентарь Steam, до 15 минут</dd>
          </div>
        </dl>
      </section>

      <PriceChart
        points={history}
        productName={product.name}
        wearLabel={`${wearMeta?.label} · ${wearMeta?.short}`}
      />

      <section className="section" aria-labelledby="related-title">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Похожие скины</p>
            <h2 className="section__title" id="related-title">
              Смотрите также
            </h2>
          </div>
          <Link className="section__link" to="/catalog">
            Весь каталог <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        <div className="product-grid product-grid--three">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
