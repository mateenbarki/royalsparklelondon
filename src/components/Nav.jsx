import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, site, whatsappLink } from '../data/site'
import Logo from './Logo'
import { WhatsAppIcon, InstagramIcon, ArrowRightIcon } from './Icons'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ${
          solid
            ? 'h-[68px] border-b border-navy/10 bg-ivory/95 shadow-[0_8px_30px_-24px_rgba(10,20,45,0.6)] backdrop-blur-md'
            : 'h-20 border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-full items-center justify-between gap-6">
          <Logo tone={solid ? 'dark' : 'light'} />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    solid
                      ? isActive
                        ? 'text-navy'
                        : 'text-navy/65 hover:text-navy'
                      : isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-[2px] bg-gold px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-navy-deep transition-colors duration-300 hover:bg-gold-light sm:inline-flex"
            >
              Get a free quote
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors duration-300 lg:hidden ${
                solid ? 'border-navy/15 text-navy' : 'border-white/25 text-white'
              }`}
            >
              <span className="sr-only">Menu</span>
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span
                  className={`h-px w-full bg-current transition-transform duration-300 ${
                    open ? 'translate-y-[6px] rotate-45' : ''
                  }`}
                />
                <span className={`h-px w-full bg-current transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
                <span
                  className={`h-px w-full bg-current transition-transform duration-300 ${
                    open ? '-translate-y-[6px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 bg-navy-deep transition-opacity duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24">
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={open ? 0 : -1}
                className={({ isActive }) =>
                  `flex items-baseline justify-between border-b border-white/10 py-4 transition-all duration-500 ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`
                }
                style={{ transitionDelay: `${open ? 80 + index * 60 : 0}ms` }}
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`font-serif text-3xl ${isActive ? 'text-gold' : 'text-white'}`}
                    >
                      {item.label}
                    </span>
                    <span className="text-[0.6rem] uppercase tracking-[0.3em] text-white/35">
                      0{index + 1}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-10 flex flex-col gap-3">
            <Link
              to="/contact"
              tabIndex={open ? 0 : -1}
              className="btn btn-gold w-full"
            >
              Get a free quote
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink('Hi Royal Sparkle London, I would like to ask about a cleaning.')}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="btn btn-outline-light w-full"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="mt-auto pt-10">
            <p className="eyebrow text-gold">{site.supportTagline}</p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
