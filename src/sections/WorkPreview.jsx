import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/Icons'

export default function WorkPreview() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 border-t border-navy/10 pt-12 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow text-navy/45">Our work</p>
            <h2 className="display-sm mt-4 max-w-xl text-navy">
              A closer look at the spaces we look after.
            </h2>
          </Reveal>
          <Reveal delay={100} className="shrink-0">
            <Link to="/our-work" className="link-underline text-navy">
              View the gallery
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link
              to="/our-work"
              className="group relative block overflow-hidden rounded-[3px]"
              aria-label="View our work — a guest bedroom after cleaning"
            >
              <img
                src="/media/bedroom-white.jpg"
                alt="A guest bedroom with crisp white bedding, folded towels and a freshly vacuumed rug"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] lg:aspect-[16/11]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <span className="block text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-gold">
                  Bedrooms
                </span>
                <span className="mt-2 block font-serif text-xl text-white md:text-2xl">
                  A guest bedroom, reset and made ready
                </span>
              </span>
            </Link>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <Link
              to="/our-work"
              className="group relative block h-full overflow-hidden rounded-[3px]"
              aria-label="View our work — transformation of a home after a detailed clean"
            >
              <img
                src="/media/poster-transformation.jpg"
                alt="A London apartment living room after a detailed clean"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/10 to-transparent"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-navy-deep/35 text-white backdrop-blur-sm transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-deep">
                  <span className="ml-0.5 block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <span className="block text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-gold">
                  Cleaning process
                </span>
                <span className="mt-2 block font-serif text-xl text-white md:text-2xl">
                  The transformation of a home after a detailed clean
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
