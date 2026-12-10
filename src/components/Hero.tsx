import { ArrowDown, ArrowRight, Mail, MapPin } from 'lucide-react'
import { quickFacts, site } from '../data/profile'
import { OperationsLine } from './visuals/ProjectVisuals'

export default function Hero() {
  return (
    <section id="top" className="blueprint relative overflow-hidden bg-navy pt-24 text-white lg:pt-28">
      {/* soft light behind the portrait */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-corp/25 blur-[120px]" aria-hidden />

      <div className="container-site relative grid items-center gap-12 pb-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:pb-16">
        <div className="hero-in order-2 lg:order-1">
          <p className="text-[15px] font-semibold text-accent">{site.title}</p>

          <h1 className="mt-3 font-display text-[42px] font-extrabold leading-[1.02] tracking-tight sm:text-[58px] lg:text-[66px]">{site.brand}</h1>
          <p className="mt-2 text-[15px] text-ice/60">{site.name}</p>

          {/* Career direction — the first thing a recruiter should read */}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Career focus">
            {site.focus.map((f) => (
              <li key={f} className="rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-[14px] font-semibold text-white">
                {f}
              </li>
            ))}
          </ul>

          <p className="mt-7 max-w-xl border-l-2 border-accent pl-4 font-display text-lg font-semibold leading-snug text-white sm:text-xl">“{site.tagline}”</p>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ice/75 sm:text-[17px]">{site.intro}</p>

          <dl className="mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
            {site.highlights.map((h) => (
              <div key={h.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <dt className="font-display text-[14px] font-bold text-white">{h.label}</dt>
                <dd className="mt-0.5 text-[13px] leading-snug text-ice/65">{h.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Portfolio <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-ghost-dark">
              <Mail size={18} /> Get in Touch
            </a>
          </div>

          <p className="mt-6 flex items-start gap-2 text-sm text-ice/60">
            <MapPin size={15} className="mt-0.5 shrink-0" /> {site.location} · {site.lookingFor}
          </p>
        </div>

        {/* Editorial portrait */}
        <div className="order-1 mx-auto w-full max-w-[400px] lg:order-2 lg:max-w-none">
          <figure className="relative">
            <div className="absolute -left-3 -top-3 h-16 w-16 border-l-2 border-t-2 border-accent" aria-hidden />
            <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b-2 border-r-2 border-accent" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-deep shadow-2xl">
              <picture>
                <source srcSet={site.images.portraitWebp} type="image/webp" />
                <img
                  src={site.images.portrait}
                  alt={`Chân dung ${site.name}`}
                  width={960}
                  height={1200}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" aria-hidden />
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-[13px]">
                <span className="font-semibold text-white">Hanoi University of Science and Technology</span>
                <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-ice backdrop-blur">Class of 2027</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {/* Quick facts strip */}
      <div className="container-site relative">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur sm:grid-cols-4">
          {quickFacts.map((f, i) => (
            <div key={f.label} className={`px-5 py-4 ${i % 2 ? 'border-l border-white/10' : ''} ${i > 1 ? 'border-t border-white/10 sm:border-t-0' : ''} ${i === 2 ? 'sm:border-l' : ''}`}>
              <dt className="text-[13px] text-ice/55">{f.label}</dt>
              <dd className="mt-0.5 font-display text-[15px] font-bold text-white sm:text-base">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative mt-8 h-24 sm:h-32">
        <OperationsLine />
        <a
          href="#about"
          className="absolute bottom-6 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/20 text-ice/80 transition hover:border-accent hover:text-accent"
          aria-label="Cuộn xuống phần About"
        >
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  )
}
