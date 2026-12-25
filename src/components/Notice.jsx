export default function Notice({ title = 'Requires confirmation', children }) {
  return (
    <aside className="my-8 rounded-[3px] border border-gold/50 bg-gold/8 p-5 md:p-6">
      <p className="eyebrow text-navy/60">{title}</p>
      <div className="mt-3 space-y-2 text-[0.9rem] leading-relaxed text-ink/75">{children}</div>
    </aside>
  )
}
