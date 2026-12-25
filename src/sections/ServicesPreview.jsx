import { Link } from 'react-router-dom'
import { services } from '../data/site'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/Icons'

export default function ServicesPreview() {
  return (
    <section id="services" className="bg-ivory py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our services"
              title="Cleaning That Makes a Difference."
              text="From everyday spaces to demanding cleaning requirements, Royal Sparkle is here to help keep your environment looking its best."
            />
          </Reveal>
          <Reveal delay={120} className="shrink-0">
            <Link to="/services" className="link-underline text-navy">
              All services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2">
          {services.slice(0, 2).map((service, index) => (
            <Reveal key={service.slug} delay={index * 90}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {services.slice(2).map((service, index) => (
            <Reveal key={service.slug} delay={index * 90}>
              <ServiceCard service={service} index={index + 2} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
