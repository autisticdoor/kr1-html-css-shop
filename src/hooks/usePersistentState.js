import { useEffect, useState } from 'react'

export const usePersistentState = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      if (saved !== null) return JSON.parse(saved)
    } catch {
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
    }
  }, [key, value])

  return [value, setValue]
}
