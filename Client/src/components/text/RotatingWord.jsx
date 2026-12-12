import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 10. RotatingWord — inline vertical word carousel whose container smoothly
 * transitions its width to match the currently visible word.
 */
export function RotatingWord({
  words = ['Pure', 'Safe', 'Healthy', 'Fresh'],
  className = '',
  interval,
  intervalMs = 2400,
}) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [width, setWidth] = useState(null)
  const itemRefs = useRef([])
  const n = words.length
  const stepMs = interval ?? intervalMs

  // Rotate words
  useEffect(() => {
    if (reduced || n < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % n), stepMs)
    return () => clearInterval(id)
  }, [reduced, n, stepMs])

  // Reset when the language / word list changes
  useEffect(() => {
    setIndex(0)
  }, [words])

  const activeIdx = n > 0 ? index % n : 0

  // Measure width of the CURRENT word only
  const measure = () => {
    const el = itemRefs.current[activeIdx]
    if (el) setWidth(Math.ceil(el.getBoundingClientRect().width))
  }

  useLayoutEffect(measure, [activeIdx, words])

  // Re-measure after webfonts load and on viewport resize
  useEffect(() => {
    let active = true
    document.fonts?.ready.then(() => {
      if (active) measure()
    })
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      active = false
      window.removeEventListener('resize', measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, words])

  return (
    <span
      className={`fx-rotating-word ${className}`}
      style={{
        width: width ?? 'auto',
        transition: reduced ? 'none' : 'width 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <span className="sr-only">{words[activeIdx]}</span>
      <span aria-hidden="true" className="fx-rw-stack">
        {words.map((word, i) => {
          const pos = (i - activeIdx + n) % n // 0 = active
          const isActive = pos === 0
          const isLeaving = pos === n - 1 && n > 1 // word that just left above
          const y = isActive ? '0%' : isLeaving ? '-115%' : '115%'

          return (
            <span
              key={`${word}-${i}`}
              ref={(el) => {
                itemRefs.current[i] = el
              }}
              className="fx-rw-item"
              style={{
                transform: `translateY(${y})`,
                opacity: isActive ? 1 : 0,
                transition:
                  !reduced && (isActive || isLeaving)
                    ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease'
                    : 'none',
              }}
            >
              {word}
            </span>
          )
        })}
      </span>
    </span>
  )
}
