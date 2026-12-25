import { Link } from 'react-router-dom'
import { site } from '../data/site'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/Icons'

export default function AboutTeaser() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <img
                src="/media/bedroom-grey.jpg"
                alt="A bedroom with a made bed, rolled towels and dusted bedside tables"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[3px] object-cover"
              />
              <div className="absolute -bottom-6 -right-2 hidden w-40 rounded-[3px] bg-navy-deep p-4 shadow-[0_24px_60px_-30px_rgba(10,20,45,0.8)] sm:block lg:-right-6">
                <img src={site.logo} alt="Royal Sparkle London" width="120" height="120" className="w-full" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <p className="eyebrow text-navy/45">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold align-middle" aria-hidden="true" />
              About Royal Sparkle
            </p>
            <h2 className="display-sm mt-5 text-navy">
              Care in Every Clean.
              <span className="block italic text-navy/80">Pride in Every Detail.</span>
            </h2>

            <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-ink/70">
              <p>
                At Royal Sparkle London, we believe every space deserves to feel fresh, clean and
                welcoming.
              </p>
              <p>
                We provide residential and commercial cleaning services with a focus on attention to
                detail, reliability and affordability.
              </p>
              <p>
                Whether it's a home or a business environment, our aim is simple: deliver a cleaning
                experience you can feel good about.
              </p>
            </div>

            <Link to="/about" className="link-underline mt-8 text-navy">
              More about us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
