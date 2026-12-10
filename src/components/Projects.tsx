import { useState, type ReactNode } from 'react'
import { ChevronDown, Info } from 'lucide-react'
import { projects } from '../data/profile'
import { media, pick } from '../data/media'
import { ProjectVisual } from './visuals/ProjectVisuals'
import Gallery from './Gallery'
import { Reveal, SectionHeading } from './ui'

type Project = (typeof projects)[number]

export default function Projects() {
  return (
    <section id="projects" className="section bg-paper">
      <div className="container-site">
        <SectionHeading
          kicker="Featured projects"
          title="Case studies: research, data and coordination"
          lead="Mỗi dự án được trình bày theo Background – Objectives – Methods/Tools – Outputs, đúng phạm vi và vai trò thực tế."
        />

        <div className="space-y-8">
          {projects.map((p, i) => (
            <CaseStudy key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Cover({ p }: { p: Project }) {
  const coverId = p.cover ?? p.photos?.[0]
  const m = coverId ? media[coverId] : undefined
  if (!m) return <ProjectVisual kind={p.visual} />
  const set = m.srcset.map(([u, w]) => `${u} ${w}w`).join(', ')
  // The whole photo is always visible (object-contain); a blurred copy fills the frame behind it.
  return (
    <>
      <img src={m.srcset[0][0]} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
      <img
        src={m.srcset[0][0]}
        srcSet={set}
        sizes="(min-width: 1024px) 560px, 100vw"
        alt={m.alt}
        width={m.width}
        height={m.height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-contain"
      />
    </>
  )
}

function CaseStudy({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const photos = pick(...(p.photos ?? []))
  const hasGallery = photos.length > 0
  const flip = index % 2 === 1
  const galleryId = `gallery-${index}`

  return (
    <Reveal as="article" className="card overflow-hidden">
      <div className={`lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-navy lg:aspect-auto lg:min-h-[440px]">
          <div className="absolute inset-0">
            <Cover p={p} />
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            <span className="rounded-full bg-ice px-3 py-1 text-deep">{p.category}</span>
            <span className="rounded-full border border-accent/50 px-3 py-1 text-[#9a5a06]">{p.status}</span>
            {p.role && <span className="text-navy/55">· {p.role}</span>}
          </div>
          <h3 className="mt-4 font-display text-[24px] font-extrabold leading-tight tracking-tight text-navy sm:text-[30px]">{p.title}</h3>

          <dl className="mt-5 space-y-5 text-[15px] leading-relaxed">
            <Row term="Background">
              <p className="text-navy/75">{p.background}</p>
            </Row>
            <Row term="Objectives">
              <Bullets items={p.objectives} />
            </Row>
            <Row term="Methods / Tools">
              <Bullets items={p.methods} />
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.tools.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Row>
            <Row term={p.outputsTitle}>
              <Bullets items={p.outputs} accent />
            </Row>
          </dl>

          {p.note && (
            <p className="mt-5 flex gap-2 text-[13px] text-navy/55">
              <Info size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden /> {p.note}
            </p>
          )}

          {hasGallery && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={galleryId}
              className="btn-outline mt-6 self-start"
            >
              {open ? 'Ẩn hình ảnh' : photos.length > 1 ? `Xem ${photos.length} hình ảnh` : 'Xem ảnh lớn'}
              <ChevronDown size={17} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {hasGallery && open && (
        <div id={galleryId} className="border-t border-navy/[0.07] bg-white p-6 sm:p-9">
          <Gallery items={photos} label={`Hình ảnh: ${p.title}`} />
        </div>
      )}
    </Reveal>
  )
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-5">
      <dt className="text-[13px] font-semibold text-corp sm:pt-0.5">{term}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function Bullets({ items, accent = false }: { items: string[]; accent?: boolean }) {
  return (
    <ul className="space-y-1.5 text-navy/80">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5">
          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent ? 'bg-accent' : 'bg-corp'}`} aria-hidden />
          {it}
        </li>
      ))}
    </ul>
  )
}
