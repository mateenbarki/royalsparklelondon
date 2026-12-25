import { Link } from 'react-router-dom'
import usePageMeta from '../lib/usePageMeta'
import { whatsappLink } from '../data/site'
import { ArrowRightIcon, WhatsAppIcon } from '../components/Icons'

export default function NotFound() {
  usePageMeta(
    'Page not found | Royal Sparkle London',
    'The page you were looking for could not be found. Return to the Royal Sparkle London homepage.',
  )

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-navy-deep pb-20 pt-32 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-20 h-[520px] w-[520px] rounded-full border border-gold/10"
      />
      <div className="shell relative">
        <p className="eyebrow text-gold">Error 404</p>
        <h1 className="display mt-6 max-w-2xl text-white">
          This page isn't
          <span className="block italic text-gold-light">on our list.</span>
        </h1>
        <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-white/65">
          The page you were looking for has moved or never existed. Let's get you back to somewhere
          spotless.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link to="/" className="btn btn-gold group">
            Back to the homepage
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
          <a
            href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a cleaning.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
