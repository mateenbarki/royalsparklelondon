import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/site'
import VideoPlayer from '../components/VideoPlayer'
import { ArrowRightIcon, InstagramIcon, WhatsAppIcon } from '../components/Icons'

export default function Hero() {
  return (
    <section className="relative bg-navy-deep text-white">
      <div className="grid lg:min-h-screen lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative flex flex-col justify-center px-5 pb-14 pt-28 sm:px-8 md:px-12 lg:px-16 lg:py-36 xl:px-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/25 to-transparent lg:block"
          />

          <p className="eyebrow flex items-center gap-3 text-gold/90">
            <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
            Residential &amp; Commercial Cleaning
          </p>

          <h1 className="display mt-7 text-white">
            A Cleaner Home.
            <span className="mt-1 block italic text-gold-light">A Royal Standard.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-white/65">
            Experience professional residential and commercial cleaning services with Royal Sparkle
            London. We bring care, attention to detail and a fresh perspective to every space.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/contact" className="btn btn-gold group">
              Get a free quote
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link to="/services" className="btn btn-outline-light">
              Explore our services
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[0.72rem] uppercase tracking-[0.18em] text-white/45">
            <span>London</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/60" />
            <span>Homes &amp; businesses</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/60" />
            <a
              href="https://www.instagram.com/royalsparklelondon/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white/80"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              @royalsparklelondon
            </a>
          </div>
        </div>

        <div className="relative min-h-[62vh] overflow-hidden lg:min-h-full">
          <VideoPlayer
            mode="ambient"
            src="/media/transformation.mp4"
            poster="/media/poster-transformation.jpg"
            label="A London apartment after a detailed clean"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-deep/70 via-navy-deep/10 to-transparent lg:from-navy-deep/50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep/85 to-transparent"
          />

          <div className="absolute bottom-6 left-5 right-5 flex flex-wrap items-end justify-between gap-4 md:bottom-8 md:left-8 md:right-8">
            <p className="max-w-[16rem] font-serif text-lg italic leading-snug text-white/85">
              Real homes. Real results. Filmed on the day we cleaned.
            </p>
            <a
              href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a cleaning.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-navy-deep/50 px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
              Chat with us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
