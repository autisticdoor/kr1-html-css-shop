import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS, RARITIES, getMinPrice } from '../data/products'
import { pluralize } from '../utils/format'

const SORT_OPTIONS = [
  { value: 'popular', label: 'Сначала популярные' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'name', label: 'По названию' },
  { value: 'float-asc', label: 'Float: от меньшего' },
]

const splitParam = (value) => (value ? value.split(',').filter(Boolean) : [])

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const query = params.get('q') ?? ''
  const selectedCategories = splitParam(params.get('category'))
  const selectedRarities = splitParam(params.get('rarity'))
  const minPrice = params.get('min') ?? ''
  const maxPrice = params.get('max') ?? ''
  const sort = params.get('sort') ?? 'popular'

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === '' || value === null || value === undefined) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setParams(next, { replace: true })
  }

  const toggleListParam = (key, id) => {
    const current = splitParam(params.get(key))
    const nextList = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]
    updateParam(key, nextList.join(','))
  }

  const resetFilters = () => {
    setParams({}, { replace: true })
    setFiltersOpen(false)
  }

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const min = minPrice === '' ? null : Number(minPrice)
    const max = maxPrice === '' ? null : Number(maxPrice)

    const list = PRODUCTS.filter((product) => {
      if (normalizedQuery) {
        const haystack = `${product.name} ${product.weapon} ${product.collection}`.toLowerCase()
        if (!haystack.includes(normalizedQuery)) return false
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false
      }
      if (selectedRarities.length > 0 && !selectedRarities.includes(product.rarity)) {
        return false
      }
      const price = getMinPrice(product)
      if (min !== null && Number.isFinite(min) && price < min) return false
      if (max !== null && Number.isFinite(max) && price > max) return false
      return true
    })

    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => getMinPrice(a) - getMinPrice(b))
      case 'price-desc':
        return [...list].sort((a, b) => getMinPrice(b) - getMinPrice(a))
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
      case 'float-asc':
        return [...list].sort((a, b) => a.floatMin - b.floatMin)
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
    }
  }, [query, selectedCategories, selectedRarities, minPrice, maxPrice, sort])

  const activeFilters =
    selectedCategories.length +
    selectedRarities.length +
    (minPrice !== '' ? 1 : 0) +
    (maxPrice !== '' ? 1 : 0) +
    (query.trim() !== '' ? 1 : 0)

  return (
    <div className="page catalog-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Каталог
        </span>
      </nav>

      <header className="page-head">
        <p className="page-head__eyebrow">Каталог</p>
        <h1 className="page-head__title">Скины CS2</h1>
        <p className="page-head__text">
          Ищите по названию, фильтруйте по категории, качеству и цене. Сортировка помогает
          быстро найти нужный скин.
        </p>
      </header>

      <div className="catalog-toolbar">
        <div className="search-field">
          <Icon name="search" size={18} />
          <input
            className="search-field__input"
            type="search"
            value={query}
            placeholder="Поиск: AK-47, Asiimov, нож…"
            aria-label="Поиск скинов по названию"
            onChange={(event) => updateParam('q', event.target.value)}
          />
          {query ? (
            <button
              className="search-field__clear"
              type="button"
              aria-label="Очистить поиск"
              onClick={() => updateParam('q', '')}
            >
              <Icon name="close" size={16} />
            </button>
          ) : null}
        </div>

        <div className="catalog-toolbar__controls">
          <button
            className="button button--secondary filters-toggle"
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="catalog-filters"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <Icon name="filter" size={18} />
            Фильтры
            {activeFilters > 0 ? <span className="filters-toggle__count">{activeFilters}</span> : null}
          </button>

          <label className="sort-field">
            <span className="sort-field__label">Сортировка</span>
            <select
              className="sort-field__select"
              value={sort}
              onChange={(event) => updateParam('sort', event.target.value)}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="catalog-layout">
        <aside
          className={`catalog-filters${filtersOpen ? ' catalog-filters--open' : ''}`}
          id="catalog-filters"
          aria-labelledby="filters-title"
        >
          <div className="catalog-filters__head">
            <h2 className="catalog-filters__title" id="filters-title">
              Фильтры
            </h2>
            <button
              className="button button--ghost button--small"
              type="button"
              onClick={resetFilters}
              disabled={activeFilters === 0}
            >
              Сбросить
            </button>
          </div>

          <fieldset className="filter-group">
            <legend className="filter-group__legend">Категория</legend>
            {CATEGORIES.map((category) => (
              <label className="filter-option" key={category.id}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => toggleListParam('category', category.id)}
                />
                <span className="filter-option__box" aria-hidden="true" />
                <span className="filter-option__label">{category.label}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-group">
            <legend className="filter-group__legend">Качество</legend>
            {RARITIES.map((rarity) => (
              <label className="filter-option" key={rarity.id}>
                <input
                  type="checkbox"
                  checked={selectedRarities.includes(rarity.id)}
                  onChange={() => toggleListParam('rarity', rarity.id)}
                />
                <span className={`filter-option__box filter-option__box--${rarity.id}`} aria-hidden="true" />
                <span className="filter-option__label">{rarity.label}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-group">
            <legend className="filter-group__legend">Цена, ₽</legend>
            <div className="filter-price">
              <label className="filter-price__field">
                <span>От</span>
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={minPrice}
                  placeholder="0"
                  onChange={(event) => updateParam('min', event.target.value)}
                />
              </label>
              <label className="filter-price__field">
                <span>До</span>
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={maxPrice}
                  placeholder="70 000"
                  onChange={(event) => updateParam('max', event.target.value)}
                />
              </label>
            </div>
            <p className="filter-group__hint">Фильтр цены задаётся в рублях.</p>
          </fieldset>
        </aside>

        <section className="catalog-results" aria-labelledby="results-title">
          <div className="catalog-results__head">
            <h2 className="catalog-results__title" id="results-title">
              {filtered.length}{' '}
              {pluralize(filtered.length, 'скин', 'скина', 'скинов')}
            </h2>
            {activeFilters > 0 ? (
              <button className="catalog-results__reset" type="button" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            ) : null}
          </div>

          {filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="search"
              title="Ничего не нашлось"
              text="Попробуйте изменить запрос, убрать часть фильтров или расширить диапазон цены."
              actionLabel="Сбросить фильтры"
              onAction={resetFilters}
            />
          )}
        </section>
      </div>
    </div>
  )
}
