import { BuildingsIcon, ClockIcon, DetailIcon, SparkleIcon } from '../components/Icons'

const items = [
  { label: 'Residential & Commercial', icon: BuildingsIcon },
  { label: 'Attention to Detail', icon: DetailIcon },
  { label: 'Safe Cleaning Approach', icon: SparkleIcon },
  { label: 'Fast & Affordable', icon: ClockIcon },
]

export default function TrustStrip() {
  return (
    <section aria-label="What we offer" className="border-b border-navy/10 bg-ivory">
      <div className="shell">
        <ul className="grid grid-cols-2 divide-navy/10 md:grid-cols-4 md:divide-x">
          {items.map(({ label, icon: Icon }, index) => (
            <li
              key={label}
              className={`flex items-center gap-3 py-6 md:justify-center md:px-4 md:py-8 ${
                index < 2 ? 'border-b border-navy/10 md:border-b-0' : ''
              } ${index % 2 === 1 ? 'border-l border-navy/10 pl-4 md:border-l-0 md:pl-4' : ''}`}
            >
              <Icon className="h-5 w-5 shrink-0 text-gold" />
              <span className="text-[0.7rem] font-medium uppercase leading-relaxed tracking-[0.14em] text-navy/70">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
