import { useLayoutEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 4. MaskRise — lines rise smoothly from an overflow-hidden mask.
 * Applies initial states via GSAP in useLayoutEffect and triggers via
 * IntersectionObserver so headings never stall invisible after Suspense mounts.
 */
export function MaskRise({
  children,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
  ...rest
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const node = ref.current
    const { gsap, SplitText } = ensureGsapPlugins()
    let split
    let obs

    const ctx = gsap.context(() => {
      try {
        split = new SplitText(node, { type: 'lines', linesClass: 'fx-mask-rise__line' })
        const targets = split.lines?.length ? split.lines : [node]

        targets.forEach((line) => {
          const inner = document.createElement('span')
          inner.className = 'fx-mask-rise__inner'
          while (line.firstChild) inner.appendChild(line.firstChild)
          line.appendChild(inner)
        })

        const inners = node.querySelectorAll('.fx-mask-rise__inner')
        gsap.set(inners, { yPercent: 110, opacity: 0 })

        const play = () => {
          gsap.to(inners, {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          })
        }

        if (immediate) {
          play()
        } else {
          obs = new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) {
                play()
                obs.disconnect()
              }
            },
            { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
          )
          obs.observe(node)
        }
      } catch {
        gsap.set(node, { clearProps: 'transform,opacity' })
      }
    }, ref)

    return () => {
      if (obs) obs.disconnect()
      ctx.revert()
      if (split && split.revert) split.revert()
    }
  }, [children, delay, immediate, reduced])

  return (
    <Tag ref={ref} className={`fx-mask-rise ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
