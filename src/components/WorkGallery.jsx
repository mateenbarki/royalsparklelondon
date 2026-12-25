import { useMemo, useState } from 'react'
import { galleryFilters } from '../data/site'
import { PlayIcon } from './Icons'
import Lightbox from './Lightbox'

const ratioFor = (item) =>
  item.type === 'video' ? 'aspect-[9/16]' : item.id === 'bathroom-tiles' || item.id === 'kitchen-dining' ? 'aspect-[3/4]' : 'aspect-[4/5]'

export default function WorkGallery({ items, showFilters = true, className = '' }) {
  const [filter, setFilter] = useState('All Work')
  const [activeIndex, setActiveIndex] = useState(null)

  const visible = useMemo(
    () => (filter === 'All Work' ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  )

  return (
    <div className={className}>
      {showFilters && (
        <div
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0"
          role="tablist"
          aria-label="Filter our work"
        >
          {galleryFilters.map((option) => {
            const active = option === filter
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(option)
                  setActiveIndex(null)
                }}
                className={`shrink-0 rounded-full border px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active
                    ? 'border-navy bg-navy text-white'
                    : 'border-navy/15 text-navy/60 hover:border-navy/40 hover:text-navy'
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[3px] bg-navy/5 text-left"
          >
            <div className={`relative w-full overflow-hidden ${ratioFor(item)}`}>
              <img
                src={item.type === 'video' ? item.poster : item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/40"
              />

              {item.type === 'video' && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-navy-deep/40 text-white backdrop-blur-sm transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-deep">
                    <PlayIcon className="ml-0.5 h-4 w-4" />
                  </span>
                </span>
              )}

              <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <span className="block text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-gold">
                  {item.category}
                </span>
                <span className="mt-2 block font-serif text-lg leading-snug text-white md:text-xl">
                  {item.title}
                </span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={visible}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </div>
  )
}
