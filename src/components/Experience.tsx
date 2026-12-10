import type { ReactNode } from 'react'
import { Factory } from 'lucide-react'
import { experience } from '../data/profile'
import { pick } from '../data/media'
import Gallery from './Gallery'
import { Reveal, SectionHeading } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="section blueprint relative overflow-hidden bg-navy text-white">
      <div className="container-site">
        <SectionHeading
          dark
          kicker="Professional experience"
          title="Where I've learned by doing"
          lead="Từ dây chuyền nhà máy đến quầy lễ tân và các dự án tự quản: mỗi công việc được trình bày theo vai trò, trách nhiệm và kết quả thực tế."
        />

        <ol className="relative space-y-6 lg:space-y-8">
          {/* timeline rail */}
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-white/15 lg:left-[calc(220px+7px)]" aria-hidden />
          {experience.map((e, i) => {
            const manufacturing = e.type === 'Manufacturing'
            const photos = pick(...(e.photos ?? []))
            return (
              <Reveal as="li" key={e.org + e.role} delay={i * 70} className="relative grid gap-3 pl-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-0 lg:pl-0">
                <span
                  className={`absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 lg:left-[220px] ${manufacturing ? 'border-accent bg-accent' : 'border-corp bg-navy'}`}
                  aria-hidden
                />
                <div className="lg:pr-10 lg:text-right">
                  <p className="whitespace-nowrap font-display text-[15px] font-bold text-accent">{e.period}</p>
                  <p className="text-[13px] text-ice/55">{e.type}</p>
                </div>
                <article
                  className={`rounded-2xl border p-6 transition duration-300 sm:p-7 lg:ml-10 ${
                    manufacturing ? 'border-accent/40 bg-white/[0.06]' : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{e.role}</h3>
                      <p className="mt-0.5 text-[15px] font-semibold uppercase tracking-wide text-ice/70">{e.org}</p>
                    </div>
                    {manufacturing && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[13px] font-semibold text-navy">
                        <Factory size={14} aria-hidden /> Manufacturing exposure
                      </span>
                    )}
                  </div>

                  <div className={`mt-5 grid gap-6 ${photos.length ? 'md:grid-cols-[minmax(0,1fr)_240px]' : ''}`}>
                    <div className="space-y-4 text-[15px]">
                      <Block label="Vai trò">
                        <p className="text-white">{e.scope}</p>
                      </Block>
                      <Block label="Trách nhiệm">
                        <List items={e.responsibilities} dot="bg-corp" />
                      </Block>
                      <Block label="Kết quả">
                        <List items={e.results} dot="bg-accent" />
                      </Block>
                    </div>
                    {photos.length > 0 && (
                      <div className="md:pt-1">
                        <Gallery items={photos} variant="strip" dark label={`Ảnh: ${e.role} — ${e.org}`} />
                        <p className="mt-2 text-[13px] leading-snug text-ice/55">{photos.map((p) => p.caption).join(' · ')}</p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
      <p className="text-[13px] font-semibold text-accent sm:pt-0.5">{label}</p>
      <div>{children}</div>
    </div>
  )
}

function List({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="space-y-1.5 text-ice/75">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5">
          <span className={`mt-2 h-1 w-1 shrink-0 rounded-full ${dot}`} aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  )
}
