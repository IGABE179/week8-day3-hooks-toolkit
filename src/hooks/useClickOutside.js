import { useEffect } from "react"

// Input: a ref to an element and a function to call. Returns nothing.
export function useClickOutside(ref, onOutside) {
  useEffect(() => {
    const handlePointerDown = (event) => {
      const node = ref.current
      // contains() is true for the element itself or anything inside it
      if (node && !node.contains(event.target)) {
        onOutside(event)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
    }
  }, [ref, onOutside])
}