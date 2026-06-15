import { useState, type FormEvent } from 'react'
import Icon from './ui/Icon'
import { site } from '@/data/site'

const inputBase =
  'w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-navy-800 placeholder:text-slate/50 transition-colors focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200'
const labelBase = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700'

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-cream-300 bg-white p-8 text-center shadow-card sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-gradient text-white shadow-rose">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.2} />
        </div>
        <h3 className="mt-6 font-serif text-2xl font-semibold text-navy-800">
          Quote Request Received!
        </h3>
        <p className="mx-auto mt-3 max-w-md text-pretty text-slate">
          Thank you — your fixed-fee quote will be emailed to you shortly. If you don't receive it
          within a few minutes, please check your spam folder or call us on {site.phone}.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-rose-600 hover:text-rose-700"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-cream-300 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelBase} htmlFor="name">
            Full Name
          </label>
          <input id="name" required className={inputBase} placeholder="Jane Citizen" />
        </div>
        <div>
          <label className={labelBase} htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            className={inputBase}
            placeholder="jane@example.com"
          />
        </div>
        <div>
          <label className={labelBase} htmlFor="phone">
            Phone Number
          </label>
          <input id="phone" className={inputBase} placeholder="0400 000 000" />
        </div>
        <div>
          <label className={labelBase} htmlFor="state">
            State
          </label>
          <select id="state" className={inputBase} defaultValue="">
            <option value="" disabled>
              Select a state
            </option>
            <option>South Australia</option>
            <option>Victoria</option>
          </select>
        </div>
        <div>
          <label className={labelBase} htmlFor="matter">
            Matter Type
          </label>
          <select id="matter" className={inputBase} defaultValue="">
            <option value="" disabled>
              Select matter type
            </option>
            <option>Buying property</option>
            <option>Selling property</option>
            <option>Contract review</option>
            <option>Off the plan</option>
            <option>Property transfer</option>
          </select>
        </div>
        <div>
          <label className={labelBase} htmlFor="price">
            Property Price (approx.)
          </label>
          <input id="price" className={inputBase} placeholder="$650,000" />
        </div>
      </div>

      {!compact && (
        <div className="mt-5">
          <label className={labelBase} htmlFor="message">
            Tell us about your property matter
          </label>
          <textarea
            id="message"
            rows={4}
            className={inputBase}
            placeholder="Tell us about your property matter..."
          />
        </div>
      )}

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-rose-gradient px-8 py-4 text-[15px] font-semibold text-white shadow-rose transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
      >
        Get My Fixed-Fee Quote
        <Icon
          name="arrow-right"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate">
        <Icon name="lock" className="h-3.5 w-3.5 text-rose-500" />
        Your details are secure. Fixed fee emailed in under 30 seconds. No obligation.
      </p>
    </form>
  )
}
