import { useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 16. Extrude3D — layered 3D text-shadow / translateZ extrusion reacting to pointer movement.
 */
export function Extrude3D({ children, className = '', depthColor = '#0B4F8A' }) {
  const reduced = useReducedMotion()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setTilt({ x: nx, y: ny })
  }

  const reset = () => setTilt({ x: 0, y: 0 })

  const sx = reduced ? 1 : 1.5 - tilt.x * 2.5
  const sy = reduced ? 1.5 : 1.5 - tilt.y * 2.5

  const shadow = reduced
    ? `1px 1px 0 ${depthColor}, 2px 2px 0 rgba(4,32,47,0.35)`
    : `
      ${sx * 0.6}px ${sy * 0.6}px 0 ${depthColor},
      ${sx * 1.2}px ${sy * 1.2}px 0 ${depthColor},
      ${sx * 1.8}px ${sy * 1.8}px 0 rgba(4, 32, 47, 0.55),
      ${sx * 2.6}px ${sy * 2.6}px 14px rgba(10, 165, 201, 0.32)
    `

  return (
    <span
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`fx-extrude-3d ${className}`}
      style={{
        textShadow: shadow,
        transform: reduced
          ? 'none'
          : `perspective(600px) rotateX(${-tilt.y * 6}deg) rotateY(${tilt.x * 8}deg)`,
      }}
    >
      {children}
    </span>
  )
}
