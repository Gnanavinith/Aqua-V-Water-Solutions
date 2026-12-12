import { useLayoutEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 11. ScrollReveal — paragraph opacity and blur reveal word by word on scroll.
 * Guaranteed to settle to opacity: 1 even inside lazy Suspense sections.
 */
export function ScrollReveal({ text = '', className = '', as: Tag = 'p', ...rest }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const words = text.split(' ')

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const node = ref.current
    const { gsap } = ensureGsapPlugins()
    let obs

    const ctx = gsap.context(() => {
      const els = node.querySelectorAll('.fx-scroll-reveal__word')
      gsap.set(els, { opacity: 0.35, filter: 'blur(2px)' })

      obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            gsap.to(els, {
              opacity: 1,
              filter: 'blur(0px)',
              stagger: 0.02,
              duration: 0.45,
              ease: 'power2.out',
              clearProps: 'opacity,filter',
            })
            obs.disconnect()
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      )
      obs.observe(node)
    }, ref)

    return () => {
      if (obs) obs.disconnect()
      ctx.revert()
    }
  }, [text, reduced])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="fx-scroll-reveal__word mr-[0.26em]">
          {word}
        </span>
      ))}
    </Tag>
  )
}
