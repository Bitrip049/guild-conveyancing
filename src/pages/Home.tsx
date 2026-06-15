import { Link } from 'react-router-dom'
import Seo from '@/components/Seo'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import Hero from '@/components/sections/Hero'
import ServicesGrid from '@/components/sections/ServicesGrid'
import WhyGuildSection from '@/components/sections/WhyGuildSection'
import ProcessSection from '@/components/sections/ProcessSection'
import Testimonials from '@/components/sections/Testimonials'
import AreasSection from '@/components/sections/AreasSection'
import FaqAccordion from '@/components/FaqAccordion'
import CtaBand from '@/components/CtaBand'
import { credentials } from '@/data/site'
import { faqs } from '@/data/content'

const aboutPoints = [
  'Specialist conveyancers — it’s all we do, and we do it exceptionally well',
  'Dual-licensed across South Australia and Victoria',
  'Fixed-fee certainty with searches passed on at cost',
  'Digital settlements through PEXA — no office visits required',
]

export default function Home() {
  return (
    <>
      <Seo
        title="Property Conveyancers in South Australia & Victoria"
        description="Guild Conveyancing offers expert, fixed-fee conveyancing services across South Australia and Victoria. From contract to settlement, handled with mastery and care."
      />

      <Hero />

      {/* Credentials strip */}
      <div className="border-y border-cream-300 bg-white">
        <Container>
          <div className="grid gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c) => (
              <div key={c} className="flex items-center gap-3 px-2">
                <Icon name="badge-check" className="h-5 w-5 shrink-0 text-rose-500" />
                <span className="text-sm font-medium text-navy-700">{c}</span>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* About snippet */}
      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-lift">
              <img
                src="/images/consult.jpg"
                alt="A couple meeting with a Guild Conveyancing specialist"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-2 rounded-2xl border border-cream-300 bg-white p-5 shadow-card sm:-right-6">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-gradient text-white shadow-rose">
                  <Icon name="handshake" className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-serif text-2xl font-semibold text-navy-800">500+</div>
                  <div className="text-xs font-medium uppercase tracking-wide text-slate">
                    Settlements completed
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              overline="About Guild Conveyancing"
              title="A specialist practice built on trust and precision"
              intro="Guild Conveyancing is a specialist conveyancing practice licensed in both South Australia and Victoria. We focus exclusively on property conveyancing — it’s all we do, and we do it exceptionally well."
            />
            <ul className="mt-8 space-y-4">
              {aboutPoints.map((p, i) => (
                <Reveal key={p} delay={i * 70} as="li" className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-gradient text-white">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                  <span className="text-pretty leading-relaxed text-navy-700">{p}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button to="/about" variant="secondary" withArrow>
                  Our Story
                </Button>
                <Button to="/why-guild" variant="ghost" withArrow>
                  Why Choose Guild
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section tone="white">
        <SectionHeading
          overline="Our Services"
          title="Expert conveyancing for every property matter"
          intro="From your first home purchase to complex property transfers — Guild Conveyancing handles every detail across South Australia and Victoria."
        />
        <ServicesGrid />
      </Section>

      {/* Why Guild */}
      <Section tone="cream">
        <SectionHeading
          overline="Why Guild"
          title="What sets Guild apart"
          intro="Discover what sets Guild apart — from our fixed-fee guarantee to our deep SA and VIC expertise."
        />
        <WhyGuildSection />
      </Section>

      {/* Process */}
      <Section tone="white">
        <SectionHeading
          overline="From Quote to Settlement"
          title="Our simple, four-step process"
          intro="We make conveyancing straightforward. Here’s how we guide you from your first quote to a seamless settlement."
        />
        <ProcessSection />
        <Reveal delay={200}>
          <div className="mt-12 text-center">
            <Button to="/our-process" variant="secondary" withArrow>
              See the full process
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* Areas */}
      <Section tone="cream-200">
        <SectionHeading
          overline="Areas We Serve"
          title="Dual-state conveyancing specialists"
          intro="Licensed and experienced across two states — wherever your property is, we have you covered."
        />
        <AreasSection />
      </Section>

      {/* Testimonials */}
      <Section tone="white">
        <SectionHeading
          overline="Client Stories"
          title="What our clients say"
          intro="We’re proud to guide South Australians and Victorians through one of life’s most significant transactions."
        />
        <Testimonials />
      </Section>

      {/* FAQ preview */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              overline="Client FAQ"
              title="Answers to common questions"
              intro="Everything you need to know about conveyancing in South Australia and Victoria."
            />
            <Reveal delay={200}>
              <Link
                to="/faq"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-rose-600 hover:text-rose-700"
              >
                View all frequently asked questions
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <FaqAccordion items={faqs.slice(0, 5)} />
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
