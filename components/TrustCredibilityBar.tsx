'use client'

import { motion } from 'framer-motion'

const PARTNER_LOGOS = [
  { name: 'University of Delhi', type: 'University', badge: 'DU' },
  { name: 'IIT Delhi Alumni', type: 'Technology Institute', badge: 'IITD' },
  { name: 'Amity University', type: 'University', badge: 'AMITY' },
  { name: 'Oxford University Network', type: 'Global Research', badge: 'OXFORD' },
  { name: 'Stanford University Scholars', type: 'Scholars Network', badge: 'STANFORD' },
  { name: 'Tata Consultancy Services', type: 'Enterprise Client', badge: 'TCS' },
  { name: 'Infosys Tech Hub', type: 'Digital Enterprise', badge: 'INFOSYS' },
  { name: 'Microsoft Student Ambassadors', type: 'Student Community', badge: 'MICROSOFT' },
]

export default function TrustCredibilityBar() {
  return (
    <section
      aria-label="Trust and Credibility"
      className="py-16 md:py-20 bg-white dark:bg-[#050D1A] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors duration-200"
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

        {/* Grayscale Logo Strip - Trusted by 2,000+ */}
        <div className="mt-14 pt-10 border-t border-slate-200/70 dark:border-slate-800 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-6">
            Trusted by 2,000+ Students &amp; Professionals from Top Global Institutions &amp; Enterprises
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            {PARTNER_LOGOS.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200/70 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 transition-colors"
              >
                <span className="w-6 h-6 rounded-md bg-[#159B83]/15 text-[#159B83] text-[10px] font-black flex items-center justify-center tracking-tighter">
                  {item.badge.slice(0, 3)}
                </span>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
