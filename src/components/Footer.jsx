import { Link } from 'react-router-dom'
import { navigation, site, whatsappLink } from '../data/site'
import { InstagramIcon, WhatsAppIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <img
        src={site.logo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[560px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] md:w-[720px]"
      />

      <div className="relative border-t border-gold/25">
        <div className="shell py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={site.logo}
                  alt="Royal Sparkle London"
                  width="56"
                  height="56"
                  className="h-14 w-14 rounded-[3px] object-cover ring-1 ring-white/15"
                />
                <div className="leading-none">
                  <p className="font-sans text-sm font-semibold uppercase tracking-[0.26em]">Royal Sparkle</p>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-[0.42em] text-gold">London</p>
                </div>
              </div>

              <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
                Professional residential and commercial cleaning services. A cleaner space, a royal standard.
              </p>

              <p className="mt-6 font-serif text-xl italic text-gold/90">{site.supportTagline}</p>
            </div>

            <div className="lg:col-span-3">
              <h2 className="eyebrow text-gold">Explore</h2>
              <ul className="mt-5 space-y-3 text-[0.92rem]">
                {navigation.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-white/70 transition-colors duration-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h2 className="eyebrow text-gold">Get in touch</h2>
              <ul className="mt-5 space-y-3 text-[0.92rem]">
                <li>
                  <a
                    href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a cleaning.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    {site.instagramHandle}
                  </a>
                </li>
              </ul>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 border-b border-gold/50 pb-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:border-gold hover:text-gold-light"
              >
                Request a free quote
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[0.72rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Royal Sparkle London. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/privacy-policy" className="transition-colors hover:text-white/80">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-white/80">
                Terms &amp; Conditions
              </Link>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white/80"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
