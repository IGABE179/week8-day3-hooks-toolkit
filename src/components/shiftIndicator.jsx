import { useKeyPress } from "../hooks/useKeyPress"

export function ShiftIndicator() {
  const shiftHeld = useKeyPress("Shift")

  return <p className="big">{shiftHeld ? "Shift is held" : "Shift is not held"}</p>
}