import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/site'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/Icons'

export default function ServiceArea() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
      />

      <div className="shell relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow text-gold">Service area</p>
            <h2 className="display-sm mt-5 text-white">
              Royal Sparkle
              <span className="block italic text-gold-light">Across London.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-white/65">
              Looking for professional residential or commercial cleaning? Get in touch with Royal
              Sparkle London to discuss your location and requirements.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink('Hi Royal Sparkle London, could you let me know if you cover my area?')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold group"
              >
                Check your area
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <Link to="/contact#quote" className="btn btn-outline-light">
                Send your details
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
