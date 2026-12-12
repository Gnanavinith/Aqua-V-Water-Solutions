import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 18. StrikeReplace — old value gets 2px coral strike-through, new value renders in Gilda Display (--text-h3).
 */
export function StrikeReplace({
  oldText = 'Hard water',
  newText = 'Pure water',
  className = '',
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    if (reduced) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTriggered(true)
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [reduced])

  const active = reduced || triggered

  return (
    <span ref={ref} className={`fx-strike-replace ${className}`}>
      <span
        className="font-heading text-h3 text-[#C93B3B]"
        style={{
          textDecorationLine: active ? 'line-through' : 'none',
          textDecorationThickness: '2px',
          textDecorationColor: '#C93B3B',
        }}
      >
        {oldText}
      </span>
      <span aria-hidden="true" className="text-muted text-small">
        →
      </span>
      <span
        className="font-heading text-h3 text-teal transition-all duration-500 delay-150"
        style={{
          opacity: active ? 1 : 0.35,
          transform: active ? 'translateY(0)' : 'translateY(4px)',
        }}
      >
        {newText}
      </span>
    </span>
  )
}
