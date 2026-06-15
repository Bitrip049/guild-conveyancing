import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import type { IconName } from '../ui/Icon'
import { whyGuild } from '@/data/content'

const icons: IconName[] = ['shield', 'scale', 'badge-check', 'eye', 'zap', 'clock']

export default function WhyGuildSection() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {whyGuild.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 80}>
          <div className="group h-full rounded-2xl border border-cream-300 bg-cream-50 p-7 transition-all duration-300 ease-smooth hover:border-rose-200 hover:bg-white hover:shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition-colors duration-300 group-hover:bg-rose-gradient group-hover:text-white">
              <Icon name={icons[i] ?? 'check'} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-xl font-semibold text-navy-800">{item.title}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-slate">{item.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
