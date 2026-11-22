'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Building2, Award } from 'lucide-react'

const PARTNER_LOGOS = [
  { name: 'University of Delhi', type: 'Central University', icon: GraduationCap },
  { name: 'IIT Delhi Alumni', type: 'Tech & Research', icon: Award },
  { name: 'Amity University', type: 'University Network', icon: GraduationCap },
  { name: 'Oxford University Network', type: 'Global Research', icon: GraduationCap },
  { name: 'Stanford University Scholars', type: 'Scholars Community', icon: Award },
  { name: 'Tata Consultancy Services', type: 'Enterprise Client', icon: Building2 },
  { name: 'Infosys Tech Hub', type: 'Digital Enterprise', icon: Building2 },
  { name: 'Microsoft Student Ambassadors', type: 'Global Community', icon: Award },
]

export default function TrustCredibilityBar() {
  return (
    <section
      aria-label="Trust and Credibility"
      className="py-10 md:py-14 bg-white dark:bg-[#050D1A] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors duration-200"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 4 Credibility Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1120] hover:bg-white dark:hover:bg-[#0E1626] border border-slate-200/80 dark:border-slate-800 hover:border-teal-400/50 shadow-xs hover:shadow-lg hover:shadow-teal-900/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/40 group-hover:border-amber-300 group-hover:bg-amber-50 flex items-center justify-center text-amber-600 dark:text-amber-400 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              ⚡
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0B2545] dark:group-hover:text-teal-400 transition-colors">
                End-to-End Delivery
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5 text-slate-600 dark:text-slate-400">
                Structured execution from initial requirements and architecture to production-ready deliverables.
              </p>
            </div>
          </div>

          <div className="group p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1120] hover:bg-white dark:hover:bg-[#0E1626] border border-slate-200/80 dark:border-slate-800 hover:border-teal-400/50 shadow-xs hover:shadow-lg hover:shadow-teal-900/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-teal-200/80 dark:border-teal-800/60 bg-teal-50/40 group-hover:border-teal-300 group-hover:bg-teal-50 flex items-center justify-center text-teal-600 dark:text-teal-400 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              🎓
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0B2545] dark:group-hover:text-teal-400 transition-colors">
                Guided Comprehension
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5 text-slate-600 dark:text-slate-400">
                We walk you through every module, paper section, and code commit so you understand how it was built.
              </p>
            </div>
          </div>

          <div className="group p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1120] hover:bg-white dark:hover:bg-[#0E1626] border border-slate-200/80 dark:border-slate-800 hover:border-teal-400/50 shadow-xs hover:shadow-lg hover:shadow-teal-900/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700 bg-slate-100/60 group-hover:border-slate-400 group-hover:bg-slate-100 flex items-center justify-center text-[#00163d] dark:text-slate-200 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              🛠️
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0B2545] dark:group-hover:text-teal-400 transition-colors">
                Multi-Stack Expertise
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5 text-slate-600 dark:text-slate-400">
                Specialized teams for full-stack engineering, academic research, UI/UX design, and digital growth.
              </p>
            </div>
          </div>

          <div className="group p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0A1120] hover:bg-white dark:hover:bg-[#0E1626] border border-slate-200/80 dark:border-slate-800 hover:border-teal-400/50 shadow-xs hover:shadow-lg hover:shadow-teal-900/5 hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-teal-200/80 dark:border-teal-800/60 bg-teal-50/40 group-hover:border-teal-300 group-hover:bg-teal-50 flex items-center justify-center text-teal-600 dark:text-teal-400 text-2xl flex-shrink-0 shadow-xs group-hover:scale-110 transition-all duration-300">
              🔒
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0B2545] dark:group-hover:text-teal-400 transition-colors">
                Transparent &amp; Confidential
              </h3>
              <p className="text-xs leading-relaxed font-normal mt-1.5 text-slate-600 dark:text-slate-400">
                Clear scope definitions, defined revision policies, and strict NDA-level project confidentiality.
              </p>
            </div>
          </div>
        </div>

        {/* Symmetric 4x2 Institutional Trust Grid */}
        <div className="mt-10 pt-8 sm:mt-12 sm:pt-9 border-t border-slate-200/80 dark:border-slate-800/80 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-6">
            Trusted by 2,000+ Students &amp; Professionals from Top Global Institutions &amp; Enterprises
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
            {PARTNER_LOGOS.map((item, i) => {
              const IconComponent = item.icon
              return (
                <div
                  key={i}
                  className="group p-3 sm:px-4 sm:py-3 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 shadow-xs hover:shadow-md hover:border-emerald-500/40 dark:hover:border-emerald-400/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 text-left cursor-default"
                  title={`${item.name} • ${item.type}`}
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 group-hover:text-[#0E9E83] dark:group-hover:text-emerald-300 transition-colors leading-snug truncate">
                      {item.name}
                    </p>
                    <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-none mt-0.5 truncate font-normal">
                      {item.type}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
