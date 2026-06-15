import { Navigate, Link } from 'react-router-dom'
import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import ProcessSection from '@/components/sections/ProcessSection'
import CtaBand from '@/components/CtaBand'
import QuoteForm from '@/components/QuoteForm'
import { services } from '@/data/content'

export default function ServicePage({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug)
  if (!service) return <Navigate to="/404" replace />

  const others = services.filter((s) => s.slug !== slug)

  return (
    <>
      <Seo
        title={service.hero}
        description={`${service.short} Fixed-fee conveyancing across South Australia and Victoria.`}
      />

      <PageHero
        overline="Our Services"
        title={service.hero}
        intro={service.summary}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
          { label: service.title },
        ]}
        image="/images/keys.jpg"
      >
        <div className="flex flex-wrap gap-4">
          <Button to="/get-a-quote" size="lg" withArrow>
            Get a Fixed-Fee Quote
          </Button>
          <Button to="/contact" variant="outline-light" size="lg">
            Speak to a Specialist
          </Button>
        </div>
      </PageHero>

      {/* Overview + included */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              overline="How we help"
              title={`Specialist ${service.title.toLowerCase()} services`}
              intro={`Guild Conveyancing provides specialist services for ${service.title.toLowerCase()} across South Australia and Victoria. Our fixed-fee approach means you know your full costs upfront — no surprises at settlement.`}
            />
            <div className="mt-8 space-y-5">
              {service.features.map((f, i) => (
                <Reveal key={f} delay={i * 70} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-gradient text-white shadow-rose">
                    <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  <p className="text-pretty leading-relaxed text-navy-700">{f}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* What's included card */}
          <Reveal delay={120}>
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-cream-300 bg-white shadow-card">
              <div className="bg-navy-gradient px-7 py-6 text-white">
                <h3 className="font-serif text-2xl font-semibold">What’s included</h3>
                <p className="mt-1 text-sm text-cream-200/80">In your fixed fee</p>
              </div>
              <ul className="space-y-1 p-5">
                {service.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-cream-100"
                  >
                    <Icon name="badge-check" className="h-5 w-5 shrink-0 text-rose-500" />
                    <span className="text-sm font-medium text-navy-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-cream-300 p-5">
                <Button to="/get-a-quote" className="w-full" withArrow>
                  Get My Quote
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Process */}
      <Section tone="white">
        <SectionHeading
          overline="From Quote to Settlement"
          title="How the process works"
          intro="A clear, four-step path from your first quote through to a seamless settlement."
        />
        <ProcessSection />
      </Section>

      {/* Inline quote */}
      <Section tone="cream-200">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              overline="Get Started"
              title="Get your fixed-fee quote in under 30 seconds"
              intro="Know your full conveyancing costs upfront. No obligation, no hidden fees — just clear, expert pricing emailed straight to you."
            />
            <ul className="mt-8 space-y-4">
              {['Fixed fee emailed in 30 seconds', 'No obligation, no hidden costs', 'Searches passed on at cost'].map(
                (p) => (
                  <li key={p} className="flex items-center gap-3 text-navy-700">
                    <Icon name="check" className="h-5 w-5 text-rose-500" strokeWidth={2.2} />
                    {p}
                  </li>
                ),
              )}
            </ul>
          </div>
          <QuoteForm compact />
        </div>
      </Section>

      {/* Related services */}
      <Section tone="white">
        <SectionHeading overline="Related Services" title="Explore more of what we do" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 70}>
              <Link
                to={s.to}
                className="group flex h-full flex-col rounded-2xl border border-cream-300 bg-cream-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:bg-white hover:shadow-card"
              >
                <h3 className="font-serif text-lg font-semibold text-navy-800">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600">
                  Learn more
                  <Icon
                    name="arrow-right"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
