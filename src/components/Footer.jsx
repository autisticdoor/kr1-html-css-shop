import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Link className="footer__logo" to="/">
            SkinShop
          </Link>
          <p className="footer__text">
            Учебный магазин скинов Counter-Strike 2. Каталог, износ, корзина, сравнение и
            трейд-ап — всё работает в браузере на демо-данных.
          </p>
          <p className="footer__note">Курсы для демо: 1 $ = 90 ₽ · 1 € = 100 ₽</p>
        </div>

        <nav className="footer__nav" aria-label="Разделы магазина">
          <h2 className="footer__title">Магазин</h2>
          <Link className="footer__link" to="/catalog">
            Каталог скинов
          </Link>
          <Link className="footer__link" to="/tradeup">
            Трейд-ап калькулятор
          </Link>
          <Link className="footer__link" to="/compare">
            Сравнение скинов
          </Link>
          <Link className="footer__link" to="/favorites">
            Избранное
          </Link>
        </nav>

        <nav className="footer__nav" aria-label="Покупателям">
          <h2 className="footer__title">Покупателям</h2>
          <Link className="footer__link" to="/cart">
            Корзина
          </Link>
          <Link className="footer__link" to="/checkout">
            Оформление заказа
          </Link>
          <Link className="footer__link" to="/orders">
            История заказов
          </Link>
          <span className="footer__link footer__link--muted">Поддержка: support@skinshop.example</span>
        </nav>
      </div>

      <div className="footer__bottom">
        <p>© 2026 SkinShop. Учебный проект, не связан с Valve Corporation.</p>
        <p>
          Counter-Strike, CS2 и названия скинов — товарные знаки Valve Corporation. Цены и
          графики — демонстрационные.
        </p>
      </div>
    </footer>
  )
}
