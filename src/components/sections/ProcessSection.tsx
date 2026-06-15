import Reveal from '../ui/Reveal'
import { processSteps } from '@/data/content'

export default function ProcessSection() {
  return (
    <div className="mt-16">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <Reveal key={step.num} delay={i * 90}>
            <div className="group relative h-full">
              {/* Connector line */}
              {i < processSteps.length - 1 && (
                <span className="absolute left-[3.25rem] top-7 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-rose-300/60 to-transparent lg:block" />
              )}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-rose-200 bg-white font-serif text-xl font-semibold text-rose-600 shadow-soft transition-all duration-300 group-hover:bg-rose-gradient group-hover:text-white">
                {step.num}
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-navy-800">{step.title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-slate">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
