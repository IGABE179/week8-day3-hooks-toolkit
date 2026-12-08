import { useSyncExternalStore } from "react"

// subscribe: how React listens to the browser, and how it stops listening
function subscribe(callback) {
  window.addEventListener("online", callback)
  window.addEventListener("offline", callback)
  return () => {
    window.removeEventListener("online", callback)
    window.removeEventListener("offline", callback)
  }
}

// getSnapshot: read the current browser value
function getSnapshot() {
  return navigator.onLine
}

// getServerSnapshot: a starting value for server rendering (not used in Vite)
function getServerSnapshot() {
  return true
}

// No input. Returns: true (online) or false (offline)
export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}