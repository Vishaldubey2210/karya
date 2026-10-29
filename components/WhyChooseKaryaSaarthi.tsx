const DIFFERENTIATORS = [
  {
    step: '01',
    title: 'Relevant Technical Expertise',
    description: 'Direct collaboration with specialists who have domain-specific backgrounds in computer science, business analytics, academic research, and digital marketing.',
    icon: '🎯',
    tag: 'Domain Specialists',
  },
  {
    step: '02',
    title: 'Structured Project Execution',
    description: 'Every project follows an agreed roadmap with transparent intermediate milestones, preventing eleventh-hour surprises or missed delivery windows.',
    icon: '📐',
    tag: 'Milestone Roadmaps',
  },
  {
    step: '03',
    title: 'Transparent Communication',
    description: 'Honest assessments from day one. If a requested deadline or technical requirement is unrealistic, we advise you up front rather than overpromising.',
    icon: '💬',
    tag: 'Honest Scoping',
  },
  {
    step: '04',
    title: 'Comprehensive Deliverables',
    description: 'We deliver complete packages: clean documented source code, reproducible analysis datasets, properly formatted academic texts, and setup instructions.',
    icon: '📦',
    tag: 'Production Quality',
  },
  {
    step: '05',
    title: 'Learning & Guided Walkthroughs',
    description: 'We do not simply hand over files and vanish. We offer guided sessions to explain the technical decisions, codebase logic, or thesis arguments in detail.',
    icon: '💡',
    tag: '1-on-1 Walkthroughs',
  },
  {
    step: '06',
    title: 'Defined Revision & Support Policies',
    description: 'Clear post-delivery support windows and structured revision policies to ensure all delivered work aligns precisely with your original agreed specifications.',
    icon: '🛡️',
    tag: 'Guaranteed Support',
  },
]

export default function WhyChooseKaryaSaarthi() {
  return (
    <section
      aria-label="Why Choose Karya Saarthi"
      className="py-20 md:py-28 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      {/* Ambient background glow (Linear / Stripe style) */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-3.5 py-1.5 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
            Our Core Principles
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            Why Choose Karya Saarthi
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 mt-3 font-normal max-w-xl mx-auto"
            style={{ color: '#334155' }}
          >
            We bridge the gap between quality project execution and genuine comprehension.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DIFFERENTIATORS.map((item, idx) => {
            const isGold = idx % 2 === 1
            const tagStyle = isGold
              ? 'text-amber-800 bg-amber-50 border-amber-200'
              : 'text-teal-800 bg-teal-50 border-teal-200'

            return (
              <div
                key={item.step}
                className="group relative rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/90 hover:border-indigo-300/80 p-7 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-500/5 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle top edge glow on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 group-hover:border-indigo-200 group-hover:bg-indigo-50/50 flex items-center justify-center text-2xl shadow-xs transition-all duration-300 group-hover:scale-110">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-slate-400 group-hover:text-indigo-600 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <div className="mb-2">
                    <span className={`text-[10px] font-semibold tracking-wider uppercase ${tagStyle} border px-2 py-0.5 rounded-md inline-block mb-2`}>
                      {item.tag}
                    </span>
                    <h3
                      className="text-lg font-bold text-slate-900 group-hover:text-indigo-950 transition-colors"
                      style={{ color: '#0f172a' }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal mt-2"
                    style={{ color: '#334155' }}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>Verified Standard</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                    Active
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
