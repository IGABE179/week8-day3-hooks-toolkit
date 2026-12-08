import { useState } from "react"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

// The only component that sets the tab title, so nothing competes with it
export function ScoreTitle() {
  const [score, setScore] = useState(0)
  useDocumentTitle(`Score: ${score} · Hooks Toolkit`)

  return (
    <button className="btn" onClick={() => setScore((s) => s + 1)}>
      Score: {score}
    </button>
  )
}