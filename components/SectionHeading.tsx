interface SectionHeadingProps {
  title: string
  subtitle?: string
  description?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  centered = true,
  className = ''
}: SectionHeadingProps) {
  const textAlign = centered ? 'text-center' : 'text-left'
  const maxWidth = centered ? 'max-w-4xl mx-auto' : 'max-w-3xl'

  return (
    <div className={`${textAlign} ${maxWidth} ${className}`}>
      {subtitle && (
        <p className="text-brand-secondary font-medium mb-3 text-lg">
          {subtitle}
        </p>
      )}
      <h2 className="text-heading text-3xl lg:text-4xl xl:text-5xl mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-body text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}