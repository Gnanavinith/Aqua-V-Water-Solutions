import { useState } from 'react'

/**
 * ResponsiveImage — explicit dimensions, responsive srcset, lazy loading, and soft blurred placeholder.
 */
export function ResponsiveImage({
  basePath,
  alt,
  width = 1280,
  height = 960,
  sizes = '(max-width: 768px) 100vw, 50vw',
  eager = false,
  fill = false,
  className = '',
  imgClassName = '',
  imgStyle,
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-deep/15 via-aqua/15 to-mint/20 ${
        fill ? 'w-full h-full' : ''
      } ${className}`}
      style={fill ? undefined : { aspectRatio: `${width} / ${height}` }}
    >
      <img
        src={`${basePath}-1280.jpg`}
        srcSet={`${basePath}-640.jpg 640w, ${basePath}-1280.jpg 1280w`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        style={imgStyle}
        className={`w-full h-full object-cover transition-[opacity,filter] duration-500 ${
          loaded ? 'opacity-100 blur-0' : 'opacity-90 blur-sm'
        } ${imgClassName}`}
      />
    </div>
  )
}
