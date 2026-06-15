import Container from './ui/Container'
import Reveal from './ui/Reveal'
import Icon from './ui/Icon'
import { Button } from './ui/Button'
import { site } from '@/data/site'

export default function CtaBand({
  title = 'Get Your Fixed-Fee Quote Today',
  text = 'Know your full conveyancing costs in under 30 seconds. No obligation, no hidden fees — just clear, expert pricing.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-20 text-white sm:py-24">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rose-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="overline overline-center justify-center text-rose-300">
              Start Today
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-cream-200/85">{text}</p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button to="/get-a-quote" size="lg" withArrow>
                Get My Fixed-Fee Quote
              </Button>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/30 px-8 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10"
              >
                <Icon name="phone" className="h-4 w-4 text-rose-300" />
                Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
