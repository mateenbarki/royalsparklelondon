import { Link } from 'react-router-dom'
import { site } from '../data/site'

/**
 * The official Royal Sparkle logo, used unmodified, paired with a typeset
 * wordmark so the brand stays legible at navigation size.
 */
export default function Logo({ tone = 'light', className = '', showWordmark = true }) {
  const isLight = tone === 'light'

  return (
    <Link
      to="/"
      aria-label="Royal Sparkle London — home"
      className={`group flex items-center gap-3 ${className}`}
    >
      <img
        src={site.logo}
        alt=""
        width="48"
        height="48"
        className={`h-11 w-11 shrink-0 rounded-[3px] object-cover ${
          isLight ? 'ring-1 ring-white/15' : 'ring-1 ring-navy/10'
        }`}
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-sans text-[0.72rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300 sm:text-[0.78rem] ${
              isLight ? 'text-white' : 'text-navy'
            }`}
          >
            Royal Sparkle
          </span>
          <span className="mt-1.5 text-[0.55rem] font-medium uppercase tracking-[0.42em] text-gold">
            London
          </span>
        </span>
      )}
    </Link>
  )
}
