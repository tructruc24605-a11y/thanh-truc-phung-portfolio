import { BarChart3, Boxes, BookOpen, ClipboardCheck, Info, MessagesSquare, Network, Workflow, Wrench } from 'lucide-react'
import type { IconKey } from '../data/profile'
import { competencies } from '../data/profile'
import { Reveal, SectionHeading } from './ui'

const icons: Record<IconKey, typeof Workflow> = {
  project: Workflow,
  supply: Boxes,
  data: BarChart3,
  enterprise: Network,
  creative: MessagesSquare,
  quality: ClipboardCheck,
}

const groups = [
  {
    level: 'practice' as const,
    icon: Wrench,
    title: 'Practical skills',
    text: 'Đã sử dụng trong dự án học tập hoặc công việc thực tế.',
  },
  {
    level: 'foundation' as const,
    icon: BookOpen,
    title: 'Knowledge foundation',
    text: 'Kiến thức từ chương trình học, nền tảng cho định hướng nghề nghiệp — chưa phải kinh nghiệm chuyên môn.',
  },
]

export default function Competencies() {
  return (
    <section id="skills" className="section bg-white">
      <div className="container-site">
        <SectionHeading
          kicker="Core competencies"
          title="What I can do, and what I'm building"
          lead="Kỹ năng được tách thành hai nhóm: những gì mình đã thực hành, và nền tảng kiến thức mình đang phát triển. Không tự chấm điểm phần trăm."
        />

        <div className="space-y-14">
          {groups.map((g) => {
            const GIcon = g.icon
            const items = competencies.filter((c) => c.level === g.level)
            const practice = g.level === 'practice'
            return (
              <div key={g.level}>
                <Reveal className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-navy/10 pb-4">
                  <span className={`grid h-9 w-9 place-items-center rounded-lg ${practice ? 'bg-accent text-navy' : 'bg-ice text-deep'}`}>
                    <GIcon size={18} aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy">{g.title}</h3>
                  <p className="w-full text-[15px] text-navy/60 sm:w-auto">{g.text}</p>
                </Reveal>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((c, i) => {
                    const Icon = icons[c.icon]
                    return (
                      <Reveal
                        key={c.title}
                        delay={i * 60}
                        className={`group flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 sm:p-7 ${
                          practice ? 'border-deep bg-deep text-white' : 'border-navy/[0.08] bg-paper hover:border-corp/40 hover:bg-white hover:shadow-card'
                        }`}
                      >
                        <div className={`grid h-11 w-11 place-items-center rounded-xl ${practice ? 'bg-white/10 text-accent' : 'bg-white text-corp shadow-sm'}`}>
                          <Icon size={22} aria-hidden />
                        </div>
                        <h4 className={`mt-5 font-display text-[19px] font-bold leading-snug ${practice ? 'text-white' : 'text-navy'}`}>{c.title}</h4>
                        <p className={`mt-1.5 text-[15px] ${practice ? 'text-ice/70' : 'text-navy/60'}`}>{c.summary}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {c.items.map((it) => (
                            <li key={it} className={`rounded-full px-3 py-1.5 text-[13px] font-medium ${practice ? 'bg-white/10 text-white' : 'border border-navy/10 bg-white text-deep'}`}>
                              {it}
                            </li>
                          ))}
                        </ul>
                        {c.usedIn && (
                          <p className="mt-auto pt-5 text-[13px] text-ice/70">
                            <span className="font-semibold text-accent">Đã dùng trong: </span>
                            {c.usedIn}
                          </p>
                        )}
                        {c.note && (
                          <p className="mt-auto flex gap-2 pt-5 text-[13px] leading-snug text-navy/55">
                            <Info size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                            {c.note}
                          </p>
                        )}
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
