import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 2. Typewriter — typing effect with blinking cursor (hero sub line).
 */
export function Typewriter({
  text = '',
  speed = 32,
  startDelay = 250,
  className = '',
  showCursor = true,
}) {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(reduced ? text.length : 0)

  useEffect(() => {
    if (reduced) {
      setCount(text.length)
      return
    }
    setCount(0)
    let intervalId
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((c) => {
          if (c + 1 >= text.length) {
            clearInterval(intervalId)
            return text.length
          }
          return c + 1
        })
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(timeoutId)
      if (intervalId) clearInterval(intervalId)
    }
  }, [text, speed, startDelay, reduced])

  return (
    <span className={`fx-typewriter ${className}`}>
      <span>{reduced ? text : text.slice(0, count)}</span>
      {showCursor && !reduced && <span className="fx-typewriter__cursor" aria-hidden="true" />}
    </span>
  )
}
