import { ArrowUp } from 'lucide-react'
import { footer, nav, site } from '../data/profile'

export default function Footer() {
  return (
    <footer className="no-print bg-navy text-ice/70">
      <div className="container-site flex flex-col gap-8 py-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight text-white">{site.brand}</p>
          <p className="text-[14px] text-ice/55">
            {site.siteSubtitle} · {site.name}
          </p>
          <p className="mt-3 text-[15px]">{footer.line}</p>
          {site.socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
              {site.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex items-center justify-between gap-4 py-5 text-[13px]">
          <p>{footer.copyright}</p>
          <a href="#top" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:border-accent hover:text-accent" aria-label="Lên đầu trang">
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
