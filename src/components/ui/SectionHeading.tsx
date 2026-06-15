import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function SectionHeading({
  overline,
  title,
  intro,
  align = 'center',
  invert = false,
  className = '',
}: {
  overline?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'center' | 'left'
  invert?: boolean
  className?: string
}) {
  const centered = align === 'center'
  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {overline && (
        <Reveal>
          <span
            className={`overline ${centered ? 'overline-center justify-center' : ''} ${
              invert ? 'text-rose-300' : ''
            }`}
          >
            {overline}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={`mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-5xl ${
            invert ? 'text-white' : 'text-navy-800'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={160}>
          <p
            className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${
              invert ? 'text-cream-200/80' : 'text-slate'
            }`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  )
}
