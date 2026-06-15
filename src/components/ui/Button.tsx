import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Icon from './Icon'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline-light'
type Size = 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2.5 font-sans font-semibold tracking-wide transition-all duration-300 ease-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2'

const sizes: Record<Size, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-[15px]',
}

const variants: Record<Variant, string> = {
  primary:
    'rounded-full bg-rose-gradient text-white shadow-rose hover:shadow-lift hover:-translate-y-0.5',
  secondary:
    'rounded-full bg-navy-800 text-white hover:bg-navy-700 hover:-translate-y-0.5 shadow-soft',
  ghost:
    'rounded-full text-navy-800 hover:text-rose-600',
  'outline-light':
    'rounded-full border border-white/35 text-white hover:bg-white/10 hover:border-white/60',
}

type CommonProps = {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  withArrow?: boolean
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  withArrow = false,
  to,
  href,
  onClick,
  type,
}: CommonProps & {
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {withArrow && (
        <Icon
          name="arrow-right"
          className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    )
  }
  return (
    <button type={type ?? 'button'} onClick={onClick} className={classes}>
      {inner}
    </button>
  )
}

export default Button
