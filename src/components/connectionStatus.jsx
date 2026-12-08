import { useOnlineStatus } from "../hooks/useOnlineStatus"

export function ConnectionStatus() {
  const online = useOnlineStatus()

  return (
    <p role="status" className={online ? "correct big" : "wrong big"}>
      {online ? "● Browser reports online" : "● Browser reports offline"}
    </p>
  )
}