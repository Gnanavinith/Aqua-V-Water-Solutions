import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const FLAP_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:–-+.'

/**
 * 1. SplitFlap — airport-board flip animation per character (hours, stats labels).
 */
export function SplitFlap({ text = '', className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(text)
  const [flippingIdx, setFlippingIdx] = useState(-1)
  const elRef = useRef(null)
  const triggered = useRef(false)

  useEffect(() => {
    if (reduced) {
      setDisplay(text)
      return
    }
    const node = elRef.current
    if (!node) return

    let timerIds = []
    const startFlip = () => {
      if (triggered.current) return
      triggered.current = true
      const target = text.split('')
      target.forEach((ch, idx) => {
        if (ch === ' ') return
        let step = 0
        const maxSteps = 5 + (idx % 4)
        const timeout = setTimeout(() => {
          const interval = setInterval(() => {
            step += 1
            setFlippingIdx(idx)
            setDisplay((prev) => {
              const arr = prev.padEnd(target.length, ' ').split('')
              arr[idx] =
                step >= maxSteps
                  ? ch
                  : FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)]
              return arr.join('')
            })
            if (step >= maxSteps) {
              clearInterval(interval)
              setFlippingIdx(-1)
            }
          }, 48)
          timerIds.push(interval)
        }, delay + idx * 45)
        timerIds.push(timeout)
      })
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startFlip()
          obs.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(node)
    return () => {
      obs.disconnect()
      timerIds.forEach((id) => {
        clearTimeout(id)
        clearInterval(id)
      })
    }
  }, [text, delay, reduced])

  useEffect(() => {
    if (reduced || triggered.current) {
      setDisplay(text)
    }
  }, [text, reduced])

  return (
    <span ref={elRef} className={`fx-split-flap ${className}`} aria-label={text}>
      {display.split('').map((char, idx) =>
        char === ' ' ? (
          <span key={idx} className="w-[0.35em]" aria-hidden="true" />
        ) : (
          <span
            key={idx}
            aria-hidden="true"
            className="fx-split-flap__cell transition-transform duration-150"
            style={{
              transform: flippingIdx === idx ? 'rotateX(32deg)' : 'rotateX(0deg)',
            }}
          >
            {char}
          </span>
        )
      )}
    </span>
  )
}
