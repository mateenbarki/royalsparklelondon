import { site, whatsappLink } from '../data/site'
import QuoteForm from '../components/QuoteForm'
import Reveal from '../components/Reveal'
import { InstagramIcon, WhatsAppIcon } from '../components/Icons'

export default function ContactSection() {
  return (
    <section id="quote" className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full border border-gold/10"
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-gold">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold/60 align-middle" aria-hidden="true" />
              Free quote
            </p>
            <h2 className="display-sm mt-5 text-white">
              Let's Make Your
              <span className="block italic text-gold-light">Space Sparkle.</span>
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-white/65">
              Tell us what you need and let Royal Sparkle help you take the next step towards a cleaner
              space.
            </p>

            <a
              href={whatsappLink('Hi Royal Sparkle London, I would like a free quote for a cleaning.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-[2px] bg-[#25D366] px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#062b16] transition-colors duration-300 hover:bg-[#2ee174]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat with us on WhatsApp
            </a>

            <div className="mt-10 space-y-4 border-t border-white/10 pt-8 text-[0.9rem]">
              <p className="text-white/45">
                WhatsApp is the quickest way to reach us. You can also follow our latest work on Instagram.
              </p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                {site.instagramHandle}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.62rem] uppercase tracking-[0.18em] text-white/35">
              <span>Residential</span>
              <span aria-hidden="true">·</span>
              <span>Commercial</span>
              <span aria-hidden="true">·</span>
              <span>London</span>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <QuoteForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
