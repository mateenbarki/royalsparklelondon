import { whatsappLink } from '../data/site'
import Reveal from '../components/Reveal'
import VideoPlayer from '../components/VideoPlayer'
import { ArrowRightIcon } from '../components/Icons'

export default function FeaturedDetail() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-navy/45">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-gold align-middle" aria-hidden="true" />
              The Royal Sparkle experience
            </p>
            <h2 className="display-sm mt-5 text-navy">
              Every Detail
              <span className="block italic text-navy/80">Deserves Attention.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink/70">
              Great cleaning is about more than appearances. It's about the little details that make a space
              feel fresh, comfortable and cared for.
            </p>

            <ul className="mt-8 space-y-3 text-[0.92rem] text-ink/70">
              {[
                'Surfaces wiped, dried and finished properly',
                'Bathrooms and kitchens treated as the heart of the home',
                'The details behind the appliances, not just around them',
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                  {line}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink('Hi Royal Sparkle London, I would like to talk to your team about a cleaning.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline group mt-9"
            >
              Talk to our team
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4">
              <Reveal className="col-span-2">
                <figure className="relative overflow-hidden rounded-[3px]">
                  <img
                    src="/media/living-room.jpg"
                    alt="A living room with a striped rug, green armchairs and clear, polished surfaces after cleaning"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="absolute bottom-4 left-4 rounded-full bg-navy-deep/60 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                    Living space, finished
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={100}>
                <figure className="relative overflow-hidden rounded-[3px]">
                  <img
                    src="/media/kitchen-dining.jpg"
                    alt="A kitchen and dining area with wiped table, clear worktops and a swept tiled floor"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </figure>
              </Reveal>

              <Reveal delay={180}>
                <VideoPlayer
                  src="/media/detail-clean.mp4"
                  poster="/media/poster-detail-clean.jpg"
                  label="A detailed clean in progress"
                  className="aspect-[3/4] h-full w-full rounded-[3px]"
                  videoClassName="aspect-[3/4]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
