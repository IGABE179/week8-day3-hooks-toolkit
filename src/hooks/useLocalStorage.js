import { useEffect, useState } from "react"

// Input: a storage key and a starting value. Returns: [value, setValue]
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved) // text -> value
    } catch {
      return initialValue // storage blocked or invalid JSON
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value)) // value -> text
    } catch {
      // Storage may be unavailable in this browser.
    }
  }, [key, value])

  return [value, setValue]
}