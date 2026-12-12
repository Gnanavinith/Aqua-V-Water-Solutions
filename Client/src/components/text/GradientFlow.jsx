/**
 * 5. GradientFlow — animated water-gradient fill moving continuously across text ("Aqua V").
 */
export function GradientFlow({ children, className = '', as: Tag = 'span' }) {
  return <Tag className={`fx-gradient-flow ${className}`}>{children}</Tag>
}
