/**
 * 17. TextMask — water ripple / image texture visible through large display typography.
 */
export function TextMask({
  children,
  as: Tag = 'span',
  textureUrl = '/images/water-ripple-texture.svg',
  className = '',
}) {
  return (
    <Tag
      className={`fx-text-mask ${className}`}
      style={{
        backgroundImage: `url("${textureUrl}")`,
      }}
    >
      {children}
    </Tag>
  )
}
