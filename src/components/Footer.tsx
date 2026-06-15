import { Link } from 'react-router-dom'
import Container from './ui/Container'
import Icon from './ui/Icon'
import { site } from '@/data/site'
import { services } from '@/data/content'

const company = [
  { label: 'Our Story', to: '/about' },
  { label: 'Why Guild', to: '/why-guild' },
  { label: 'Our Process', to: '/our-process' },
  { label: 'Resources', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

const areas = [
  { label: 'Conveyancing in South Australia', to: '/areas/south-australia' },
  { label: 'Conveyancing in Victoria', to: '/areas/victoria' },
  { label: 'Resources', to: '/resources' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-cream-200/80">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <Container className="relative">
        {/* Top */}
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                <img src="/logo.png" alt="" className="h-9 w-9 object-contain" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold text-white">
                  Guild Conveyancing
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-rose-400">
                  Mastery in Property Transfers
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-cream-200/70">
              Expert, fixed-fee conveyancing across South Australia and Victoria. From contract to
              settlement, we handle every detail with precision and care.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['CBS SA Licensed', 'BLA VIC Licensed', 'PEXA Certified'].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-cream-200/80"
                >
                  <Icon name="shield" className="h-3.5 w-3.5 text-rose-400" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="transition-colors hover:text-rose-300">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-white">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {company.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="transition-colors hover:text-rose-300">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-white">Get in Touch</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 hover:text-rose-300">
                  <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>
                    {site.phoneDisplay}
                    <span className="block text-cream-200/60">{site.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-start gap-3 hover:text-rose-300">
                  <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{site.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  {site.locations.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Secondary links row */}
        <div className="border-t border-white/10 py-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {areas.map((a) => (
              <li key={a.to}>
                <Link to={a.to} className="transition-colors hover:text-rose-300">
                  {a.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-cream-200/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Guild Conveyancing. All rights reserved.</p>
          <p>
            Licensed by Consumer &amp; Business Services SA and the Business Licensing Authority of
            Victoria.
          </p>
        </div>
      </Container>
    </footer>
  )
}
