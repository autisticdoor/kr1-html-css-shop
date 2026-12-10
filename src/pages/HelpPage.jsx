import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

const sections = [
  {
    id: 'how',
    title: 'Как купить',
    content: (
      <ol className="help-steps">
        <li>Выберите скин в каталоге и откройте его страницу.</li>
        <li>Укажите износ и добавьте товар в корзину.</li>
        <li>Примените промокод, если он есть, и перейдите к оформлению.</li>
        <li>Заполните контакты и ссылку для обмена в Steam.</li>
        <li>После оплаты скин будет передан в ваш инвентарь.</li>
      </ol>
    ),
  },
  {
    id: 'payment',
    title: 'Способы оплаты',
    content: (
      <>
        <p>Оплатить заказ можно банковской картой, через СБП или электронный кошелёк.</p>
        <p>
          Все цены указаны с учётом комиссий. Итоговая сумма отображается в корзине и на
          странице оформления заказа.
        </p>
      </>
    ),
  },
  {
    id: 'delivery',
    title: 'Получение скина',
    content: (
      <>
        <p>
          Передача выполняется через обмен Steam. В форме заказа укажите ссылку вида
          <code> https://steamcommunity.com/tradeoffer/new/?partner=…&amp;token=…</code>.
        </p>
        <p>
          Ссылка создаётся в Steam: «Обмен» → «Создать ссылку». После оплаты скин отправляется
          в течение 15 минут.
        </p>
      </>
    ),
  },
  {
    id: 'refund',
    title: 'Возврат',
    content: (
      <>
        <p>
          Если скин не был передан, заказ можно отменить. Напишите на support@skinshop.ru,
          указав номер заказа.
        </p>
        <p>
          После передачи скина в Steam возврат невозможен: предмет уже находится в вашем
          инвентаре.
        </p>
      </>
    ),
  },
  {
    id: 'faq',
    title: 'Вопросы и ответы',
    content: (
      <div className="faq">
        <details className="faq__item">
          <summary>Сколько ждать передачу скина?</summary>
          <p>Обычно до 15 минут после оплаты. В часы высокой нагрузки — до 30 минут.</p>
        </details>
        <details className="faq__item">
          <summary>Можно ли изменить ссылку обмена?</summary>
          <p>
            Да, до передачи скина. Напишите в поддержку и укажите номер заказа и новую ссылку.
          </p>
        </details>
        <details className="faq__item">
          <summary>Что делать, если ссылка Steam не принимается?</summary>
          <p>
            Убедитесь, что ссылка начинается с https://steamcommunity.com/tradeoffer/new/ и
            содержит параметры partner и token.
          </p>
        </details>
        <details className="faq__item">
          <summary>Можно ли оплатить в другой валюте?</summary>
          <p>
            Цены можно смотреть в рублях, долларах и евро. Оплата проходит в рублях по курсу,
            указанному в футере.
          </p>
        </details>
      </div>
    ),
  },
]

export default function HelpPage() {
  const { section: activeSection } = useParams()

  useEffect(() => {
    if (!activeSection) return undefined
    const timer = window.setTimeout(() => {
      const target = document.getElementById(activeSection)
      if (!target) return
      window.scrollTo({ top: target.offsetTop - 92, behavior: 'instant' })
    }, 100)
    return () => window.clearTimeout(timer)
  }, [activeSection])

  return (
    <div className="page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Помощь
        </span>
      </nav>

      <header className="page-head">
        <p className="page-head__eyebrow">Покупателям</p>
        <h1 className="page-head__title">Помощь покупателям</h1>
        <p className="page-head__text">
          Как оформить заказ, оплатить покупку и получить скин в Steam. Если ответа нет —
          напишите в поддержку.
        </p>
      </header>

      <div className="help-layout">
        <nav className="help-nav" aria-label="Разделы помощи">
          {sections.map((section) => (
            <Link className="help-nav__link" key={section.id} to={`/help/${section.id}`}>
              {section.title}
            </Link>
          ))}
        </nav>

        <div className="help-content">
          {sections.map((section) => (
            <section className="help-section" id={section.id} key={section.id}>
              <h2 className="help-section__title">{section.title}</h2>
              <div className="help-section__body">{section.content}</div>
            </section>
          ))}

          <div className="contact-panel contact-panel--compact">
            <div>
              <h2 className="contact-panel__title">Остался вопрос?</h2>
              <p className="contact-panel__text">
                Поддержка работает ежедневно с 10:00 до 22:00 (МСК).
              </p>
            </div>
            <Link className="button button--primary" to="/contacts">
              Написать нам
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
