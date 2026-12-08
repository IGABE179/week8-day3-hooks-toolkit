import { useEffect } from "react"

// Input: the tab title. Returns nothing.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}