import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 9. CountUp — numbers smoothly count up when scrolled into view (stats strip).
 */
export function CountUp({
  end = 100,
  start = 0,
  duration = 1400,
  suffix = '',
  prefix = '',
  className = '',
}) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(reduced ? end : start)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    if (reduced) {
      setValue(end)
      return
    }
    const node = ref.current
    if (!node) return

    let frameId
    const animate = () => {
      if (done.current) return
      done.current = true
      const t0 = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - t0) / duration)
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - p, 3)
        setValue(Math.round(start + (end - start) * eased))
        if (p < 1) {
          frameId = requestAnimationFrame(step)
        } else {
          setValue(end)
        }
      }
      frameId = requestAnimationFrame(step)
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animate()
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(node)
    return () => {
      obs.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [end, start, duration, reduced])

  return (
    <span ref={ref} className={`fx-count-up ${className}`}>
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}
