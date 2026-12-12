import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 8. MarkerHighlight — hand-drawn marker swipe behind key words in --color-sun.
 */
export function MarkerHighlight({ children, className = '' }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [active, setActive] = useState(reduced)

  useEffect(() => {
    if (reduced) {
      setActive(true)
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true)
          obs.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [reduced])

  return (
    <span ref={ref} className={`fx-marker-highlight ${className}`}>
      <span
        aria-hidden="true"
        className="fx-marker-highlight__swipe transition-transform duration-700 ease-out"
        style={{ transform: active ? 'scaleX(1)' : 'scaleX(0)' }}
      />
      {children}
    </span>
  )
}
