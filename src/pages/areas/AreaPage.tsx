import { Navigate, Link } from 'react-router-dom'
import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import ProcessSection from '@/components/sections/ProcessSection'
import Testimonials from '@/components/sections/Testimonials'
import CtaBand from '@/components/CtaBand'
import { areas, services } from '@/data/content'

export default function AreaPage({ slug }: { slug: string }) {
  const area = areas.find((a) => a.slug === slug)
  if (!area) return <Navigate to="/404" replace />

  const detailRows = [
    { icon: 'scale' as const, label: 'Licensing authority', value: area.authority },
    { icon: 'building' as const, label: 'Land registry', value: area.registry },
    { icon: 'file-text' as const, label: 'Vendor disclosure', value: area.vendorDoc },
    { icon: 'map-pin' as const, label: 'Service area', value: `${area.city} & all of regional ${area.abbr}` },
  ]

  return (
    <>
      <Seo
        title={area.hero}
        description={`${area.intro} Fixed-fee conveyancing for buyers and sellers across ${area.state}.`}
      />

      <PageHero
        overline="Areas We Serve"
        title={area.hero}
        intro={area.intro}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Areas' }, { label: area.state }]}
        image="/images/house.jpg"
      >
        <div className="flex flex-wrap gap-4">
          <Button to="/get-a-quote" size="lg" withArrow>
            Get Your {area.abbr} Quote
          </Button>
          <Button to="/contact" variant="outline-light" size="lg">
            Contact Us
          </Button>
        </div>
      </PageHero>

      {/* Intro + detail card */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              overline={`${area.state} Specialists`}
              title={`Your trusted ${area.abbr} conveyancing team`}
              intro={area.body}
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {area.highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-cream-300 bg-white p-5 shadow-soft">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                      <Icon name="badge-check" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-navy-800">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{h.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-cream-300 bg-white shadow-card">
              <div className="bg-navy-gradient px-7 py-6 text-white">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold">{area.state}</h3>
                  <span className="font-serif text-4xl font-semibold text-rose-300">
                    {area.abbr}
                  </span>
                </div>
                <p className="mt-1 text-sm text-cream-200/80">Conveyancing at a glance</p>
              </div>
              <ul className="divide-y divide-cream-300">
                {detailRows.map((row) => (
                  <li key={row.label} className="flex items-start gap-4 px-7 py-4">
                    <Icon name={row.icon} className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate">
                        {row.label}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-navy-800">{row.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-cream-300 p-5">
                <Button to="/get-a-quote" className="w-full" withArrow>
                  Get My {area.abbr} Quote
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Services in this state */}
      <Section tone="white">
        <SectionHeading
          overline="Our Services"
          title={`Conveyancing services across ${area.state}`}
          intro={`Whether you're buying, selling, or transferring property in ${area.city} or regional ${area.abbr}, our fixed-fee specialists have you covered.`}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 80}>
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

      {/* Process */}
      <Section tone="cream-200">
        <SectionHeading
          overline="From Quote to Settlement"
          title={`How conveyancing works in ${area.state}`}
        />
        <ProcessSection />
      </Section>

      {/* Testimonials */}
      <Section tone="white">
        <SectionHeading overline="Client Stories" title="Trusted across the state" />
        <Testimonials />
      </Section>

      <CtaBand title={`Ready to Begin Your ${area.abbr} Property Journey?`} />
    </>
  )
}
