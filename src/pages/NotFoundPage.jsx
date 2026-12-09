import EmptyState from '../components/EmptyState'

export default function NotFoundPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="page-head__eyebrow">404</p>
        <h1 className="page-head__title">Страница не найдена</h1>
      </header>
      <EmptyState
        icon="search"
        title="Такой страницы нет"
        text="Проверьте адрес или вернитесь в каталог — там точно есть скины."
        actionLabel="В каталог"
        actionTo="/catalog"
      />
    </div>
  )
}
