import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import Notice from '../components/Notice'
import { site, whatsappLink } from '../data/site'

export default function Privacy() {
  usePageMeta(
    'Privacy Policy | Royal Sparkle London',
    'How Royal Sparkle London collects, uses and protects the information you share when you request a cleaning quote.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        text="How we handle the information you share with Royal Sparkle London."
      />

      <section className="bg-ivory py-16 md:py-20">
        <div className="shell">
          <div className="prose-legal max-w-3xl">
            <p className="text-[0.8rem] uppercase tracking-[0.16em] text-ink/45">
              Last updated: 25 December 2026
            </p>

            <Notice title="Before this policy is published">
              <p>
                The following details must be completed by the business owner. They are deliberately not
                invented here.
              </p>
              <ul>
                <li>Legal business name and trading name.</li>
                <li>Registered or business address, if one is to be published.</li>
                <li>A contact email address for privacy requests.</li>
                <li>Whether the business is registered with the Information Commissioner&apos;s Office.</li>
                <li>Any third-party services used to host the website or send emails.</li>
                <li>The retention period applied to enquiries.</li>
              </ul>
            </Notice>

            <h2>Who we are</h2>
            <p>
              Royal Sparkle London provides residential and commercial cleaning services in London. In this
              policy, &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; refer to Royal Sparkle London.
            </p>
            <p>
              For any question about this policy or the information we hold, contact us through{' '}
              <a href={whatsappLink('Hi Royal Sparkle London, I have a question about my data and privacy.')}>
                WhatsApp
              </a>{' '}
              or on Instagram at{' '}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                {site.instagramHandle}
              </a>
              .
            </p>

            <h2>What we collect</h2>
            <p>When you send a quote request through this website, we collect:</p>
            <ul>
              <li>Your name.</li>
              <li>Your email address.</li>
              <li>Your phone number.</li>
              <li>The type of cleaning and property type you select.</li>
              <li>Your postcode or location.</li>
              <li>Your preferred date, if you provide one.</li>
              <li>Any additional details you choose to write.</li>
              <li>A record of your consent to this policy.</li>
            </ul>
            <p>
              If you contact us on WhatsApp or Instagram, the information you send there is handled by those
              platforms under their own privacy policies.
            </p>

            <h2>How we use it</h2>
            <p>
              We use the information you send to respond to your enquiry, discuss your requirements, prepare
              a quote and arrange cleaning work. We do not sell your information, and we do not use it for
              advertising.
            </p>
            <p>
              Our lawful basis for handling an enquiry is the step taken at your request before entering
              into an agreement, together with our legitimate interest in responding to enquiries. Where we
              rely on consent, you can withdraw it at any time by contacting us.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep enquiry details only for as long as we need them to respond and to keep a record of the
              work discussed. Enquiries that do not lead to work are deleted once they are no longer needed.
              A specific retention period should be confirmed by the business owner and stated here.
            </p>

            <h2>Who we share it with</h2>
            <p>
              Information is stored in a database used to run this website. Access is limited to the business
              owner and anyone the owner authorises. We do not share your details with third parties for
              marketing.
            </p>
            <p>
              Where the website is hosted or supported by a service provider, that provider processes data on
              our instructions. Those providers should be listed here once confirmed.
            </p>

            <h2>Cookies</h2>
            <p>
              This website does not use advertising, tracking or analytics cookies. The private enquiries
              dashboard sets a single, strictly necessary session cookie when the business owner signs in, so
              that the dashboard stays open while it is in use. That cookie contains no personal information
              about visitors.
            </p>

            <h2>Your rights</h2>
            <p>Under data protection law you have the right to:</p>
            <ul>
              <li>Ask for a copy of the information we hold about you.</li>
              <li>Ask us to correct information that is inaccurate.</li>
              <li>Ask us to delete information we no longer need.</li>
              <li>Ask us to restrict or object to how we use it.</li>
              <li>Complain to the Information Commissioner&apos;s Office (ico.org.uk).</li>
            </ul>
            <p>
              To exercise any of these rights, contact us through WhatsApp or Instagram and we will respond
              as soon as we can.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              If this policy changes, the updated version will be published on this page with a new date.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
