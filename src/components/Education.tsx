import { Award, CalendarCheck2, GraduationCap, Target } from 'lucide-react'
import { education, site } from '../data/profile'
import { Reveal, SectionHeading } from './ui'

export default function Education() {
  const stats = [
    { icon: GraduationCap, label: 'Major', value: education.major },
    { icon: Award, label: 'GPA', value: education.gpa },
    { icon: CalendarCheck2, label: 'Expected graduation', value: education.graduation },
  ]

  return (
    <section id="education" className="section blueprint-light bg-paper">
      <div className="container-site">
        <SectionHeading kicker="Education" title="Academic foundation" />

        <Reveal className="card overflow-hidden lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="p-7 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-ice text-deep">
                {site.images.universityLogo ? (
                  <img src={site.images.universityLogo} alt={`${education.schoolShort} logo`} className="h-full w-full object-contain p-1.5" />
                ) : (
                  <GraduationCap size={28} aria-hidden />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-corp">{education.schoolShort}</p>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-navy sm:text-[28px]">
                  {education.school}
                </h3>
                <p className="mt-1 text-[17px] text-navy/70">{education.degree}</p>
              </div>
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-navy/[0.07] bg-paper p-4">
                  <Icon size={18} className="text-corp" aria-hidden />
                  <dt className="mt-3 text-[13px] text-navy/55">{label}</dt>
                  <dd className="font-display text-lg font-bold text-navy">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-navy p-7 text-white sm:p-10">
            <p className="flex items-center gap-2 text-sm font-semibold text-accent">
              <Target size={16} aria-hidden /> Areas of interest
            </p>
            <ul className="mt-5 space-y-1">
              {education.interests.map((it) => (
                <li key={it} className="flex items-center justify-between gap-4 border-b border-white/10 py-3 font-display text-[16px] font-semibold last:border-0">
                  {it}
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
