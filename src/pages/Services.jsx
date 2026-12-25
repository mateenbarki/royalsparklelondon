import { Link } from 'react-router-dom'
import { services, site, whatsappLink } from '../data/site'
import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import HowItWorks from '../sections/HowItWorks'
import FaqSection from '../sections/FaqSection'
import { ArrowRightIcon, WhatsAppIcon } from '../components/Icons'

export default function Services() {
  usePageMeta(
    'Cleaning Services in London | Royal Sparkle London',
    'Residential, commercial, kitchen, bathroom and detailed cleaning services in London. Talk to Royal Sparkle London about your requirements.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Cleaning That Makes a Difference."
        text="From everyday spaces to demanding cleaning requirements, Royal Sparkle is here to help keep your environment looking its best."
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell space-y-16 md:space-y-24">
          {services.map((service, index) => {
            const reversed = index % 2 === 1
            return (
              <article key={service.slug} id={service.slug} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
                <Reveal className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  {service.image ? (
                    <figure className="relative overflow-hidden rounded-[3px]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </figure>
                  ) : (
                    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[3px] bg-navy-deep p-8">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-[0.12]"
                        style={{
                          backgroundImage:
                            'linear-gradient(135deg, transparent 0 48%, #D6B65D 48% 48.4%, transparent 48.4% 100%)',
                          backgroundSize: '28px 28px',
                        }}
                      />
                      <p className="relative text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-gold">
                        Commercial spaces
                      </p>
                      <div className="relative">
                        <img
                          src={site.logo}
                          alt="Royal Sparkle London"
                          width="140"
                          height="140"
                          loading="lazy"
                          className="w-32"
                        />
                        <p className="mt-6 max-w-xs font-serif text-2xl italic leading-snug text-white/85">
                          Offices and business environments, kept presentable.
                        </p>
                      </div>
                    </div>
                  )}
                </Reveal>

                <Reveal delay={100} className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="eyebrow text-navy/40">0{index + 1}</p>
                  <h2 className="display-sm mt-4 text-navy">{service.title}</h2>
                  <p className="mt-5 text-[1rem] leading-relaxed text-ink/70">{service.summary}</p>
                  <p className="mt-4 text-[0.96rem] leading-relaxed text-ink/60">{service.detail}</p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={whatsappLink(service.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold group"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Enquire now
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </a>
                    <Link to="/contact" className="btn btn-outline">
                      Request a quote
                    </Link>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </section>

      <HowItWorks />
      <FaqSection />
    </>
  )
}
