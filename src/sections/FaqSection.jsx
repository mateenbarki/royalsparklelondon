import Accordion from '../components/Accordion'
import Reveal from '../components/Reveal'
import { whatsappLink } from '../data/site'
import { ArrowRightIcon } from '../components/Icons'

export default function FaqSection() {
  return (
    <section id="faq" className="bg-ivory py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-navy/45">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold align-middle" aria-hidden="true" />
              Questions
            </p>
            <h2 className="display-sm mt-5 text-navy">
              A few things
              <span className="block italic text-navy/80">worth knowing.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-ink/65">
              If your question is not here, message us — we would rather talk it through than guess.
            </p>
            <a
              href={whatsappLink('Hi Royal Sparkle London, I have a question about your cleaning services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-6 text-navy"
            >
              Ask on WhatsApp
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <Accordion />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
