export default function SectionHeading({
  eyebrow,
  title,
  text,
  tone = 'dark',
  align = 'left',
  className = '',
  titleClassName = '',
}) {
  const light = tone === 'light'

  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p className={`eyebrow ${light ? 'text-gold' : 'text-navy/45'}`}>
          <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold align-middle" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`display-sm mt-5 ${light ? 'text-white' : 'text-navy'} ${titleClassName}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-[1.02rem] leading-relaxed ${light ? 'text-white/65' : 'text-ink/70'}`}>
          {text}
        </p>
      )}
    </div>
  )
}
