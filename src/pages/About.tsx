import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import type { IconName } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import CtaBand from '@/components/CtaBand'
import { values } from '@/data/content'
import { credentials as creds, stats } from '@/data/site'

const valueIcons: IconName[] = ['compass', 'eye', 'scale', 'heart']

export default function About() {
  return (
    <>
      <Seo
        title="About Guild Conveyancing"
        description="Guild Conveyancing was founded on a simple belief: that every client deserves expert legal guidance, transparent pricing, and genuine care throughout one of life's most significant transactions."
      />

      <PageHero
        overline="Our Story"
        title="About Guild Conveyancing"
        intro="Guild Conveyancing delivers expert, fixed-fee conveyancing across South Australia and Victoria — from contract to settlement with mastery and care."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        image="/images/consult.jpg"
      />

      {/* Mission */}
      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl shadow-lift">
              <img
                src="/images/keys.jpg"
                alt="Handing over the keys after a successful settlement"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              overline="Our Mission"
              title="Expert guidance, transparent pricing, genuine care"
              intro="Guild Conveyancing was founded on a simple belief: that every client deserves expert legal guidance, transparent pricing, and genuine care throughout one of life's most significant transactions."
            />
            <p className="mt-6 text-pretty leading-relaxed text-slate">
              We are a specialist conveyancing practice licensed in both South Australia and Victoria.
              We focus exclusively on property conveyancing — it’s all we do, and we do it
              exceptionally well. From your first home purchase to complex property transfers, we
              handle every detail so you can move forward with confidence.
            </p>
            <Reveal delay={150}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/why-guild" variant="secondary" withArrow>
                  Why Choose Guild
                </Button>
                <Button to="/contact" variant="ghost" withArrow>
                  Get in Touch
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Stats band */}
      <section className="bg-navy-gradient py-16 text-white">
        <div className="mx-auto grid max-w-container grid-cols-2 gap-8 px-6 sm:px-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <div className="font-serif text-4xl font-semibold text-rose-300 sm:text-5xl">
                {s.num}
              </div>
              <div className="mt-2 text-sm font-medium uppercase tracking-wide text-cream-200/75">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <Section tone="white">
        <SectionHeading
          overline="Our Values"
          title="The principles behind every matter"
          intro="These values guide how we work — and how we treat the people who trust us with their property."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-cream-300 bg-cream-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:bg-white hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-gradient text-white shadow-rose">
                  <Icon name={valueIcons[i] ?? 'check'} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy-800">{v.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-slate">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Credentials */}
      <Section tone="cream-200">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading
            align="left"
            overline="Our Credentials"
            title="Licensed, insured, and accountable"
            intro="Guild Conveyancing is fully licensed and insured to act for you in both South Australia and Victoria."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {creds.map((c, i) => (
              <Reveal key={c} delay={i * 70}>
                <div className="flex items-start gap-4 rounded-2xl border border-cream-300 bg-white p-6 shadow-soft">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-gradient text-rose-300">
                    <Icon name="shield" className="h-6 w-6" />
                  </span>
                  <p className="font-medium leading-snug text-navy-700">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand title="Ready to Get Started?" />
    </>
  )
}
