import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import type { IconName } from '@/components/ui/Icon'
import QuoteForm from '@/components/QuoteForm'
import { site } from '@/data/site'

const cards: { icon: IconName; label: string; value: string; sub?: string; href?: string }[] = [
  {
    icon: 'phone',
    label: 'Call Us',
    value: site.phoneDisplay,
    sub: site.phone,
    href: site.phoneHref,
  },
  {
    icon: 'mail',
    label: 'Email Us',
    value: site.email,
    sub: 'We reply promptly',
    href: site.emailHref,
  },
  {
    icon: 'clock',
    label: 'Office Hours',
    value: 'Mon – Fri',
    sub: '9:00am – 5:30pm',
  },
  {
    icon: 'map-pin',
    label: 'Service Areas',
    value: 'Adelaide & SA',
    sub: 'Melbourne & VIC',
  },
]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Guild Conveyancing"
        description="Get in touch with Guild Conveyancing. Call 1300 484 531 or email info@guildconveyancing.com.au for expert, fixed-fee conveyancing across SA and VIC."
      />

      <PageHero
        overline="Contact Us"
        title="Get in touch with Guild Conveyancing"
        intro="Have a question or ready to begin? Our licensed conveyancers are here to help across South Australia and Victoria."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        image="/images/keys.jpg"
      />

      {/* Contact cards */}
      <Section tone="cream" className="!pb-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const inner = (
              <div className="group flex h-full flex-col rounded-2xl border border-cream-300 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-gradient text-rose-300 transition-colors group-hover:text-rose-200">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <span className="mt-5 text-xs font-semibold uppercase tracking-wide text-rose-600">
                  {c.label}
                </span>
                <span className="mt-2 font-serif text-lg font-semibold text-navy-800">
                  {c.value}
                </span>
                {c.sub && <span className="mt-0.5 text-sm text-slate">{c.sub}</span>}
              </div>
            )
            return (
              <Reveal key={c.label} delay={i * 70}>
                {c.href ? <a href={c.href}>{inner}</a> : inner}
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* Form + info */}
      <Section tone="cream">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              overline="Send a Message"
              title="Request your fixed-fee quote"
              intro="Tell us about your property matter and we’ll send a detailed, fixed-fee quote — usually within 30 seconds, with no obligation."
            />
            <div className="mt-8 space-y-5">
              {[
                'Specialist conveyancers licensed in SA & VIC',
                'Fixed fees with no hidden costs',
                'Guaranteed prompt communication',
                'Digital-first — no office visit required',
              ].map((p) => (
                <Reveal key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-gradient text-white">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                  <span className="text-pretty leading-relaxed text-navy-700">{p}</span>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-cream-300 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <Icon name="phone" className="h-5 w-5 text-rose-500" />
                <span className="text-sm font-medium text-navy-700">
                  Prefer to talk? Call us on{' '}
                  <a href={site.phoneHref} className="font-semibold text-rose-600">
                    {site.phone}
                  </a>
                </span>
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </Section>
    </>
  )
}
