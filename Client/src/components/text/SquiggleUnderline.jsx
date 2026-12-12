import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 15. SquiggleUnderline — animated SVG wavy underline (links, subheads).
 */
export function SquiggleUnderline({
  children,
  className = '',
  color = '#0AA5C9',
  triggerOnHover = false,
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(reduced || !triggerOnHover)

  useEffect(() => {
    if (reduced || triggerOnHover) return
    setDrawn(false)
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [reduced, triggerOnHover])

  return (
    <span
      ref={ref}
      onMouseEnter={() => triggerOnHover && !reduced && setDrawn(true)}
      onMouseLeave={() => triggerOnHover && !reduced && setDrawn(false)}
      className={`fx-squiggle ${className}`}
    >
      {children}
      <svg
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
        className="fx-squiggle__svg"
        aria-hidden="true"
      >
        <path
          d="M 2 7 Q 15 2, 30 7 T 60 7 T 90 7 T 118 7"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="140"
          strokeDashoffset={reduced || drawn ? '0' : '140'}
          style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
    </span>
  )
}
