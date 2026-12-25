import { whatsappLink } from '../data/site'
import Reveal from '../components/Reveal'
import VideoPlayer from '../components/VideoPlayer'
import { ArrowRightIcon } from '../components/Icons'

export default function DifferenceSection() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="shell">
        <div className="overflow-hidden rounded-[3px] bg-navy-deep text-white">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <p className="eyebrow text-gold">
                <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold/60 align-middle" aria-hidden="true" />
                The transformation
              </p>
              <h2 className="display-sm mt-5 text-white">
                See the
                <span className="block italic text-gold-light">Difference.</span>
              </h2>
              <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-white/65">
                A detailed clean changes more than the look of a room. It changes how the space feels to
                walk into — lighter, calmer and properly looked after.
              </p>
              <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-white/45">
                The clip alongside was filmed in a London apartment on the day we finished a detailed
                clean. It is our own footage, shared from our Instagram.
              </p>

              <a
                href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a detailed clean for my space.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold group mt-9 self-start"
              >
                Ask about a transformation
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </Reveal>

            <Reveal delay={120} className="relative flex items-center justify-center bg-navy p-6 md:p-10">
              <div className="relative w-full max-w-[320px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[4px] border border-gold/25"
                />
                <VideoPlayer
                  src="/media/transformation.mp4"
                  poster="/media/poster-transformation.jpg"
                  label="A home after a detailed clean"
                  className="aspect-[9/16] w-full rounded-[3px]"
                  videoClassName="aspect-[9/16]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
