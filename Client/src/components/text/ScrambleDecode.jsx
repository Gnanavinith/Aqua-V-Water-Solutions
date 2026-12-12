import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+'

/**
 * 3. ScrambleDecode — random glyphs resolve into target text (section tags, tagline).
 */
export function ScrambleDecode({ text = '', className = '', duration = 700 }) {
  const reduced = useReducedMotion()
  const [output, setOutput] = useState(text)
  const elRef = useRef(null)
  const hasPlayed = useRef(false)

  useEffect(() => {
    if (reduced) {
      setOutput(text)
      return
    }
    const node = elRef.current
    if (!node) return

    let frameId
    const play = () => {
      if (hasPlayed.current) return
      hasPlayed.current = true
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration)
        const resolvedCount = Math.floor(progress * text.length)
        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' '
            if (idx < resolvedCount) return ch
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
        setOutput(next)
        if (progress < 1) {
          frameId = requestAnimationFrame(tick)
        } else {
          setOutput(text)
        }
      }
      frameId = requestAnimationFrame(tick)
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          play()
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    obs.observe(node)

    return () => {
      obs.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [text, duration, reduced])

  useEffect(() => {
    if (reduced || hasPlayed.current) setOutput(text)
  }, [text, reduced])

  return (
    <span ref={elRef} className={`fx-scramble ${className}`}>
      {output}
    </span>
  )
}
