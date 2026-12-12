import { useEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 6. WordStagger — words fade and slide in one by one on scroll (About heading).
 */
export function WordStagger({ text = '', as: Tag = 'h2', className = '', stagger = 0.06 }) {
  const reduced = useReducedMotion()
  const containerRef = useRef(null)
  const words = text.split(' ')

  useEffect(() => {
    if (reduced || !containerRef.current) return
    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const els = containerRef.current.querySelectorAll('.fx-word-stagger__word')
      gsap.from(els, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [text, stagger, reduced])

  return (
    <Tag ref={containerRef} className={`fx-word-stagger ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="fx-word-stagger__word mr-[0.26em]">
          {word}
        </span>
      ))}
    </Tag>
  )
}
