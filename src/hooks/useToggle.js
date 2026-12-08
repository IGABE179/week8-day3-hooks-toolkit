import { useState } from "react"

// Input: the starting value. Returns: [value, toggle, setValue]
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)
  const toggle = () => setValue((previous) => !previous) // updater: safe for fast clicks
  return [value, toggle, setValue]
}