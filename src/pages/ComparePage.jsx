import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import RarityBadge from '../components/RarityBadge'
import {
  getCategory,
  getImageSrc,
  getMinPrice,
  getProductById,
  getWearMeta,
} from '../data/products'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { formatFloat } from '../utils/format'

export default function ComparePage() {
  const { formatPrice } = useSettings()
  const { compare, toggleCompare, clearCompare } = useStore()
  const products = compare.map((id) => getProductById(id)).filter(Boolean)

  if (products.length === 0) {
    return (
      <div className="page">
        <header className="page-head">
          <p className="page-head__eyebrow">Сравнение</p>
          <h1 className="page-head__title">Сравнивать пока нечего</h1>
        </header>
        <EmptyState
          icon="compare"
          title="Добавьте скины к сравнению"
          text="Нажмите «Сравнить» на карточке или странице скина — можно выбрать до трёх товаров."
          actionLabel="Перейти в каталог"
          actionTo="/catalog"
        />
      </div>
    )
  }

  const minPrice = Math.min(...products.map(getMinPrice))

  return (
    <div className="page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Сравнение
        </span>
      </nav>

      <header className="page-head page-head--row">
        <div>
          <p className="page-head__eyebrow">Сравнение</p>
          <h1 className="page-head__title">Скины рядом</h1>
          <p className="page-head__text">
            До трёх скинов: характеристики, диапазон float, цены по износам и минимальная цена.
          </p>
        </div>
        <div className="page-head__actions">
          {products.length < 3 ? (
            <Link className="button button--secondary" to="/catalog">
              <Icon name="plus" size={16} />
              Добавить скин
            </Link>
          ) : null}
          <button className="button button--ghost" type="button" onClick={clearCompare}>
            <Icon name="trash" size={16} />
            Очистить
          </button>
        </div>
      </header>

      <div className="compare-table-wrap">
        <table className="compare-table">
          <caption className="visually-hidden">Сравнение выбранных скинов</caption>
          <thead>
            <tr>
              <th className="compare-table__corner" scope="col">
                Характеристика
              </th>
              {products.map((product) => (
                <th className="compare-table__product" scope="col" key={product.id}>
                  <div className="compare-head">
                    <img
                      className="compare-head__image"
                      src={getImageSrc(product.image, 480)}
                      alt={`Скин ${product.name}`}
                      width="480"
                      height="360"
                      loading="lazy"
                    />
                    <Link className="compare-head__name" to={`/product/${product.id}`}>
                      {product.name}
                    </Link>
                    <button
                      className="compare-head__remove"
                      type="button"
                      aria-label={`Убрать ${product.name} из сравнения`}
                      onClick={() => toggleCompare(product.id)}
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Категория</th>
              {products.map((product) => (
                <td key={product.id}>{getCategory(product.category)?.label}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Качество</th>
              {products.map((product) => (
                <td key={product.id}>
                  <RarityBadge rarity={product.rarity} withEnglish />
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">Коллекция</th>
              {products.map((product) => (
                <td key={product.id}>{product.collection}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Диапазон float</th>
              {products.map((product) => (
                <td key={product.id}>
                  {formatFloat(product.floatMin)} – {formatFloat(product.floatMax)}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">StatTrak™</th>
              {products.map((product) => (
                <td key={product.id}>{product.statTrak ? 'Доступен' : 'Недоступен'}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Год выхода</th>
              {products.map((product) => (
                <td key={product.id}>{product.year}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Цена от</th>
              {products.map((product) => (
                <td
                  key={product.id}
                  className={getMinPrice(product) === minPrice ? 'compare-table__best' : ''}
                >
                  <strong>{formatPrice(getMinPrice(product))}</strong>
                  {getMinPrice(product) === minPrice ? (
                    <span className="compare-table__best-label">дешевле</span>
                  ) : null}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">Цены по износам</th>
              {products.map((product) => (
                <td key={product.id}>
                  <ul className="compare-wears">
                    {product.wears.map((option) => (
                      <li className="compare-wears__item" key={option.wear}>
                        <span className="compare-wears__short">
                          {getWearMeta(option.wear)?.short}
                        </span>
                        <span className="compare-wears__float">
                          {formatFloat(option.floatMin)}–{formatFloat(option.floatMax)}
                        </span>
                        <strong>{formatPrice(option.price)}</strong>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {products.length < 3 ? (
        <p className="compare-note">
          Можно добавить ещё {3 - products.length}{' '}
          {products.length === 2 ? 'скин' : 'скина'} — лимит сравнения 3 товара.
        </p>
      ) : (
        <p className="compare-note">Лимит сравнения — 3 скина. Уберите один, чтобы добавить другой.</p>
      )}
    </div>
  )
}
