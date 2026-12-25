import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons'

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const closeRef = useRef(null)
  const item = items[index]

  const go = useCallback(
    (direction) => {
      const next = (index + direction + items.length) % items.length
      onNavigate(next)
    },
    [index, items.length, onNavigate],
  )

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [go, onClose])

  if (!item) return null

  // Rendered in a portal so the overlay is positioned against the viewport: the
  // fade-in wrappers around the gallery create a containing block for fixed
  // elements, which pushed the lightbox far down the page.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image ${index + 1} of ${items.length}`}
      className="fixed inset-0 z-[70] flex flex-col bg-navy-deep/97 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-white/55">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          <span className="ml-4 hidden text-gold sm:inline">{item.category}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center px-3 pb-2 md:px-16">
        {item.type === 'video' ? (
          <video
            key={item.id}
            src={item.src}
            poster={item.poster}
            controls
            playsInline
            preload="metadata"
            className="max-h-[74vh] w-auto max-w-full rounded-[2px] bg-black"
          />
        ) : (
          <img
            key={item.id}
            src={item.src}
            alt={item.alt}
            className="max-h-[74vh] w-auto max-w-full rounded-[2px] object-contain"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-4 px-5 pb-6 md:px-8">
        <button
          type="button"
          onClick={() => go(-1)}
          className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          Previous
        </button>

        <div className="hidden max-w-xl text-center sm:block">
          <p className="font-serif text-lg text-white">{item.title}</p>
          {item.caption && <p className="mt-1 text-[0.68rem] text-white/45">{item.caption}</p>}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
        >
          Next
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>,
    document.body,
  )
}
