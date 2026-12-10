import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import ProductCard from '../components/ProductCard'
import { getProductById } from '../data/products'
import { useStore } from '../context/StoreContext'
import { pluralize } from '../utils/format'

export default function FavoritesPage() {
  const { favorites } = useStore()
  const products = favorites.map((id) => getProductById(id)).filter(Boolean)

  if (products.length === 0) {
    return (
      <div className="page">
        <header className="page-head">
          <p className="page-head__eyebrow">Избранное</p>
          <h1 className="page-head__title">Список пока пуст</h1>
        </header>
        <EmptyState
          icon="heart"
          title="Вы ещё ничего не сохранили"
          text="Нажимайте на сердечко в карточке скина — понравившиеся товары появятся здесь."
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
          Избранное
        </span>
      </nav>

      <header className="page-head page-head--row">
        <div>
          <p className="page-head__eyebrow">Избранное</p>
          <h1 className="page-head__title">
            {products.length} {pluralize(products.length, 'скин', 'скина', 'скинов')}
          </h1>
          <p className="page-head__text">
            Сердечко в карточке добавляет скин сюда. Список сохраняется после перезагрузки.
          </p>
        </div>
        <Link className="button button--secondary" to="/catalog">
          Добавить ещё
        </Link>
      </header>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
