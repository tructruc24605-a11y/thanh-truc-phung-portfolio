import { about, site } from '../data/profile'
import { Reveal, SectionHeading } from './ui'

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container-site">
        <SectionHeading kicker="About me — My story" title={about.heading} />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* Portrait + journey */}
          <Reveal className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div className="relative">
              <img
                src={site.images.portraitSquare}
                alt={`${site.name} — chân dung`}
                width={640}
                height={640}
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <div className="absolute -bottom-5 left-5 right-5 rounded-xl bg-navy px-5 py-4 text-white shadow-card sm:left-8 sm:right-auto">
                <p className="text-[13px] text-ice/60">Currently</p>
                <p className="font-display text-[15px] font-bold">Final-year student · HUST</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal className="space-y-5 text-[17px] leading-relaxed text-navy/80">
              <p className="font-display text-xl font-semibold leading-snug text-navy">{about.lead}</p>
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="text-[15px] text-navy/60">— {site.name}</p>
            </Reveal>

            <Reveal delay={120} className="mt-12">
              <h3 className="mb-6 font-display text-lg font-bold text-navy">My development journey</h3>
              <ol className="relative space-y-6 border-l border-navy/10 pl-6">
                {about.journey.map((j) => (
                  <li key={j.what} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-corp ring-2 ring-corp/25" aria-hidden />
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="w-32 shrink-0 whitespace-nowrap text-sm font-semibold text-corp">{j.when}</span>
                      <div>
                        <p className="font-display font-bold text-navy">{j.what}</p>
                        <p className="text-[15px] text-navy/65">{j.note}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
