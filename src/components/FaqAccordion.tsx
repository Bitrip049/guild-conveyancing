import { useState } from 'react'
import Icon from './ui/Icon'
import type { Faq } from '@/data/content'

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-cream-300 overflow-hidden rounded-2xl border border-cream-300 bg-white shadow-soft">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream-100 sm:px-7"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg font-semibold text-navy-800">{item.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? 'border-rose-500 bg-rose-gradient text-white'
                    : 'border-cream-300 text-rose-600'
                }`}
              >
                <Icon
                  name="chevron-down"
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-smooth ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-pretty leading-relaxed text-slate sm:px-7">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
