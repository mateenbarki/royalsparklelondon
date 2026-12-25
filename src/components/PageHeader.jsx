export default function PageHeader({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep pb-14 pt-32 text-white md:pb-20 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full border border-gold/10"
      />
      <div className="shell relative">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="eyebrow text-gold">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold/60 align-middle" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="display mt-6 text-white">{title}</h1>
          {text && <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-white/65">{text}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
