import { useId, useState } from 'react'
import { faqs } from '../data/site'
import { ChevronDownIcon } from './Icons'

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(0)
  const baseId = useId()

  return (
    <div className="divide-y divide-navy/10 border-y border-navy/10">
      {faqs.map((faq, index) => {
        const open = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-navy/70"
              >
                <span className="flex gap-5">
                  <span className="mt-1.5 text-[0.62rem] font-semibold tracking-[0.2em] text-gold">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-[1.35rem] leading-snug text-navy md:text-[1.5rem]">
                    {faq.question}
                  </span>
                </span>
                <ChevronDownIcon
                  className={`mt-1 h-5 w-5 shrink-0 text-navy/50 transition-transform duration-500 ${
                    open ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 pl-0 text-[0.96rem] leading-relaxed text-ink/70 md:pl-9">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
