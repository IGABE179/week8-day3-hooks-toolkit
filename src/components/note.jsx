import { useToggle } from "../hooks/useToggle"

export function Note() {
  const [visible, toggle] = useToggle(false)

  return (
    <div>
      <button className="btn" onClick={toggle} aria-expanded={visible}>
        {visible ? "Hide" : "Show"} note
      </button>
      {visible && <p>Remember to practise React every day.</p>}
    </div>
  )
}