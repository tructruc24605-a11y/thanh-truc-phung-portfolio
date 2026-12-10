import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react'

/** Fades children in once they scroll into view. Uses IntersectionObserver only — no animation library. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  kicker,
  title,
  lead,
  dark = false,
  align = 'left',
}: {
  kicker: string
  title: string
  lead?: string
  dark?: boolean
  align?: 'left' | 'center'
}) {
  return (
    <Reveal className={`mb-12 max-w-3xl sm:mb-14 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-3 flex items-center gap-3 text-sm font-semibold ${dark ? 'text-accent' : 'text-corp'} ${align === 'center' ? 'justify-center' : ''}`}>
        <span className={`h-px w-8 ${dark ? 'bg-accent' : 'bg-corp'}`} aria-hidden />
        {kicker}
      </p>
      <h2 className={`text-[32px] font-bold leading-[1.08] tracking-tight sm:text-[44px] ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? 'text-ice/75' : 'text-navy/70'}`}>{lead}</p>}
    </Reveal>
  )
}

/** Scrolls smoothly to a section without changing the URL hash (keeps the CV route clean). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
