import { useWindowSize } from "../hooks/useWindowSize"

export function WindowInfo() {
  const { width, height } = useWindowSize()

  return (
    <p className="big">
      Window: {width} × {height} · {width < 640 ? "Small" : "Wide"} view
    </p>
  )
}