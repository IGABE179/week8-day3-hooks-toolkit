import { useLocalStorage } from "../hooks/useLocalStorage"

export function SavedName() {
  const [name, setName] = useLocalStorage("saved-name", "")

  return (
    <div>
      <label className="field">
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <p>Hello, {name || "visitor"}!</p>
    </div>
  )
}