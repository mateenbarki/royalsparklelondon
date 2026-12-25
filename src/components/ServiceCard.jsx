import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/site'
import { ArrowUpRightIcon, WhatsAppIcon } from './Icons'

export default function ServiceCard({ service, index = 0 }) {
  const isNavy = service.theme === 'navy'

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[3px] ${
        isNavy ? 'bg-navy-deep text-white' : 'bg-white ring-1 ring-navy/8'
      }`}
    >
      {service.image ? (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/45 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/80">
            0{index + 1}
          </span>
        </div>
      ) : (
        <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden p-7">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'linear-gradient(135deg, transparent 0 48%, #D6B65D 48% 48.4%, transparent 48.4% 100%)',
              backgroundSize: '26px 26px',
            }}
          />
          <span className="relative text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-gold">
            0{index + 1}
          </span>
          <div className="relative">
            <p className="font-serif text-[2.6rem] leading-none text-gold/90">R&amp;C</p>
            <p className="mt-3 max-w-[13rem] text-[0.7rem] uppercase leading-relaxed tracking-[0.22em] text-white/55">
              Homes and business spaces across London
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className={`font-serif text-2xl ${isNavy ? 'text-white' : 'text-navy'}`}>
          {service.title}
        </h3>
        <p
          className={`mt-3 flex-1 text-[0.94rem] leading-relaxed ${
            isNavy ? 'text-white/65' : 'text-ink/70'
          }`}
        >
          {service.summary}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <a
            href={whatsappLink(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
              isNavy ? 'text-gold hover:text-gold-light' : 'text-navy hover:text-navy/60'
            }`}
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
            Enquire now
          </a>
          <Link
            to="/services"
            aria-label={`Read more about ${service.title}`}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${
              isNavy
                ? 'border-white/20 text-white/70 hover:border-gold hover:text-gold'
                : 'border-navy/15 text-navy/60 hover:border-gold hover:text-gold'
            }`}
          >
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
