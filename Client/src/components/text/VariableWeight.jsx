import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 7. VariableWeight — font-weight shifts smoothly on scroll and hover (uses Inter variable font).
 */
export function VariableWeight({
  children,
  className = '',
  minWeight = 300,
  maxWeight = 800,
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [weight, setWeight] = useState(reduced ? 650 : minWeight)

  useEffect(() => {
    if (reduced || !ref.current) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWeight(maxWeight - 100)
        }
      },
      { threshold: 0.45 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [maxWeight, reduced])

  return (
    <span
      ref={ref}
      onMouseEnter={() => !reduced && setWeight(maxWeight)}
      onMouseLeave={() => !reduced && setWeight(maxWeight - 150)}
      style={{
        fontVariationSettings: `"wght" ${reduced ? 650 : weight}`,
      }}
      className={`fx-variable-weight cursor-default ${className}`}
    >
      {children}
    </span>
  )
}
