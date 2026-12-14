import { useLayoutEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 6. WordStagger — words fade and slide in one by one via GSAP ScrollTrigger.
 */
export function WordStagger({
  text = '',
  as: Tag = 'h2',
  className = '',
  stagger = 0.055,
  ...rest
}) {
  const reduced = useReducedMotion()
  const containerRef = useRef(null)
  const words = text.split(' ')

  useLayoutEffect(() => {
    if (reduced || !containerRef.current) return
    const node = containerRef.current
    const { gsap, ScrollTrigger } = ensureGsapPlugins()

    const ctx = gsap.context(() => {
      const els = node.querySelectorAll('.fx-word-stagger__word')
      gsap.fromTo(
        els,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: node,
            start: 'top 84%',
            once: true,
          },
        }
      )
    }, containerRef)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [text, stagger, reduced])

  return (
    <Tag ref={containerRef} className={`fx-word-stagger ${className}`} {...rest}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="fx-word-stagger__word mr-[0.26em]">
          {word}
        </span>
      ))}
    </Tag>
  )
}
