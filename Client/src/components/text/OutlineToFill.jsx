import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 12. OutlineToFill — stroke-only text smoothly fills with color on scroll (step numbers, footer brand).
 */
export function OutlineToFill({
  text = '',
  className = '',
  strokeColor = '#0AA5C9',
  fillColor = '#0AA5C9',
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [filled, setFilled] = useState(reduced)

  useEffect(() => {
    if (reduced) {
      setFilled(true)
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true)
          obs.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [reduced])

  return (
    <span
      ref={ref}
      className={`fx-outline-fill select-none ${className}`}
      style={{ WebkitTextStroke: `1.5px ${strokeColor}` }}
      aria-label={text}
    >
      <span aria-hidden="true">{text}</span>
      <span
        aria-hidden="true"
        className="fx-outline-fill__fill transition-[width] duration-1000 ease-out"
        style={{
          color: fillColor,
          width: filled ? '100%' : '0%',
        }}
      >
        {text}
      </span>
    </span>
  )
}
