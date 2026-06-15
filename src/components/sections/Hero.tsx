import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { Button } from '../ui/Button'
import { stats, site } from '@/data/site'

const points = ['Fixed fee, no hidden costs', 'SA & VIC licensed specialists', 'Quote in 30 seconds']

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 pb-16 pt-40 text-white sm:pt-44">
      {/* Background image */}
      <img
        src="/images/house.jpg"
        alt="Modern luxury home at dusk"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
      <div className="absolute -right-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-rose-500/15 blur-[120px]" />

      <Container className="relative">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-cream-200 backdrop-blur-sm">
              <Icon name="badge-check" className="h-4 w-4 text-rose-400" />
              Licensed Conveyancers · South Australia &amp; Victoria
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 font-serif text-[2.75rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Mastery in
              <span className="block bg-gradient-to-r from-rose-300 via-rose-400 to-rose-300 bg-clip-text text-transparent">
                Property Transfers
              </span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-cream-200/85 sm:text-xl">
              Expert, fixed-fee conveyancing across South Australia and Victoria. From contract to
              settlement, we guide you through every detail with precision and care.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {points.map((p) => (
                <span key={p} className="flex items-center gap-2 text-sm font-medium text-cream-100">
                  <Icon name="check" className="h-4 w-4 text-rose-400" strokeWidth={2.4} />
                  {p}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button to="/get-a-quote" size="lg" withArrow>
                Get Your Free Quote
              </Button>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 px-8 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10"
              >
                <Icon name="phone" className="h-4 w-4 text-rose-300" />
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <Reveal delay={420}>
          <div className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-navy-950/30 px-5 py-6 text-center">
                <div className="font-serif text-2xl font-semibold text-rose-300 sm:text-3xl">
                  {s.num}
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-cream-200/70">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
