import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { SettingsProvider } from './context/SettingsContext'
import { StoreProvider } from './context/StoreContext'
import { ToastProvider } from './context/ToastContext'
import ScrollToTop from './components/ScrollToTop'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'
import './styles/responsive.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <ToastProvider>
        <StoreProvider>
          <HashRouter>
            <ScrollToTop />
            <App />
          </HashRouter>
        </StoreProvider>
      </ToastProvider>
    </SettingsProvider>
  </StrictMode>,
)
