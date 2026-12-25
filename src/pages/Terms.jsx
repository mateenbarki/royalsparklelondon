import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import Notice from '../components/Notice'
import { site, whatsappLink } from '../data/site'

export default function Terms() {
  usePageMeta(
    'Terms & Conditions | Royal Sparkle London',
    'The terms that apply to using the Royal Sparkle London website, requesting a quote and arranging cleaning work.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        text="The basis on which this website is provided and enquiries are handled."
      />

      <section className="bg-ivory py-16 md:py-20">
        <div className="shell">
          <div className="prose-legal max-w-3xl">
            <p className="text-[0.8rem] uppercase tracking-[0.16em] text-ink/45">
              Last updated: 25 December 2026
            </p>

            <Notice title="Template — business terms to confirm">
              <p>
                This is a working template. The clauses marked below are placeholders for decisions only the
                business owner can make, and must be reviewed before the site is relied upon commercially.
              </p>
              <ul>
                <li>Payment methods, timing and deposits.</li>
                <li>Cancellation and rescheduling notice periods.</li>
                <li>Minimum booking length or call-out charges, if any.</li>
                <li>Whether the business holds public liability insurance.</li>
                <li>Any satisfaction or re-clean policy.</li>
                <li>Governing law confirmation for the trading entity.</li>
              </ul>
            </Notice>

            <h2>Using this website</h2>
            <p>
              This website is provided by Royal Sparkle London to describe our cleaning services and to let
              you get in touch. By using it, you agree to these terms.
            </p>
            <p>
              We aim to keep the content accurate and up to date, but the descriptions of services are
              general. The cleaning we agree with you in writing or in conversation is what applies.
            </p>

            <h2>Enquiries and quotes</h2>
            <p>
              Sending a quote request does not create a booking or a contract. A quote is prepared from the
              information you provide and may be adjusted once we understand the space, its condition or the
              work required.
            </p>
            <p>
              Quotes are discussed directly with you. No price shown or implied on this website is a fixed
              offer.
            </p>

            <h2>Bookings</h2>
            <p>
              A cleaning is arranged once the scope, date and any access arrangements have been agreed between
              us. Where a booking requires access to a property, you are responsible for providing safe and
              reasonable access.
            </p>
            <p>
              Cancellation and rescheduling terms, including any notice period or charge, are to be confirmed
              by the business owner and stated here before bookings are taken under these terms.
            </p>

            <h2>Payments</h2>
            <p>
              Payment terms, accepted methods and any deposit requirement are to be confirmed by the business
              owner and stated here. This website does not take payments.
            </p>

            <h2>Our work</h2>
            <p>
              We take care with every space we clean and treat surfaces and belongings with respect. Please
              tell us about delicate, damaged or unusual surfaces before the clean so we can take appropriate
              care. Any satisfaction or re-clean arrangement is to be confirmed by the business owner.
            </p>

            <h2>Liability</h2>
            <p>
              Nothing in these terms limits liability for death or personal injury caused by negligence, for
              fraud, or for anything else that cannot lawfully be limited.
            </p>
            <p>
              Subject to that, we are not responsible for losses that were not reasonably foreseeable, and
              the website is provided without a guarantee that it will always be available or error free.
            </p>

            <h2>Photographs and content</h2>
            <p>
              The photographs and videos on this website are our own work and may not be copied or reused
              without our permission. The Royal Sparkle London name and logo remain our property.
            </p>

            <h2>Governing law</h2>
            <p>
              These terms are governed by the law of England and Wales, and the courts of England and Wales
              have jurisdiction over any dispute.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent through{' '}
              <a href={whatsappLink('Hi Royal Sparkle London, I have a question about your terms.')}>WhatsApp</a>{' '}
              or on Instagram at{' '}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                {site.instagramHandle}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
