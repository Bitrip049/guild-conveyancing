import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Container from './ui/Container'
import Reveal from './ui/Reveal'
import Icon from './ui/Icon'

export type Crumb = { label: string; to?: string }

export default function PageHero({
  overline,
  title,
  intro,
  crumbs,
  image,
  children,
}: {
  overline?: string
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  image?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-800/70" />
        </>
      ) : (
        <div className="bg-grid absolute inset-0 opacity-60" />
      )}
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-rose-500/15 blur-3xl" />

      <Container className="relative">
        {crumbs && (
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-cream-200/70">
              {crumbs.map((c, i) => (
                <span key={c.label} className="flex items-center gap-2">
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-rose-300">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-rose-300">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && (
                    <Icon name="chevron-down" className="h-3 w-3 -rotate-90 text-cream-200/40" />
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        <div className="max-w-3xl">
          {overline && (
            <Reveal>
              <span className="overline text-rose-300">{overline}</span>
            </Reveal>
          )}
          <Reveal delay={80}>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
          </Reveal>
          {intro && (
            <Reveal delay={150}>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-cream-200/85">
                {intro}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={220}>
              <div className="mt-9">{children}</div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}
