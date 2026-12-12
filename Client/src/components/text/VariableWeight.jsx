import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 7. VariableWeight — font-weight shifts smoothly on scroll and hover (Manrope variable axis).
 */
export function VariableWeight({
  children,
  className = '',
  minWeight = 400,
  maxWeight = 700,
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [weight, setWeight] = useState(reduced ? 600 : minWeight)

  useEffect(() => {
    if (reduced || !ref.current) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWeight(600)
          obs.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [reduced])

  return (
    <span
      ref={ref}
      onMouseEnter={() => !reduced && setWeight(maxWeight)}
      onMouseLeave={() => !reduced && setWeight(600)}
      style={{
        fontVariationSettings: `"wght" ${reduced ? 600 : weight}`,
        fontWeight: reduced ? 600 : weight,
      }}
      className={`fx-variable-weight cursor-default ${className}`}
    >
      {children}
    </span>
  )
}
