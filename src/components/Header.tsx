import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '@/data/site'
import Container from './ui/Container'
import Logo from './ui/Logo'
import Icon from './ui/Icon'
import { Button } from './ui/Button'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const light = !scrolled && !mobileOpen

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div
        className={`hidden transition-all duration-300 lg:block ${
          scrolled ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="bg-navy-900 text-cream-200">
          <Container className="flex h-10 items-center justify-between text-[13px]">
            <div className="flex items-center gap-6">
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-rose-300">
                <Icon name="phone" className="h-3.5 w-3.5 text-rose-400" />
                <span className="font-medium">{site.phone}</span>
              </a>
              <a href={site.emailHref} className="flex items-center gap-2 hover:text-rose-300">
                <Icon name="mail" className="h-3.5 w-3.5 text-rose-400" />
                <span>{site.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-2 text-cream-200/80">
              <Icon name="clock" className="h-3.5 w-3.5 text-rose-400" />
              <span>{site.hours}</span>
            </div>
          </Container>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 ease-smooth ${
          light
            ? 'bg-transparent'
            : 'bg-cream/90 shadow-soft backdrop-blur-md supports-[backdrop-filter]:bg-cream/80'
        }`}
      >
        <Container className="flex h-[76px] items-center justify-between gap-4">
          <Logo invert={light} />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      light
                        ? 'text-cream-100 hover:text-white'
                        : 'text-navy-700 hover:text-rose-600'
                    }`}
                    aria-expanded={openMenu === item.label}
                  >
                    {item.label}
                    <Icon
                      name="chevron-down"
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        openMenu === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 transition-all duration-200 ${
                      openMenu === item.label
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-cream-300 bg-white p-2 shadow-lift">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="group flex flex-col rounded-xl px-4 py-3 transition-colors hover:bg-cream-200"
                        >
                          <span className="flex items-center justify-between text-sm font-semibold text-navy-800 group-hover:text-rose-600">
                            {child.label}
                            <Icon
                              name="arrow-right"
                              className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                            />
                          </span>
                          {child.desc && (
                            <span className="mt-0.5 text-xs text-slate">{child.desc}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to!}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      light
                        ? 'text-cream-100 hover:text-white'
                        : 'text-navy-700 hover:text-rose-600'
                    } ${isActive ? (light ? 'text-white' : '!text-rose-600') : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Button to="/get-a-quote" size="md" className="hidden sm:inline-flex" withArrow>
              Get Free Quote
            </Button>
            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden ${
                light ? 'text-white hover:bg-white/10' : 'text-navy-800 hover:bg-cream-200'
              }`}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <Icon name={mobileOpen ? 'x' : 'menu'} className="h-6 w-6" />
            </button>
          </div>
        </Container>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-cream transition-all duration-300 xl:hidden ${
          mobileOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        <Container className="flex flex-col py-6">
          <nav className="flex flex-col divide-y divide-cream-300">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className="py-1">
                  <button
                    onClick={() =>
                      setMobileExpanded((v) => (v === item.label ? null : item.label))
                    }
                    className="flex w-full items-center justify-between py-3 text-left font-serif text-lg text-navy-800"
                  >
                    {item.label}
                    <Icon
                      name="chevron-down"
                      className={`h-5 w-5 text-rose-500 transition-transform duration-300 ${
                        mobileExpanded === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      mobileExpanded === item.label
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-1 pb-3 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="rounded-lg py-2.5 pl-3 text-[15px] font-medium text-slate hover:text-rose-600"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to!}
                  end={item.to === '/'}
                  className="py-4 font-serif text-lg text-navy-800"
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <Button to="/get-a-quote" size="lg" withArrow>
              Get Your Free Quote
            </Button>
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-navy-200 py-3.5 font-semibold text-navy-800"
            >
              <Icon name="phone" className="h-4 w-4 text-rose-500" />
              {site.phone}
            </a>
          </div>
        </Container>
      </div>
    </header>
  )
}
