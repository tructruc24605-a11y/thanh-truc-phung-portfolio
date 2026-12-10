import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { Media } from '../data/media'

const srcSet = (m: Media) => m.srcset.map(([u, w]) => `${u} ${w}w`).join(', ')
const largest = (m: Media) => m.srcset[m.srcset.length - 1][0]

/**
 * Photo grid that never crops: every tile shows the whole image (object-contain) on a
 * neutral backdrop, so tall phone screenshots and wide group photos both stay intact.
 * Click a tile to open the full-size lightbox.
 */
export default function Gallery({
  items,
  variant = 'grid',
  dark = false,
  label,
}: {
  items: Media[]
  variant?: 'grid' | 'strip'
  dark?: boolean
  label: string
}) {
  const [open, setOpen] = useState<number | null>(null)
  if (!items.length) return null

  const tileBg = dark ? 'bg-white/[0.06]' : 'bg-ice'
  const layout =
    variant === 'strip'
      ? `grid gap-2.5 ${items.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`
      : items.length === 1
        ? 'grid grid-cols-1'
        : 'grid grid-cols-2 gap-3 sm:grid-cols-3'

  return (
    <>
      <ul className={layout} aria-label={label}>
        {items.map((m, i) => (
          <li key={m.id} className="min-w-0">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative block w-full overflow-hidden rounded-xl ${tileBg} ${variant === 'strip' ? (items.length === 1 ? 'aspect-[4/5]' : 'aspect-square') : items.length === 1 ? '' : 'aspect-[4/5]'}`}
              aria-label={`Xem ảnh lớn: ${m.caption}`}
            >
              <img
                src={m.srcset[0][0]}
                srcSet={srcSet(m)}
                sizes={variant === 'strip' ? '(min-width: 768px) 240px, 50vw' : '(min-width: 1024px) 380px, 50vw'}
                alt={m.alt}
                width={m.width}
                height={m.height}
                loading="lazy"
                decoding="async"
                className={`${items.length === 1 && variant !== 'strip' ? 'h-auto w-full' : 'h-full w-full object-contain'} transition duration-500 group-hover:scale-[1.03]`}
              />
              <span className="pointer-events-none absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-navy/70 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 size={14} aria-hidden />
              </span>
            </button>
            {variant !== 'strip' && <p className={`mt-1.5 text-[13px] leading-snug ${dark ? 'text-ice/60' : 'text-navy/60'}`}>{m.caption}</p>}
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  )
}

function Lightbox({ items, index, onClose, onIndex }: { items: Media[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const m = items[index]
  const many = items.length > 1
  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (many && e.key === 'ArrowRight') go(1)
      if (many && e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [go, many, onClose])

  return (
    <div role="dialog" aria-modal="true" aria-label={m.caption} className="lightbox fixed inset-0 z-[70] flex flex-col bg-navy/95 backdrop-blur-sm" onClick={onClose}>
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
        <p className="text-sm text-ice/80">
          {many && `${index + 1} / ${items.length} · `}
          {m.caption}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10" aria-label="Đóng">
          <X size={22} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 sm:px-16" onClick={(e) => e.stopPropagation()}>
        <img key={m.id} src={largest(m)} alt={m.alt} width={m.width} height={m.height} className="max-h-full max-w-full rounded-lg object-contain" />
        {many && (
          <>
            <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4" aria-label="Ảnh trước">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4" aria-label="Ảnh tiếp theo">
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
