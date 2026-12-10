import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'

const navClass = ({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`

export default function Header() {
  const { theme, toggleTheme, currency, setCurrency, currencies } = useSettings()
  const { cartCount, favorites, compare } = useStore()

  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__logo" to="/" aria-label="SkinShop — на главную">
          <span className="header__logo-mark" aria-hidden="true">
            S
          </span>
          <span className="header__logo-text">SkinShop</span>
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          <NavLink className={navClass} to="/catalog">
            Каталог
          </NavLink>
          <NavLink className={navClass} to="/tradeup">
            Трейд-ап
          </NavLink>
          <NavLink className={navClass} to="/compare">
            Сравнение
          </NavLink>
          <NavLink className={navClass} to="/orders">
            Заказы
          </NavLink>
        </nav>

        <div className="header__actions">
          <div className="currency-switch" role="group" aria-label="Валюта цен">
            {Object.values(currencies).map((item) => (
              <button
                key={item.code}
                className={`currency-switch__button${currency === item.code ? ' currency-switch__button--active' : ''}`}
                type="button"
                aria-pressed={currency === item.code}
                title={item.label}
                onClick={() => setCurrency(item.code)}
              >
                {item.symbol}
              </button>
            ))}
          </div>

          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>

          <Link
            className="icon-button"
            to="/favorites"
            aria-label={`Избранное: ${favorites.length}`}
            title="Избранное"
          >
            <Icon name="heart" />
            {favorites.length > 0 ? (
              <span className="icon-button__badge">{favorites.length}</span>
            ) : null}
          </Link>

          <Link
            className="icon-button"
            to="/compare"
            aria-label={`Сравнение: ${compare.length} из 3`}
            title="Сравнение"
          >
            <Icon name="compare" />
            {compare.length > 0 ? (
              <span className="icon-button__badge">{compare.length}</span>
            ) : null}
          </Link>

          <Link
            className="icon-button icon-button--cart"
            to="/cart"
            aria-label={`Корзина: ${cartCount}`}
            title="Корзина"
          >
            <Icon name="cart" />
            {cartCount > 0 ? <span className="icon-button__badge">{cartCount}</span> : null}
          </Link>
        </div>
      </div>
    </header>
  )
}
