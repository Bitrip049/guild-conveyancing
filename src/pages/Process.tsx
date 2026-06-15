import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import CtaBand from '@/components/CtaBand'
import { processSteps } from '@/data/content'

const detail: Record<string, string[]> = {
  '01': [
    'Complete our quick online form with your property details',
    'Receive a detailed, itemised fixed-fee quote within 30 seconds',
    'No obligation and no hidden fees — just clear pricing',
  ],
  '02': [
    'Accept your quote online whenever you’re ready',
    'We send your client agreement digitally — no office visit required',
    'Your dedicated conveyancer is assigned to your matter',
  ],
  '03': [
    'We review or draft your Contract of Sale and vendor statement',
    'All required title, council, and certificate searches are ordered',
    'We advise you on findings, special conditions, and next steps',
  ],
  '04': [
    'We coordinate with banks, agents, and the other party',
    'Final figures and adjustments are calculated and confirmed',
    'Settlement is completed digitally through PEXA — keys in hand',
  ],
}

export default function Process() {
  return (
    <>
      <Seo
        title="Our Conveyancing Process"
        description="From quote to settlement — see exactly how Guild Conveyancing guides you through every step of your property transaction in South Australia and Victoria."
      />

      <PageHero
        overline="From Quote to Settlement"
        title="Our conveyancing process"
        intro="We make conveyancing straightforward. Here’s exactly how we guide you from your first quote through to a seamless settlement."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]}
        image="/images/keys.jpg"
      >
        <Button to="/get-a-quote" size="lg" withArrow>
          Start With a Free Quote
        </Button>
      </PageHero>

      {/* Detailed steps */}
      <Section tone="cream">
        <SectionHeading
          overline="Step by Step"
          title="Four simple steps to settlement"
          intro="Every matter is different, but our proven process keeps things clear, on time, and stress-free."
        />
        <div className="mt-16 space-y-8">
          {processSteps.map((step, i) => (
            <Reveal key={step.num} delay={i * 80}>
              <div className="grid items-center gap-8 rounded-3xl border border-cream-300 bg-white p-8 shadow-soft lg:grid-cols-[auto_1fr_1.1fr] lg:p-10">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-gradient font-serif text-3xl font-semibold text-rose-300">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-navy-800">{step.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-slate">{step.desc}</p>
                </div>
                <ul className="space-y-3 lg:border-l lg:border-cream-300 lg:pl-8">
                  {detail[step.num].map((d) => (
                    <li key={d} className="flex items-start gap-3">
                      <Icon
                        name="check"
                        className="mt-0.5 h-5 w-5 shrink-0 text-rose-500"
                        strokeWidth={2.2}
                      />
                      <span className="text-sm leading-relaxed text-navy-700">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Reassurance band */}
      <Section tone="white">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              icon: 'clock' as const,
              title: '30–90 days',
              desc: 'Typical time from signed contract to settlement, managed milestone by milestone.',
            },
            {
              icon: 'eye' as const,
              title: 'Always informed',
              desc: 'Guaranteed prompt updates — you’ll always know exactly where your matter stands.',
            },
            {
              icon: 'zap' as const,
              title: 'Fully digital',
              desc: 'Handled by phone, email, and PEXA. No office visits required, settle from anywhere.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-cream-300 bg-cream-50 p-7 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-rose-gradient text-white shadow-rose">
                  <Icon name={item.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy-800">
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty leading-relaxed text-slate">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
