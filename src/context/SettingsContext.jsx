import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export const CURRENCIES = {
  RUB: { code: 'RUB', symbol: '₽', label: 'Рубль', rate: 1, fractionDigits: 0, position: 'after' },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'Доллар',
    rate: 1 / 90,
    fractionDigits: 2,
    position: 'before',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'Евро',
    rate: 1 / 100,
    fractionDigits: 2,
    position: 'before',
  },
}

const SettingsContext = createContext(null)

const getInitialTheme = () => {
  const fromDocument = document.documentElement.dataset.theme
  if (fromDocument === 'light' || fromDocument === 'dark') return fromDocument
  try {
    const saved = window.localStorage.getItem('skinshop:theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const getInitialCurrency = () => {
  try {
    const saved = window.localStorage.getItem('skinshop:currency')
    if (saved && CURRENCIES[saved]) return saved
  } catch {
  }
  return 'RUB'
}

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const [currency, setCurrency] = useState(getInitialCurrency)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('skinshop:theme', theme)
    } catch {
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f6fb' : '#0b0e14')
  }, [theme])

  useEffect(() => {
    try {
      window.localStorage.setItem('skinshop:currency', currency)
    } catch {
    }
  }, [currency])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const convert = useCallback(
    (rubles) => Number(rubles) * CURRENCIES[currency].rate,
    [currency],
  )

  const formatPrice = useCallback(
    (rubles) => {
      const current = CURRENCIES[currency]
      const amount = Number(rubles) * current.rate
      const rounded =
        current.fractionDigits === 0
          ? Math.round(amount)
          : Math.round(amount * 10 ** current.fractionDigits) / 10 ** current.fractionDigits
      const formatted = new Intl.NumberFormat('ru-RU', {
        minimumFractionDigits: current.fractionDigits,
        maximumFractionDigits: current.fractionDigits,
      }).format(rounded)

      return current.position === 'before'
        ? `${current.symbol}${formatted}`
        : `${formatted} ${current.symbol}`
    },
    [currency],
  )

  const value = useMemo(
    () => ({
      theme,
      currency,
      currencies: CURRENCIES,
      setTheme,
      setCurrency,
      toggleTheme,
      formatPrice,
      convert,
    }),
    [theme, currency, toggleTheme, formatPrice, convert],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings должен использоваться внутри SettingsProvider')
  return context
}
