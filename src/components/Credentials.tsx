import { BadgeCheck, Languages as LangIcon } from 'lucide-react'
import { certifications, languages } from '../data/profile'
import { Reveal, SectionHeading } from './ui'

/** Certifications & Training + Languages, shown side by side on large screens. */
export default function Credentials() {
  return (
    <section id="certifications" className="section bg-white">
      <div className="container-site grid gap-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-14">
        <div>
          <SectionHeading kicker="Certifications & training" title="Continuous learning" />
          <ol className="relative space-y-4 border-l border-navy/10 pl-6">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 60} className="relative">
                <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-white bg-accent ring-2 ring-accent/25" aria-hidden />
                <div className="rounded-2xl border border-navy/[0.08] bg-paper p-5 transition hover:border-corp/40 hover:bg-white hover:shadow-card sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <h3 className="flex items-start gap-2 font-display text-[17px] font-bold text-navy">
                      <BadgeCheck size={19} className="mt-0.5 shrink-0 text-corp" aria-hidden />
                      {c.title}
                    </h3>
                    {c.date && <span className="whitespace-nowrap text-sm font-semibold text-corp">{c.date}</span>}
                  </div>
                  <p className="mt-1 pl-7 text-[15px] text-navy/65">{c.issuer}</p>
                  {c.details && (
                    <ul className="mt-3 flex flex-wrap gap-1.5 pl-7">
                      {c.details.map((d) => (
                        <li key={d} className="chip">
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div id="languages">
          <SectionHeading kicker="Languages" title="Languages" />
          <div className="space-y-4">
            {languages.map((l, i) => (
              <Reveal key={l.name} delay={i * 70} className="rounded-2xl bg-navy p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-bold">{l.name}</h3>
                  <LangIcon size={18} className="text-accent" aria-hidden />
                </div>
                <p className="mt-3 font-display text-[22px] font-extrabold text-accent">{l.level}</p>
                <p className="mt-1 text-[15px] text-ice/70">{l.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
