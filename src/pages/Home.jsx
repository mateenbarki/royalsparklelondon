import usePageMeta from '../lib/usePageMeta'
import Hero from '../sections/Hero'
import TrustStrip from '../sections/TrustStrip'
import ServicesPreview from '../sections/ServicesPreview'
import FeaturedDetail from '../sections/FeaturedDetail'
import WorkPreview from '../sections/WorkPreview'
import AboutTeaser from '../sections/AboutTeaser'
import WhyChoose from '../sections/WhyChoose'
import DifferenceSection from '../sections/DifferenceSection'
import HowItWorks from '../sections/HowItWorks'
import ServiceArea from '../sections/ServiceArea'
import FaqSection from '../sections/FaqSection'
import ContactSection from '../sections/ContactSection'

export default function Home() {
  usePageMeta(
    'Royal Sparkle London | Residential & Commercial Cleaning',
    'Discover Royal Sparkle London for residential and commercial cleaning services. Get in touch to discuss your cleaning requirements.',
  )

  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesPreview />
      <FeaturedDetail />
      <WorkPreview />
      <AboutTeaser />
      <WhyChoose />
      <DifferenceSection />
      <HowItWorks />
      <ServiceArea />
      <FaqSection />
      <ContactSection />
    </>
  )
}
