import { useState, type ReactNode } from 'react'
import { ArrowLeft, Printer } from 'lucide-react'
import { certifications, competencies, education, experience, languages, projects, site } from '../data/profile'

/**
 * Printable one-page CV generated from the same data as the website.
 * Open with #cv. Use the browser's Print → "Save as PDF" to download it.
 * To serve your own PDF instead, set site.cvUrl in src/data/profile.ts.
 */
export default function CvView() {
  const [printHint, setPrintHint] = useState(false)

  const print = () => {
    try {
      window.print()
    } catch {
      /* some embedded viewers block printing */
    }
    setPrintHint(true)
  }

  return (
    <div className="min-h-screen bg-ice/60 py-6 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-[860px] flex-wrap items-center justify-between gap-3 px-4">
        <a href="#top" className="btn-outline">
          <ArrowLeft size={17} /> Back to portfolio
        </a>
        <div className="flex flex-wrap items-center gap-3">
          {printHint && <span className="text-[13px] text-navy/60">Nếu hộp thoại in không mở, nhấn Ctrl/Cmd + P rồi chọn “Save as PDF”.</span>}
          <button type="button" onClick={print} className="btn bg-navy text-white hover:bg-deep">
            <Printer size={17} /> Print / Save as PDF
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-[860px] bg-white px-8 py-10 text-[14px] leading-relaxed text-navy shadow-card sm:px-12 print:max-w-none print:px-0 print:py-0 print:shadow-none">
        <header className="flex flex-col gap-6 border-b-2 border-navy pb-6 sm:flex-row sm:items-center">
          <img src={site.images.portraitSquare} alt="" className="h-24 w-24 rounded-xl object-cover" />
          <div className="flex-1">
            <h1 className="font-display text-[28px] font-extrabold uppercase leading-tight tracking-tight">{site.nameUpper}</h1>
            <p className="text-[13px] text-navy/55">{site.brand}</p>
            <p className="font-display text-[16px] font-semibold text-corp">{site.title}</p>
            <p className="text-navy/70">{site.focus.join(' | ')}</p>
          </div>
          <ul className="space-y-0.5 text-[13px] sm:text-right">
            <li>{site.email}</li>
            <li>{site.phone}</li>
            <li>{site.location}</li>
            {site.socials.map((s) => (
              <li key={s.url}>{s.url.replace(/^https?:\/\/(www\.)?/, '')}</li>
            ))}
          </ul>
        </header>

        <CvSection title="Objective">
          <p>{site.intro}</p>
          <p className="mt-1 text-navy/70">{site.lookingFor}</p>
        </CvSection>

        <CvSection title="Education">
          <div className="flex flex-wrap justify-between gap-2">
            <p className="font-bold">{education.school}</p>
            <p className="font-semibold text-corp">Expected {education.graduation}</p>
          </div>
          <p>
            {education.degree} · GPA {education.gpa}
          </p>
        </CvSection>

        <CvSection title="Experience">
          <div className="space-y-3">
            {experience.map((e) => (
              <div key={e.org + e.role}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-bold">
                    {e.role} — {e.org}
                  </p>
                  <p className="whitespace-nowrap font-semibold text-corp">{e.period}</p>
                </div>
                <ul className="ml-4 list-disc text-navy/80">
                  {[...e.responsibilities, ...e.results].map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CvSection>

        <CvSection title="Projects">
          <ul className="space-y-1.5">
            {projects.map((p) => (
              <li key={p.title}>
                <span className="font-bold">{p.title}</span> <span className="text-navy/60">({p.category} · {p.status})</span>
              </li>
            ))}
          </ul>
        </CvSection>

        <CvSection title="Skills">
          <ul className="space-y-1">
            {competencies.map((c) => (
              <li key={c.title}>
                <span className="font-bold">{c.title}:</span> {c.items.join(', ')}
              </li>
            ))}
          </ul>
        </CvSection>

        <div className="grid gap-x-10 sm:grid-cols-2">
          <CvSection title="Certifications & Training">
            <ul className="space-y-1">
              {certifications.map((c) => (
                <li key={c.title}>
                  <span className="font-bold">{c.title}</span> — {c.issuer}
                  {c.date ? `, ${c.date}` : ''}
                </li>
              ))}
            </ul>
          </CvSection>
          <CvSection title="Languages">
            <ul className="space-y-1">
              {languages.map((l) => (
                <li key={l.name}>
                  <span className="font-bold">{l.name}:</span> {l.level} — {l.detail}
                </li>
              ))}
            </ul>
          </CvSection>
        </div>
      </article>
    </div>
  )
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 break-inside-avoid">
      <h2 className="mb-2 border-b border-navy/10 pb-1 font-display text-[13px] font-bold uppercase tracking-wider text-deep">{title}</h2>
      {children}
    </section>
  )
}
