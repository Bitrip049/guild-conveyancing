import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import type { IconName } from '../ui/Icon'
import { services } from '@/data/content'

const icons: Record<string, IconName> = {
  'buying-property': 'home',
  'selling-property': 'key',
  'contract-review': 'file-text',
  'off-the-plan': 'building',
  'property-transfers': 'handshake',
}

export default function ServicesGrid() {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal key={s.slug} delay={i * 80}>
          <Link
            to={s.to}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream-300 bg-white p-7 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-rose-200 hover:shadow-card"
          >
            <span className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-rose-50 transition-transform duration-500 ease-smooth group-hover:scale-150" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-navy-gradient text-rose-300 shadow-soft transition-colors duration-300 group-hover:text-rose-200">
              <Icon name={icons[s.slug] ?? 'file-text'} className="h-7 w-7" />
            </span>
            <h3 className="relative mt-6 font-serif text-2xl font-semibold text-navy-800">
              {s.title}
            </h3>
            <p className="relative mt-3 flex-1 text-pretty leading-relaxed text-slate">{s.short}</p>
            <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-rose-600">
              Learn more
              <Icon
                name="arrow-right"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </Reveal>
      ))}

      {/* Quote CTA card */}
      <Reveal delay={services.length * 80}>
        <Link
          to="/get-a-quote"
          className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-gradient p-7 text-white shadow-card transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-lift"
        >
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-rose-gradient text-white shadow-rose">
              <Icon name="zap" className="h-7 w-7" />
            </span>
            <h3 className="mt-6 font-serif text-2xl font-semibold">Not sure where to start?</h3>
            <p className="mt-3 text-pretty leading-relaxed text-cream-200/80">
              Get a tailored, fixed-fee quote in under 30 seconds — no obligation.
            </p>
          </div>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-rose-300">
            Get your free quote
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </Link>
      </Reveal>
    </div>
  )
}
