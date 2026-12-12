import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 9. CountUp — numbers count up cleanly to the exact target when in view.
 */
export function CountUp({
  end = 100,
  start = 0,
  duration = 750,
  suffix = '',
  prefix = '',
  className = '',
}) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(reduced ? end : start)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node) return

    let frameId
    const animate = () => {
      if (done.current) return
      done.current = true
      const t0 = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - t0) / duration)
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
      { threshold: 0.15 }
    )
    obs.observe(node)
    return () => {
      obs.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [end, start, duration, reduced])

  const shown = reduced ? end : value

  return (
    <span ref={ref} className={`fx-count-up ${className}`}>
      {prefix}
      {shown.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}
