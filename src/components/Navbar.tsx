import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, site } from '../data/profile'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    if (!sections.length || !('IntersectionObserver' in window)) return
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'border-b border-white/10 bg-navy/95 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <a href="#top" className="group flex items-center gap-3" aria-label="Về đầu trang">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent font-display text-sm font-extrabold text-navy" aria-hidden>TP</span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-bold tracking-tight text-white">{site.brand}</span>
            <span className="block text-[12px] text-ice/55">{site.siteSubtitle}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    active === n.id ? 'text-white' : 'text-ice/65 hover:text-white'
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded bg-accent transition-transform duration-300 ${
                      active === n.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.cvUrl} className="btn-primary hidden !min-h-[40px] !px-5 !text-[14px] sm:inline-flex">
            View CV
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10 xl:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-navy transition-[max-height] duration-300 xl:hidden ${open ? 'max-h-[calc(100dvh-64px)]' : 'max-h-0'}`}
      >
        <ul className="container-site flex flex-col py-4">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center border-b border-white/10 font-display text-lg font-semibold text-ice/90 hover:text-accent"
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="pt-5">
            <a href={site.cvUrl} onClick={() => setOpen(false)} className="btn-primary w-full">
              View CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
