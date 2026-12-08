import { useState } from "react"
import { useDebounce } from "../hooks/useDebounce"

export function SearchDemo() {
  const [text, setText] = useState("")
  const searchTerm = useDebounce(text, 350)

  return (
    <div>
      <label className="field">
        Search
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type quickly" />
      </label>
      <p>Typing now: {text}</p>
      <p>Search after pause: {searchTerm}</p>
    </div>
  )
}