import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import WhyGuildSection from '@/components/sections/WhyGuildSection'
import Testimonials from '@/components/sections/Testimonials'
import CtaBand from '@/components/CtaBand'

const comparison = [
  { feature: 'Transparent fixed fee', guild: true, others: false },
  { feature: 'Searches passed on at cost (no mark-up)', guild: true, others: false },
  { feature: 'Licensed across SA & VIC', guild: true, others: false },
  { feature: 'Guaranteed prompt communication', guild: true, others: false },
  { feature: 'Digital settlement via PEXA', guild: true, others: true },
  { feature: 'Quote in under 30 seconds', guild: true, others: false },
]

export default function WhyGuild() {
  return (
    <>
      <Seo
        title="Why Guild"
        description="Discover what sets Guild apart — from our fixed-fee guarantee to our deep SA and VIC expertise, prompt communication, and digital-first convenience."
      />

      <PageHero
        overline="Why Guild"
        title="Why choose Guild Conveyancing"
        intro="Discover what sets Guild apart — from our fixed-fee guarantee to our deep South Australian and Victorian expertise."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Why Guild' }]}
        image="/images/house.jpg"
      >
        <Button to="/get-a-quote" size="lg" withArrow>
          Get Your Free Quote
        </Button>
      </PageHero>

      {/* Features */}
      <Section tone="cream">
        <SectionHeading
          overline="The Guild Difference"
          title="Six reasons clients choose Guild"
          intro="We combine specialist legal expertise with transparent pricing and genuine care — so your property matter is in expert hands from start to finish."
        />
        <WhyGuildSection />
      </Section>

      {/* Comparison */}
      <Section tone="white">
        <SectionHeading
          overline="Compare"
          title="How Guild compares"
          intro="See how our fixed-fee, dual-state approach stacks up against a typical conveyancer."
        />
        <Reveal delay={120}>
          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-cream-300 shadow-card">
            <div className="grid grid-cols-[1.6fr_1fr_1fr] bg-navy-gradient text-white">
              <div className="px-6 py-5 font-serif text-lg font-semibold">Feature</div>
              <div className="px-4 py-5 text-center font-serif text-lg font-semibold text-rose-300">
                Guild
              </div>
              <div className="px-4 py-5 text-center font-serif text-lg font-semibold text-cream-200/70">
                Others
              </div>
            </div>
            <div className="divide-y divide-cream-300 bg-white">
              {comparison.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-[1.6fr_1fr_1fr] items-center"
                >
                  <div className="px-6 py-4 text-sm font-medium text-navy-700">{row.feature}</div>
                  <div className="flex justify-center px-4 py-4">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-gradient text-white">
                      <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
                    </span>
                  </div>
                  <div className="flex justify-center px-4 py-4">
                    {row.others ? (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream-200 text-slate">
                        <Icon name="check" className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                    ) : (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream-200 text-slate/40">
                        <Icon name="x" className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Testimonials */}
      <Section tone="cream-200">
        <SectionHeading overline="Client Stories" title="Don’t just take our word for it" />
        <Testimonials />
      </Section>

      <CtaBand title="Experience the Guild Difference" />
    </>
  )
}
