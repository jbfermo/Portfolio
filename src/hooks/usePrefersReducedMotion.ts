import { useEffect, useState } from 'react'

type Listener = (reduced: boolean) => void

let mediaQuery: MediaQueryList | null = null
let current = false
const listeners = new Set<Listener>()

function notify() {
  current = mediaQuery?.matches ?? false
  listeners.forEach((listener) => listener(current))
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(current)

  useEffect(() => {
    if (!mediaQuery) {
      mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      mediaQuery.addEventListener('change', notify)
      current = mediaQuery.matches
    }
    listeners.add(setReduced)
    setReduced(current)
    return () => {
      listeners.delete(setReduced)
    }
  }, [])

  return reduced
}
