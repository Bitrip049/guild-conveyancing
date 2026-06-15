import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import type { IconName } from '@/components/ui/Icon'
import QuoteForm from '@/components/QuoteForm'
import { processSteps } from '@/data/content'

const promises: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'zap',
    title: '30-Second Response',
    desc: 'Your detailed fixed-fee quote is emailed to you in under 30 seconds.',
  },
  {
    icon: 'shield',
    title: 'Fixed Fee Promise',
    desc: 'Know your full cost upfront. Searches passed on at cost with zero mark-up.',
  },
  {
    icon: 'lock',
    title: 'No Obligation',
    desc: 'A free, no-obligation quote. Your details are kept secure and private.',
  },
]

export default function Quote() {
  return (
    <>
      <Seo
        title="Get a Free Fixed-Fee Quote"
        description="Get your fixed-fee conveyancing quote in under 30 seconds. No obligation, no hidden fees — expert pricing for SA and VIC property matters."
      />

      <PageHero
        overline="Get Your Free Quote"
        title="Your fixed-fee quote in 30 seconds"
        intro="Fixed-fee conveyancing pricing emailed to you in under 30 seconds. No obligation, no hidden fees — just clear, expert pricing."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Get a Quote' }]}
        image="/images/keys.jpg"
      />

      <Section tone="cream">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Left: promises + steps */}
          <div className="lg:sticky lg:top-28">
            <span className="overline">Why Request a Quote</span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-800">
              Clear pricing, zero surprises
            </h2>
            <div className="mt-8 space-y-5">
              {promises.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="flex items-start gap-4 rounded-2xl border border-cream-300 bg-white p-5 shadow-soft">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-gradient text-white shadow-rose">
                      <Icon name={p.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-navy-800">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-navy-gradient p-6 text-white">
              <h3 className="font-serif text-lg font-semibold">What happens next?</h3>
              <ol className="mt-4 space-y-3">
                {processSteps.map((s) => (
                  <li key={s.num} className="flex items-start gap-3 text-sm text-cream-200/85">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-serif text-xs font-semibold text-rose-300">
                      {s.num}
                    </span>
                    {s.title}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold text-navy-800">
                Tell us about your property
              </h2>
              <p className="mt-2 text-slate">
                The more detail you provide, the more accurate your quote.
              </p>
            </Reveal>
            <div className="mt-6">
              <QuoteForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
