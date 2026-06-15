import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { testimonials } from '@/data/content'

export default function Testimonials() {
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 90}>
          <figure className="flex h-full flex-col rounded-2xl border border-cream-300 bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-card">
            <Icon name="quote" className="h-9 w-9 text-rose-300" />
            <div className="mt-4 flex gap-0.5 text-rose-500">
              {Array.from({ length: 5 }).map((_, s) => (
                <Icon key={s} name="star" className="h-4 w-4" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-navy-700">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-cream-300 pt-5">
              <div className="font-serif text-lg font-semibold text-navy-800">{t.name}</div>
              <div className="text-sm text-rose-600">{t.location}</div>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}
