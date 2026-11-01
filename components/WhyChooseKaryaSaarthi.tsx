import React from 'react'

const DIFFERENTIATORS = [
  {
    step: '01',
    title: 'Relevant Technical Expertise',
    description: 'Direct collaboration with specialists who have domain-specific backgrounds in computer science, business analytics, academic research, and digital marketing.',
    tag: 'Domain Specialists',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Structured Project Execution',
    description: 'Every project follows an agreed roadmap with transparent intermediate milestones, preventing eleventh-hour surprises or missed delivery windows.',
    tag: 'Milestone Roadmaps',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m7 15 4-4 4 4 6-6" />
        <circle cx="11" cy="11" r="1" fill="currentColor" />
        <circle cx="15" cy="15" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Transparent Communication',
    description: 'Honest assessments from day one. If a requested deadline or technical requirement is unrealistic, we advise you up front rather than overpromising.',
    tag: 'Honest Scoping',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <line x1="8" y1="9" x2="16" y2="9" />
        <line x1="8" y1="13" x2="13" y2="13" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Comprehensive Deliverables',
    description: 'We deliver complete packages: clean documented source code, reproducible analysis datasets, properly formatted academic texts, and setup instructions.',
    tag: 'Production Quality',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    step: '05',
    title: 'Learning & Guided Walkthroughs',
    description: 'We do not simply hand over files and vanish. We offer guided sessions to explain the technical decisions, codebase logic, or thesis arguments in detail.',
    tag: '1-on-1 Walkthroughs',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    step: '06',
    title: 'Defined Revision & Support Policies',
    description: 'Clear post-delivery support windows and structured revision policies to ensure all delivered work aligns precisely with your original agreed specifications.',
    tag: 'Guaranteed Support',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
]

export default function WhyChooseKaryaSaarthi() {
  return (
    <section
      aria-label="Why Choose Karya Saarthi"
      className="py-20 md:py-28 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-teal-50/40 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#0B2545] bg-[#0B2545]/5 border border-[#0B2545]/15 px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83]" />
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
          {DIFFERENTIATORS.map((item) => {
            return (
              <div
                key={item.step}
                className="group relative rounded-2xl bg-slate-50/60 hover:bg-white border border-slate-200/90 hover:border-[#0E9E83]/60 p-7 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-200/50 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle top edge accent on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0E9E83] via-[#0B2545] to-[#0E9E83] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    {/* Consistent Teal Green Icon Container */}
                    <div className="w-12 h-12 rounded-xl bg-[#0E9E83]/10 border border-[#0E9E83]/20 flex items-center justify-center text-[#0E9E83] shadow-2xs group-hover:bg-[#0E9E83] group-hover:text-white transition-all duration-300 group-hover:scale-105">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-[#0B2545] transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <div className="mb-2">
                    {/* Consistent Unified Tag Styling */}
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#0E9E83] bg-[#0E9E83]/10 border border-[#0E9E83]/20 px-2.5 py-0.5 rounded-md inline-block mb-2.5">
                      {item.tag}
                    </span>
                    <h3
                      className="text-lg font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors"
                      style={{ color: '#0f172a' }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal mt-2"
                    style={{ color: '#334155' }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
