import { useEffect, useRef, useState } from 'react'
import { PlayIcon } from './Icons'

/**
 * Poster-first video. Nothing downloads until the visitor presses play, except
 * the muted ambient loop used behind the hero.
 */
export default function VideoPlayer({
  src,
  poster,
  label,
  mode = 'feature',
  className = '',
  videoClassName = '',
}) {
  const [playing, setPlaying] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(query.matches)
    const onChange = (event) => setReduceMotion(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (mode !== 'ambient') return
    const node = videoRef.current
    if (!node) return
    if (reduceMotion) {
      node.pause()
    } else {
      node.play().catch(() => {})
    }
  }, [mode, reduceMotion])

  if (mode === 'ambient') {
    return (
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className={className}
      />
    )
  }

  return (
    <div className={`relative overflow-hidden bg-navy-deep ${className}`}>
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label={label}
          className={`h-full w-full object-cover ${videoClassName}`}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block h-full w-full"
          aria-label={`Play video: ${label}`}
        >
          <img
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-navy-deep/25 transition-colors duration-500 group-hover:bg-navy-deep/15" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-navy-deep/45 text-white backdrop-blur-sm transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-deep">
              <PlayIcon className="ml-0.5 h-5 w-5" />
            </span>
          </span>
          <span className="absolute bottom-4 left-4 right-4 text-left text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-white/85">
            {label}
          </span>
        </button>
      )}
    </div>
  )
}
