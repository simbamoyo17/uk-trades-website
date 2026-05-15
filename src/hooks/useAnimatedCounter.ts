import { useEffect, useRef, useState } from 'react'

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3
}

type Options = {
  durationMs?: number
}

export function useAnimatedCounter(
  target: number,
  active: boolean,
  options: Options = {},
): number {
  const { durationMs = 1600 } = options
  const [value, setValue] = useState(0)
  const frameRef = useRef(0)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return

    startRef.current = null
    const startValue = 0

    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now
      const elapsed = now - startRef.current
      const t = Math.min(1, elapsed / durationMs)
      const eased = easeOutCubic(t)
      const next = startValue + (target - startValue) * eased
      setValue(next)

      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active, durationMs, target])

  return value
}
