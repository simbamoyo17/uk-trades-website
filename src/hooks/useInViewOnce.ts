import { type RefObject, useEffect, useState } from 'react'

export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || inView) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, { threshold: 0.25, rootMargin: '0px' })

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, inView])

  return inView
}
