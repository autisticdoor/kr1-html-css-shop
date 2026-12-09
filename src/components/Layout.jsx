import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const focusMain = (event) => {
    event.preventDefault()
    document.getElementById('main')?.focus()
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main" onClick={focusMain}>
        Перейти к основному содержимому
      </a>
      <Header />
      <main className="main" id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
