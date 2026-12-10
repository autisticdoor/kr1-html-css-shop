import { Link, useNavigate } from 'react-router-dom'
import { getProductById } from '../data/products'

const socialLinks = [
  { label: 'Telegram', href: 'https://t.me/' },
  { label: 'ВКонтакте', href: 'https://vk.com/' },
  { label: 'Discord', href: 'https://discord.com/' },
  { label: 'Steam', href: 'https://steamcommunity.com/' },
]

const popularSkins = [
  'ak-47-redline',
  'awp-asiimov',
  'm4a4-howl',
  'glock-18-fade',
  'karambit-doppler',
  'awp-dragon-lore',
].map((id) => getProductById(id))

const helpLinks = [
  { label: 'Как купить', section: 'how' },
  { label: 'Способы оплаты', section: 'payment' },
  { label: 'Получение скина', section: 'delivery' },
  { label: 'Возврат', section: 'refund' },
  { label: 'Вопросы и ответы', section: 'faq' },
]

export default function Footer() {
  const navigate = useNavigate()

  const goToAdvantages = () => {
    navigate('/')
    window.setTimeout(() => {
      const target = document.getElementById('advantages')
      if (target) window.scrollTo({ top: target.offsetTop - 92, behavior: 'instant' })
    }, 120)
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <section className="footer__brand">
          <Link className="footer__logo" to="/">
            SkinShop
          </Link>
          <p className="footer__text">
            Магазин скинов для Counter-Strike 2. Винтовки, пистолеты и ножи: выдача в инвентарь
            Steam в течение 15 минут после оплаты.
          </p>
          <ul className="footer__social" aria-label="Мы в социальных сетях">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  className="footer__social-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav className="footer__nav" aria-labelledby="footer-shop-title">
          <h2 className="footer__title" id="footer-shop-title">
            Магазин
          </h2>
          <ul className="footer__list">
            <li>
              <Link className="footer__link" to="/">
                Главная
              </Link>
            </li>
            <li>
              <Link className="footer__link" to="/catalog">
                Каталог скинов
              </Link>
            </li>
            <li>
              <Link className="footer__link" to="/checkout">
                Оформить заказ
              </Link>
            </li>
            <li>
              <Link className="footer__link" to="/tradeup">
                Трейд-ап
              </Link>
            </li>
            <li>
              <button className="footer__link footer__link--button" type="button" onClick={goToAdvantages}>
                Преимущества
              </button>
            </li>
            <li>
              <Link className="footer__link" to="/contacts">
                Контакты
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="footer__nav" aria-labelledby="footer-skins-title">
          <h2 className="footer__title" id="footer-skins-title">
            Популярные скины
          </h2>
          <ul className="footer__list">
            {popularSkins.map((product) => (
              <li key={product.id}>
                <Link className="footer__link" to={`/product/${product.id}`}>
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__nav" aria-labelledby="footer-help-title">
          <h2 className="footer__title" id="footer-help-title">
            Покупателям
          </h2>
          <ul className="footer__list">
            {helpLinks.map((link) => (
              <li key={link.section}>
                <Link className="footer__link" to={`/help/${link.section}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="footer__contacts">
          <h2 className="footer__title">Связь</h2>
          <address className="footer__address">
            <p>
              <span>E-mail</span>
              <a href="mailto:support@skinshop.ru">support@skinshop.ru</a>
            </p>
            <p>
              <span>Телефон</span>
              <a href="tel:+79001234567">+7 (900) 123-45-67</a>
            </p>
            <p>
              <span>Режим работы</span>
              Ежедневно, 10:00–22:00 (МСК)
            </p>
            <p>
              <span>Курсы валют</span>
              1 $ = 90 ₽ · 1 € = 100 ₽
            </p>
          </address>
          <Link className="button button--secondary footer__button" to="/contacts">
            Написать нам
          </Link>
        </section>
      </div>

      <div className="footer__bottom">
        <p>© 2026 SkinShop. Все права защищены.</p>
        <ul className="footer__legal">
          <li>
            <Link to="/privacy">Политика конфиденциальности</Link>
          </li>
          <li>
            <Link to="/terms">Пользовательское соглашение</Link>
          </li>
        </ul>
        <p className="footer__disclaimer">
          SkinShop — независимый магазин и не связан с Valve Corporation. Counter-Strike, CS2 и
          названия скинов — товарные знаки Valve Corporation. Оплата в рублях, цены указаны с
          учётом всех комиссий.
        </p>
      </div>
    </footer>
  )
}
