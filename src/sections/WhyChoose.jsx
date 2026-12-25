import { values } from '../data/site'
import { valueIcons } from '../components/Icons'
import Reveal from '../components/Reveal'

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full border border-gold/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 h-[260px] w-[260px] rounded-full border border-gold/10"
      />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-gold">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold/60 align-middle" aria-hidden="true" />
              Our standard
            </p>
            <h2 className="display-sm mt-5 text-white">
              Why Choose
              <span className="block italic text-gold-light">Royal Sparkle?</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[1rem] leading-relaxed text-white/60">
              These are the values behind every visit — not promises we print on a badge, but the way we
              approach each space we are trusted with.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[3px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = valueIcons[value.icon]
            return (
              <Reveal key={value.title} delay={index * 90} className="bg-navy-deep">
                <div className="h-full p-7 md:p-8">
                  <Icon className="h-7 w-7 text-gold" />
                  <h3 className="mt-6 font-serif text-[1.55rem] leading-tight text-white">{value.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-white/55">{value.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
