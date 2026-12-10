import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

const contacts = [
  {
    icon: 'wallet',
    title: 'Поддержка',
    lines: ['support@skinshop.ru', 'Telegram: @skinshop_support'],
  },
  {
    icon: 'package',
    title: 'Телефон',
    lines: ['+7 (900) 123-45-67', 'Ежедневно, 10:00–22:00 (МСК)'],
  },
  {
    icon: 'shield',
    title: 'Steam',
    lines: ['Передача скинов в инвентарь', 'до 15 минут после оплаты'],
  },
]

export default function ContactsPage() {
  return (
    <div className="page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Контакты
        </span>
      </nav>

      <header className="page-head">
        <p className="page-head__eyebrow">Контакты</p>
        <h1 className="page-head__title">Свяжитесь с нами</h1>
        <p className="page-head__text">
          Поможем с выбором скина, оплатой и передачей в Steam. Отвечаем ежедневно с 10:00 до
          22:00 по московскому времени.
        </p>
      </header>

      <div className="contact-grid">
        {contacts.map((contact) => (
          <article className="contact-card" key={contact.title}>
            <span className="contact-card__icon">
              <Icon name={contact.icon} size={22} />
            </span>
            <h2 className="contact-card__title">{contact.title}</h2>
            {contact.lines.map((line) => (
              <p className="contact-card__line" key={line}>
                {line}
              </p>
            ))}
          </article>
        ))}
      </div>

      <div className="contact-panel">
        <div>
          <h2 className="contact-panel__title">Не нашли ответ?</h2>
          <p className="contact-panel__text">
            Напишите на support@skinshop.ru или в Telegram. Укажите номер заказа — так мы
            ответим быстрее.
          </p>
        </div>
        <div className="contact-panel__actions">
          <a className="button button--primary" href="mailto:support@skinshop.ru">
            Написать на e-mail
          </a>
          <a
            className="button button--secondary"
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
        </div>
      </div>

      <p className="contact-note">
        Перед передачей скина проверьте ссылку обмена в Steam. Как это сделать, описано в
        разделе <Link to="/help?section=delivery">«Получение скина»</Link>.
      </p>
    </div>
  )
}
