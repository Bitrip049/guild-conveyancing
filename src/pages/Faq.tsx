import { useState } from 'react'
import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import FaqAccordion from '@/components/FaqAccordion'
import CtaBand from '@/components/CtaBand'
import { faqs } from '@/data/content'

const categories = ['All', 'General', 'Fees', 'Process', 'South Australia', 'Victoria', 'Digital']

export default function Faq() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? faqs : faqs.filter((f) => f.category === active)

  return (
    <>
      <Seo
        title="Frequently Asked Questions"
        description="Everything you need to know about conveyancing in South Australia and Victoria — fees, process, Form 1, Section 32, PEXA, stamp duty, and more."
      />

      <PageHero
        overline="Client FAQ"
        title="Frequently asked questions"
        intro="Everything you need to know about conveyancing in South Australia and Victoria. Can’t find your answer? Our specialists are just a call away."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
        image="/images/consult.jpg"
      />

      <Section tone="cream">
        {/* Category filter */}
        <Reveal>
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active === cat
                    ? 'bg-navy-gradient text-white shadow-soft'
                    : 'border border-cream-300 bg-white text-navy-700 hover:border-rose-200 hover:text-rose-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto max-w-3xl">
          <FaqAccordion key={active} items={filtered} />
        </div>

        {/* Help card */}
        <Reveal delay={150}>
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-cream-300 bg-white p-8 text-center shadow-soft">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-gradient text-white shadow-rose">
              <Icon name="phone" className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-800">
              Need Personalised Advice?
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-pretty text-slate">
              Every property matter is unique. Speak with a licensed conveyancer for advice tailored
              to your situation.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="tel:1300484531"
                className="inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
              >
                <Icon name="phone" className="h-4 w-4 text-rose-300" />
                Call 1300 484 531
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-navy-200 px-6 py-3 text-sm font-semibold text-navy-800 transition-colors hover:border-rose-300 hover:text-rose-600"
              >
                Contact Us
                <Icon name="arrow-right" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand />
    </>
  )
}
