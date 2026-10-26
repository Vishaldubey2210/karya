import Link from 'next/link'

const STEPS = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description: 'Submit your project brief, specifications, academic guidelines, or technical requirements through our structured estimate form.',
    detail: 'Scope evaluation & timeline feasibility',
    badge: 'Step 1: Scoping',
  },
  {
    step: '02',
    title: 'Get Matched with Experts',
    description: 'We assign a dedicated team specialized in your exact domain — whether academic research, full-stack web, or digital growth.',
    detail: 'Domain-specific technical alignment',
    badge: 'Step 2: Team Match',
  },
  {
    step: '03',
    title: 'Collaborate & Track Progress',
    description: 'Receive milestone updates, review intermediate deliverables, and participate in guided walkthroughs to understand every detail.',
    detail: 'Continuous feedback & mentorship',
    badge: 'Step 3: Execution',
  },
  {
    step: '04',
    title: 'Review & Receive Deliverables',
    description: 'Inspect the complete, verified work package — complete with documentation, source files, and post-delivery revision support.',
    detail: 'Complete ownership & satisfaction',
    badge: 'Step 4: Delivery',
  },
]

export default function HowItWorksWorkflow() {
  return (
    <section
      id="how-it-works"
      aria-label="How Karya Saarthi Works"
      className="py-20 md:py-28 bg-slate-50/50 border-b border-slate-200 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-50/40 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-3.5 py-1.5 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            Clear, Predictable Workflow
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            How It Works
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 mt-3 font-normal max-w-xl mx-auto"
            style={{ color: '#334155' }}
          >
            A transparent four-step process designed to turn complex objectives into high-quality, verified results.
          </p>
        </div>

        {/* Steps Grid: 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {/* Subtle horizontal connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-12 left-12 right-12 h-0.5 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-indigo-500/30 z-0"
          />

          {STEPS.map((s, idx) => (
            <div
              key={s.step}
              className="group relative z-10 flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1.5 transition-all duration-300 ease-out text-left"
            >
              <div>
                {/* Step Badge with animated ring on hover */}
                <div className="w-14 h-14 rounded-2xl bg-white border-2 border-indigo-600/90 shadow-sm flex items-center justify-center font-bold text-base text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-indigo-500/25 group-hover:scale-105 transition-all duration-300">
                  {s.step}
                </div>

                <span className="text-[10px] font-semibold text-indigo-600 tracking-wider uppercase bg-indigo-50/80 border border-indigo-100/60 px-2 py-0.5 rounded-md inline-block mb-2">
                  {s.badge}
                </span>

                <h3
                  className="text-lg font-bold text-slate-900 group-hover:text-indigo-950 transition-colors mb-2.5"
                  style={{ color: '#0f172a' }}
                >
                  {s.title}
                </h3>

                <p
                  className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal"
                  style={{ color: '#334155' }}
                >
                  {s.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500 font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="truncate">{s.detail}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Callout (Linear/Apple style) */}
        <div className="mt-16 p-7 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-300 bg-white/10 px-2.5 py-0.5 rounded-full inline-block mb-2">
              Custom Requirements Welcome
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Have an unconventional or multi-disciplinary project?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-normal leading-relaxed">
              Tell our technical specialists what you need and we will evaluate technical scope, milestones, and feasibility up front.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs sm:text-sm shadow-md transition-all duration-200 hover:scale-105 whitespace-nowrap flex items-center gap-2"
          >
            <span>Speak with an Expert</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
