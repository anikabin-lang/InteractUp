import { type RefObject, useEffect, useState } from 'react'

/** True once the element is within a screen of the viewport. Used to fetch hidden photos before they are opened. */
export function useNear(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const watch = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setNear(true)
        watch.disconnect()
      },
      { rootMargin: '100% 0px' },
    )
    watch.observe(ref.current!)
    return () => watch.disconnect()
  }, [ref])
  return near
}
