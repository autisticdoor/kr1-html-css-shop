import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import RarityBadge from '../components/RarityBadge'
import { PRODUCTS, getDefaultWear, getCategory, getImageSrc } from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { formatFloat } from '../utils/format'

const features = [
  {
    icon: 'search',
    title: 'Рабочий каталог',
    text: 'Поиск по названию, фильтры по категории, качеству и цене, сортировка — всё сразу.',
  },
  {
    icon: 'chart',
    title: 'Износ и float',
    text: 'У каждого скина своя страница: выбирайте износ, смотрите диапазон float и цену.',
  },
  {
    icon: 'spark',
    title: 'Трейд-ап калькулятор',
    text: 'Соберите 10 скинов одного качества и оцените шансы на скин следующего качества.',
  },
  {
    icon: 'wallet',
    title: 'Три валюты',
    text: 'Переключайте ₽, $ и € — все цены пересчитываются по фиксированным курсам.',
  },
]

const steps = [
  {
    title: 'Выберите скин',
    text: 'Откройте каталог, отфильтруйте по качеству и цене, сравните до трёх скинов.',
  },
  {
    title: 'Укажите износ',
    text: 'На странице скина выберите износ: цена и диапазон float обновятся автоматически.',
  },
  {
    title: 'Оформите заказ',
    text: 'Добавьте скин в корзину, примените промокод и оставьте ссылку для обмена в Steam.',
  },
]

export default function HomePage() {
  const { formatPrice } = useSettings()
  const location = useLocation()
  const spotlight = PRODUCTS[0]
  const spotlightWear = getDefaultWear(spotlight)

  useEffect(() => {
    const hashQuery = window.location.hash.split('?')[1] ?? ''
    const section = new URLSearchParams(location.search || hashQuery).get('section')
    if (!section) return undefined
    const timer = window.setTimeout(() => {
      const target = document.getElementById(section)
      if (target) window.scrollTo({ top: target.offsetTop - 92, behavior: 'instant' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [location])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            SkinShop · Counter-Strike 2
          </p>
          <h1 className="hero__title">
            Скины CS2 <span className="hero__title-accent">без лишних шагов</span>
          </h1>
          <p className="hero__text">
            Каталог с реальными названиями, износами и float. Сравнивайте, собирайте корзину,
            применяйте промокоды и оформляйте заказ за пару минут.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/catalog">
              Открыть каталог
              <Icon name="arrowRight" size={18} />
            </Link>
            <Link className="button button--secondary" to="/tradeup">
              Трейд-ап калькулятор
            </Link>
          </div>
          <ul className="hero__stats">
            <li>
              <strong>{PRODUCTS.length}</strong>
              <span>скинов в каталоге</span>
            </li>
            <li>
              <strong>4</strong>
              <span>категории оружия</span>
            </li>
            <li>
              <strong>3</strong>
              <span>валюты</span>
            </li>
          </ul>
        </div>

        <aside className="hero__spotlight" aria-label="Скин дня">
          <div className="hero__spotlight-glow" aria-hidden="true" />
          <div className="hero__spotlight-image">
            <img
              src={getImageSrc(spotlight.image)}
              alt={`Скин ${spotlight.name} для CS2`}
              width="512"
              height="384"
            />
          </div>
          <span className="hero__spotlight-label">Скин дня</span>
          <h2 className="hero__spotlight-title">{spotlight.name}</h2>
          <p className="hero__spotlight-meta">
            <RarityBadge rarity={spotlight.rarity} />
            <span>{getCategory(spotlight.category)?.label}</span>
            <span>Float {formatFloat(spotlight.floatMin)}–{formatFloat(spotlight.floatMax)}</span>
          </p>
          <div className="hero__spotlight-bottom">
            <div>
              <span className="hero__spotlight-from">цена</span>
              <strong>{formatPrice(spotlightWear.price)}</strong>
            </div>
            <Link className="button button--primary button--small" to={`/product/${spotlight.id}`}>
              Смотреть скин
            </Link>
          </div>
        </aside>
      </section>

      <section className="section" id="advantages" aria-labelledby="features-title">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Возможности</p>
            <h2 className="section__title" id="features-title">
              Всё для выбора скина
            </h2>
          </div>
          <p className="section__subtitle">
            Корзина, избранное и настройки сохраняются между визитами, а фильтры работают
            без перезагрузки страницы.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <span className="feature__icon">
                <Icon name={feature.icon} size={22} />
              </span>
              <h3 className="feature__title">{feature.title}</h3>
              <p className="feature__text">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="popular-title">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Каталог</p>
            <h2 className="section__title" id="popular-title">
              Популярные скины
            </h2>
          </div>
          <Link className="section__link" to="/catalog">
            Весь каталог <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        <div className="product-grid">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Как это работает</p>
            <h2 className="section__title" id="steps-title">
              Три шага до скина
            </h2>
          </div>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li className="steps__item" key={step.title}>
              <span className="steps__number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="steps__title">{step.title}</h3>
              <p className="steps__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta">
        <div className="cta__content">
          <p className="cta__eyebrow">Готовы собрать инвентарь?</p>
          <h2 className="cta__title">Начните с каталога — остальное займёт пару минут</h2>
          <p className="cta__text">
            Поиск, фильтры, сравнение и корзина уже работают. Промокоды: SKIN10, STEAM15 и
            FIRST500.
          </p>
        </div>
        <div className="cta__actions">
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
          <Link className="button button--secondary" to="/orders">
            Мои заказы
          </Link>
        </div>
      </section>
    </div>
  )
}
