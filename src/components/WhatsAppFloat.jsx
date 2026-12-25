import { whatsappLink } from '../data/site'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a cleaning.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Royal Sparkle London on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-0 rounded-full border border-gold/50 bg-navy-deep py-2 pl-2 pr-2 text-white shadow-[0_18px_40px_-18px_rgba(10,20,45,0.85)] transition-all duration-500 hover:border-gold hover:pr-5 md:bottom-7 md:right-7"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/12">
        <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.66rem] font-semibold uppercase tracking-[0.16em] opacity-0 transition-all duration-500 group-hover:max-w-[15rem] group-hover:pl-3 group-hover:opacity-100 group-focus-visible:max-w-[15rem] group-focus-visible:pl-3 group-focus-visible:opacity-100">
        Chat with the Royal Team
      </span>
    </a>
  )
}
