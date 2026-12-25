import { Link } from 'react-router-dom'
import { gallery, whatsappLink } from '../data/site'
import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import WorkGallery from '../components/WorkGallery'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/Icons'

export default function Work() {
  usePageMeta(
    'Our Work | Royal Sparkle London Cleaning',
    'Real homes, kitchens and bathrooms cleaned by Royal Sparkle London, including footage from our cleaning days.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Real Spaces. Real Results."
        text="Every photograph and clip on this page is our own work — the homes, kitchens and bathrooms we clean across London."
      />

      <section className="bg-ivory py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <WorkGallery items={gallery} />
          </Reveal>

          <Reveal delay={100} className="mt-14 grid gap-6 border-t border-navy/10 pt-10 md:grid-cols-2 md:items-center">
            <p className="max-w-md text-[0.96rem] leading-relaxed text-ink/60">
              These are the spaces we were trusted with. More of our work, and the process behind it, is
              shared on Instagram as we go.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <a
                href={whatsappLink('Hi Royal Sparkle London, I have seen your work and would like a quote.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold group"
              >
                Ask about your space
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <Link to="/contact" className="btn btn-outline">
                Request a free quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
