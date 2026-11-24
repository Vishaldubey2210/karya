'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

export default function HowItWorksWorkflow() {
  const { t } = useLanguage()

  const steps = [
    {
      step: '01',
      title: 'Share Your Requirements',
      description: 'Submit your project brief, specifications, academic guidelines, or technical requirements through our structured estimate form.',
      detail: 'Scope evaluation & timeline feasibility',
      badge: 'Step 1: Scoping',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
    {
      step: '02',
      title: 'Get Matched with Experts',
      description: 'We assign a dedicated team specialized in your exact domain — whether academic research, full-stack web, AI, or digital growth.',
      detail: 'Domain-specific technical alignment',
      badge: 'Step 2: Team Match',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      step: '03',
      title: 'Collaborate & Track Sprints',
      description: 'Receive milestone updates, inspect code commits, and participate in 1-on-1 guided walkthroughs to master every concept and methodology.',
      detail: 'Continuous feedback & mentorship',
      badge: 'Step 3: Execution',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      step: '04',
      title: 'Review & Full IP Delivery',
      description: 'Inspect the complete, verified deliverables package — complete with documentation, Turnitin reports, full source code, and post-delivery revision warranty.',
      detail: 'Complete ownership & 100% IP rights',
      badge: 'Step 4: Delivery',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="workflow"
      aria-label="How Karya Saarthi Works"
      className="scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-white dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden"
    >
      <div id="how-it-works" className="scroll-mt-44 md:scroll-mt-52" />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
            <span>Clear, Predictable Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-tight font-heading mb-4">
            How Karya Saarthi Works
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            A transparent four-step process designed to turn complex objectives into high-quality, verified results.
          </p>
        </div>

        {/* Steps Grid with Modern Icons & Generous Whitespace */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 relative">
          {steps.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between rounded-3xl bg-slate-50/70 dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 hover:border-teal-400 dark:hover:border-teal-500/50 p-6 sm:p-7 shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out text-left"
            >
              <div>
                {/* Step Top Row with Icon & Number */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#183B6B] border border-teal-100 dark:border-slate-500/40 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    {s.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-300 dark:text-slate-600 font-mono">
                    {s.step}
                  </span>
                </div>

                <span className="text-[10.5px] font-bold tracking-wider uppercase text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/70 border border-teal-200/60 dark:border-teal-800/80 px-2 py-0.5 rounded-md inline-block mb-2">
                  {s.badge}
                </span>

                <h3 className="text-lg font-bold text-slate-900 dark:text-[#E2E8F0] group-hover:text-[#0D9488] transition-colors mb-2.5 font-heading">
                  {s.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {s.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <span className="truncate">{s.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Callout Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-50 via-white to-emerald-50 dark:from-[#112D4E] dark:via-[#163864] dark:to-[#112D4E] border border-teal-200/80 dark:border-slate-500/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#E2E8F0] font-heading">
              Ready to start your project with verified specialists?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Receive a detailed milestone breakdown and transparent estimate within 24 hours.
            </p>
          </div>
          <Link
            href="/services"
            className="bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-semibold px-6 py-3 rounded-full shadow-lg shadow-emerald-500/20 text-xs sm:text-sm transition-all hover:-translate-y-0.5 shrink-0 inline-flex items-center justify-center gap-1.5"
          >
            Start Scoping Now →
          </Link>
        </div>
      </div>
    </section>
  )
}
