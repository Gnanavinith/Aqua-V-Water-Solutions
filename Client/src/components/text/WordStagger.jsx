import { useLayoutEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 6. WordStagger — words fade and slide in one by one on reveal (inherits heading typography).
 */
export function WordStagger({
  text = '',
  as: Tag = 'h2',
  className = '',
  stagger = 0.05,
  ...rest
}) {
  const reduced = useReducedMotion()
  const containerRef = useRef(null)
  const words = text.split(' ')

  useLayoutEffect(() => {
    if (reduced || !containerRef.current) return
    const node = containerRef.current
    const { gsap } = ensureGsapPlugins()
    let obs

    const ctx = gsap.context(() => {
      const els = node.querySelectorAll('.fx-word-stagger__word')
      gsap.set(els, { y: 18, opacity: 0 })

      obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            gsap.to(els, {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            })
            obs.disconnect()
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      )
      obs.observe(node)
    }, containerRef)

    return () => {
      if (obs) obs.disconnect()
      ctx.revert()
    }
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
