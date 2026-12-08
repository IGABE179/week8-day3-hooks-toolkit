import { useEffect, useState } from "react"

// Input: a value and a delay in ms. Returns: the value, but only after it stops changing
export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer) // a new value cancels the older timer
  }, [value, delay])

  return debounced
}