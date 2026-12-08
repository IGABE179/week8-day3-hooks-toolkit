import { useEffect, useState } from "react"

// No input. Returns: { width, height }
export function useWindowSize() {
  const [size, setSize] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }))

  useEffect(() => {
    const update = () =>
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })

    window.addEventListener("resize", update)
    update()
    return () => window.removeEventListener("resize", update)
  }, [])

  return size
}