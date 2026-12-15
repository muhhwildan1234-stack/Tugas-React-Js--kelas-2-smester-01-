import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (!item) return initialValue
      const parsed = JSON.parse(item)
      return Array.isArray(initialValue) && !Array.isArray(parsed)
        ? initialValue
        : parsed
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      // Abaikan jika penyimpanan penuh atau diblokir browser
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}