import { useEffect, useState } from 'react'

export function useRotatingIndex(length: number, intervalMs = 2600) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (length < 2) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % length), intervalMs)
    return () => window.clearInterval(timer)
  }, [length, intervalMs])

  return index
}
