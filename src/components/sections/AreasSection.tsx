import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { areas } from '@/data/content'

export default function AreasSection() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2">
      {areas.map((a, i) => (
        <Reveal key={a.slug} delay={i * 100}>
          <Link
            to={a.to}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream-300 bg-white p-8 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-card"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-gradient text-rose-300">
                <Icon name="map-pin" className="h-7 w-7" />
              </span>
              <span className="font-serif text-5xl font-semibold text-cream-300 transition-colors duration-300 group-hover:text-rose-200">
                {a.abbr}
              </span>
            </div>
            <h3 className="mt-6 font-serif text-2xl font-semibold text-navy-800">
              Conveyancing in {a.state}
            </h3>
            <p className="mt-3 flex-1 text-pretty leading-relaxed text-slate">{a.intro}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-rose-600">
              Explore {a.abbr} conveyancing
              <Icon
                name="arrow-right"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}
