import { Link } from 'react-router-dom'
import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import type { IconName } from '@/components/ui/Icon'
import CtaBand from '@/components/CtaBand'
import { resources } from '@/data/content'

const groups: { key: 'guide' | 'tool' | 'link'; title: string; desc: string; icon: IconName }[] = [
  {
    key: 'guide',
    title: 'Guides',
    desc: 'Plain-English walkthroughs of the conveyancing process.',
    icon: 'file-text',
  },
  {
    key: 'tool',
    title: 'Calculators & Tools',
    desc: 'Estimate stamp duty and costs for your purchase.',
    icon: 'search',
  },
  {
    key: 'link',
    title: 'Government & Registry Links',
    desc: 'Official resources for SA and VIC property matters.',
    icon: 'building',
  },
]

export default function Resources() {
  return (
    <>
      <Seo
        title="Conveyancing Resources"
        description="Guides, tools, and government links to help you navigate your property transaction with confidence across South Australia and Victoria."
      />

      <PageHero
        overline="Conveyancing Resources"
        title="Resources to guide your property journey"
        intro="Guides, tools, and government links to help you navigate your property transaction with confidence."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
        image="/images/consult.jpg"
      />

      {groups.map((group, gi) => {
        const items = resources.filter((r) => r.type === group.key)
        return (
          <Section key={group.key} tone={gi % 2 === 0 ? 'cream' : 'white'}>
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-gradient text-white shadow-rose">
                <Icon name={group.icon} className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-serif text-3xl font-semibold text-navy-800">{group.title}</h2>
                <p className="mt-2 text-slate">{group.desc}</p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((r, i) => {
                const isExternal = !!r.href
                const inner = (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-600">
                        {group.title.split(' ')[0]}
                      </span>
                      <Icon
                        name={isExternal ? 'arrow-up-right' : 'arrow-right'}
                        className="h-5 w-5 text-rose-500 transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-navy-800">
                      {r.title}
                    </h3>
                    <p className="mt-3 flex-1 text-pretty leading-relaxed text-slate">{r.desc}</p>
                  </>
                )
                const classes =
                  'group flex h-full flex-col rounded-2xl border border-cream-300 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-card'
                return (
                  <Reveal key={r.title} delay={(i % 3) * 80}>
                    {isExternal ? (
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={classes}
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link to={r.to!} className={classes}>
                        {inner}
                      </Link>
                    )}
                  </Reveal>
                )
              })}
            </div>
          </Section>
        )
      })}

      <CtaBand title="Still Have Questions?" text="Our specialists are here to help. Get a fixed-fee quote or speak with a licensed conveyancer today." />
    </>
  )
}
