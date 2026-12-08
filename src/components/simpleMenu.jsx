import { useRef, useState } from "react"
import { useClickOutside } from "../hooks/useClickOutside"

export function SimpleMenu() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  useClickOutside(menuRef, () => setOpen(false))

  return (
    <div ref={menuRef} className="menu">
      <button className="btn" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        Menu
      </button>
      {open && (
        <ul className="menu-list">
          <li>Home</li>
          <li>Settings</li>
          <li>Profile</li>
        </ul>
      )}
    </div>
  )
}