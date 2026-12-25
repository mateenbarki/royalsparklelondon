import { Link } from 'react-router-dom'
import { steps } from '../data/site'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/Icons'

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-navy/45">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold align-middle" aria-hidden="true" />
            How it works
          </p>
          <h2 className="display-sm mt-5 text-navy">Getting Started Is Simple.</h2>
        </Reveal>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 110} className="relative">
              <div className="flex items-baseline gap-4 border-t border-navy/10 pt-6">
                <span className="font-serif text-[2.6rem] leading-none text-gold">{step.number}</span>
                <h3 className="font-serif text-[1.55rem] leading-tight text-navy">{step.title}</h3>
              </div>
              <p className="mt-4 max-w-xs text-[0.96rem] leading-relaxed text-ink/65">{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} className="mt-12">
          <Link to="/contact" className="link-underline text-navy">
            Start with a message
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
