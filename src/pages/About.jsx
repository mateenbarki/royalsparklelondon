import { Link } from 'react-router-dom'
import { site, whatsappLink } from '../data/site'
import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import WhyChoose from '../sections/WhyChoose'
import { ArrowRightIcon } from '../components/Icons'

export default function About() {
  usePageMeta(
    'About Royal Sparkle London | Residential & Commercial Cleaning',
    'Royal Sparkle London provides residential and commercial cleaning with a focus on attention to detail, reliability and affordability.',
  )

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Care in Every Clean. Pride in Every Detail."
        text="A London cleaning service built around the details — for homes and for businesses."
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <Reveal className="lg:col-span-7">
              <div className="space-y-5 text-[1.04rem] leading-relaxed text-ink/75">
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
                <p className="text-ink/60">
                  Our work is shared openly on Instagram, and the photographs on this site are our own —
                  real homes, real kitchens and bathrooms, cleaned by us.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappLink('Hi Royal Sparkle London, I would like to talk about a cleaning.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold group"
                >
                  Talk to our team
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </a>
                <Link to="/our-work" className="btn btn-outline">
                  See our work
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="rounded-[3px] bg-navy-deep p-8 text-white">
                <img
                  src={site.logo}
                  alt="Royal Sparkle London logo"
                  width="220"
                  height="220"
                  className="mx-auto w-44"
                />
                <div className="mt-8 border-t border-white/10 pt-6 text-center">
                  <p className="font-serif text-2xl italic text-gold-light">{site.tagline}</p>
                  <p className="mt-3 text-[0.66rem] uppercase tracking-[0.26em] text-white/45">
                    Residential &amp; Commercial Cleaning
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {[
              {
                src: '/media/bedroom-white.jpg',
                alt: 'A guest bedroom with crisp white bedding after cleaning',
                label: 'Homes',
              },
              {
                src: '/media/bathroom-tiles.jpg',
                alt: 'A tiled bathroom with a polished bath and folded towel',
                label: 'Bathrooms',
              },
              {
                src: '/media/kitchen-cream.jpg',
                alt: 'A cream shaker kitchen with wiped worktops after cleaning',
                label: 'Kitchens',
              },
            ].map((image, index) => (
              <Reveal key={image.src} delay={index * 90}>
                <figure className="relative overflow-hidden rounded-[3px]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <figcaption className="absolute bottom-4 left-4 text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-white drop-shadow">
                    {image.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
    </>
  )
}
