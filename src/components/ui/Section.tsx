import type { ReactNode } from 'react'
import Container from './Container'

type Tone = 'cream' | 'white' | 'navy' | 'cream-200'

const tones: Record<Tone, string> = {
  cream: 'bg-cream text-navy',
  'cream-200': 'bg-cream-200 text-navy',
  white: 'bg-white text-navy',
  navy: 'bg-navy-gradient text-white',
}

export default function Section({
  children,
  tone = 'cream',
  className = '',
  containerClassName = '',
  id,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
  containerClassName?: string
  id?: string
}) {
  return (
    <section
      id={id}
      className={`relative py-20 sm:py-24 lg:py-28 ${tones[tone]} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
