import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import ContactSection from '../sections/ContactSection'
import FaqSection from '../sections/FaqSection'
import { site, whatsappLink } from '../data/site'
import { InstagramIcon, WhatsAppIcon } from '../components/Icons'

export default function Contact() {
  usePageMeta(
    'Contact & Free Quotes | Royal Sparkle London',
    'Request a free cleaning quote from Royal Sparkle London, or message us on WhatsApp to discuss residential and commercial cleaning.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Talk About Your Space."
        text="Tell us what you need and we will come back to you to discuss the details, the cleaning and the next steps."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a cleaning.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[#25D366] text-[#062b16] hover:bg-[#2ee174]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat on WhatsApp
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
            <InstagramIcon className="h-4 w-4" />
            {site.instagramHandle}
          </a>
        </div>
      </PageHeader>

      <ContactSection />
      <FaqSection />
    </>
  )
}
