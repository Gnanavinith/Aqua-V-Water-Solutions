import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 18. StrikeReplace — old word gets struck through, new pure word replaces it.
 */
export function StrikeReplace({
  oldText = 'Hard water',
  newText = 'Pure water',
  className = '',
}) {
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
    <span ref={ref} className={`fx-strike-replace ${className}`}>
      <span className="fx-strike-replace__old opacity-80">
        {oldText}
        <span
          aria-hidden="true"
          className="fx-strike-replace__line transition-transform duration-500 ease-out"
          style={{ transform: active ? 'scaleX(1)' : 'scaleX(0)' }}
        />
      </span>
      <span aria-hidden="true" className="text-coral/70 text-sm">
        ✕
      </span>
      <span
        className="text-aqua font-semibold transition-all duration-500 delay-200"
        style={{
          opacity: active ? 1 : 0.25,
          transform: active ? 'translateY(0)' : 'translateY(6px)',
        }}
      >
        {newText}
      </span>
    </span>
  )
}
