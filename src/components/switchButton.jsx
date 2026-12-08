import { useToggle } from "../hooks/useToggle"

// Same Hook, separate state: each Switch has its own on/off value
export function SwitchButton({ title }) {
  const [on, toggle] = useToggle(false)

  return (
    <button type="button" className={on ? "btn" : "btn btn-outline"} onClick={toggle} aria-pressed={on}>
      {title}: {on ? "ON" : "OFF"}
    </button>
  )
}