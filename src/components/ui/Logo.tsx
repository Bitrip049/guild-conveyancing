import { Link } from 'react-router-dom'

export default function Logo({
  invert = false,
  className = '',
}: {
  invert?: boolean
  className?: string
}) {
  return (
    <Link
      to="/"
      aria-label="Guild Conveyancing — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-navy-900/5 transition-transform duration-300 ease-smooth group-hover:scale-105 sm:h-[52px] sm:w-[52px]">
        <img
          src="/logo.png"
          alt="Guild Conveyancing logo"
          className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          width={40}
          height={40}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl font-semibold tracking-tight sm:text-[1.4rem] ${
            invert ? 'text-white' : 'text-navy-800'
          }`}
        >
          Guild Conveyancing
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
            invert ? 'text-rose-300' : 'text-rose-600'
          }`}
        >
          Mastery in Property Transfers
        </span>
      </span>
    </Link>
  )
}
