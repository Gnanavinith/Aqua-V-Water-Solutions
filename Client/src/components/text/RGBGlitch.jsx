import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 13. RGBGlitch — red/cyan split glitch on hover (CTA / 404).
 */
export function RGBGlitch({ text = '', children, className = '' }) {
  const reduced = useReducedMotion()
  const label = typeof children === 'string' ? children : text

  if (reduced) {
    return <span className={className}>{children || text}</span>
  }

  return (
    <span className={`fx-rgb-glitch ${className}`} data-text={label}>
      {children || text}
    </span>
  )
}
