'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

export default function HowItWorksWorkflow() {
  const { t } = useLanguage()

  const steps = [
    {
      step: '01',
      title: t('step1.title', 'Share Your Requirements'),
      description: t('step1.desc', 'Submit your project brief, specifications, academic guidelines, or technical requirements through our structured estimate form.'),
      detail: t('step1.detail', 'Scope evaluation & timeline feasibility'),
      badge: t('step1.badge', 'Step 1: Scoping'),
    },
    {
      step: '02',
      title: t('step2.title', 'Get Matched with Experts'),
      description: t('step2.desc', 'We assign a dedicated team specialized in your exact domain - whether academic research, full-stack web, or digital growth.'),
      detail: t('step2.detail', 'Domain-specific technical alignment'),
      badge: t('step2.badge', 'Step 2: Team Match'),
    },
    {
      step: '03',
      title: t('step3.title', 'Collaborate & Track Progress'),
      description: t('step3.desc', 'Receive milestone updates, review intermediate deliverables, and participate in guided walkthroughs to understand every detail.'),
      detail: t('step3.detail', 'Continuous feedback & mentorship'),
      badge: t('step3.badge', 'Step 3: Execution'),
    },
    {
      step: '04',
      title: t('step4.title', 'Review & Receive Deliverables'),
      description: t('step4.desc', 'Inspect the complete, verified work package - complete with documentation, source files, and post-delivery revision support.'),
      detail: t('step4.detail', 'Complete ownership & satisfaction'),
      badge: t('step4.badge', 'Step 4: Delivery'),
    },
  ]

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
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-3.5 py-1.5 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
            {t('how.badge', 'Clear, Predictable Workflow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            {t('how.title', 'How It Works')}
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 mt-3 font-normal max-w-xl mx-auto"
            style={{ color: '#334155' }}
          >
            {t('how.desc', 'A transparent four-step process designed to turn complex objectives into high-quality, verified results.')}
          </p>
        </div>

        {/* Steps Grid: 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {/* Subtle horizontal connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-12 left-12 right-12 h-0.5 bg-gradient-to-r from-teal-500/40 via-amber-400/40 to-teal-500/40 z-0"
          />

          {steps.map((s, idx) => {
            const isGold = idx % 2 === 1
            const badgeBorder = isGold ? 'border-amber-500/80 text-amber-600 group-hover:bg-amber-500' : 'border-teal-500/80 text-teal-600 group-hover:bg-teal-600'
            const tagClass = isGold ? 'text-amber-800 bg-amber-50 border-amber-200' : 'text-teal-800 bg-teal-50 border-teal-200'
            const dotColor = isGold ? 'bg-amber-500' : 'bg-teal-500'

            return (
              <div
                key={s.step}
                className={`group relative z-10 flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 ${isGold ? 'hover:border-amber-300' : 'hover:border-teal-300'} p-6 sm:p-7 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out text-left`}
              >
                <div>
                  {/* Step Badge with brand colors */}
                  <div className={`w-14 h-14 rounded-2xl bg-white border-2 ${badgeBorder} shadow-sm flex items-center justify-center font-bold text-base mb-6 group-hover:text-white group-hover:scale-105 transition-all duration-300`}>
                    {s.step}
                  </div>

                  <span className={`text-[10px] font-semibold tracking-wider uppercase ${tagClass} px-2 py-0.5 rounded-md inline-block mb-2`}>
                    {s.badge}
                  </span>

                  <h3
                    className="text-lg font-bold text-slate-900 group-hover:text-slate-950 transition-colors mb-2.5"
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
                  <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                  <span className="truncate">{s.detail}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Action Callout - High Visibility, Illuminated Bright White Typography */}
        <div
          className="relative overflow-hidden mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 border-2 border-indigo-400/50 shadow-2xl shadow-indigo-950/50 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
          style={{ backgroundColor: '#090d16' }}
        >
          {/* Ambient illumination glow effects */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-80 h-80 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-xl">
            {/* Pill Tag */}
            <span
              className="text-[11px] uppercase font-bold tracking-wider px-3.5 py-1 rounded-full inline-block mb-3.5 shadow-xs"
              style={{
                color: '#fef3c7',
                backgroundColor: 'rgba(245, 158, 11, 0.22)',
                border: '1px solid rgba(251, 191, 36, 0.45)',
              }}
            >
              {t('cta.tag', 'Custom Requirements Welcome')}
            </span>

            {/* Main Headline - High Contrast Pure White */}
            <h4
              className="text-white text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug drop-shadow-sm"
              style={{
                color: '#ffffff',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
              }}
            >
              <span className="text-white" style={{ color: '#ffffff' }}>
                {t('cta.title', 'Have an unconventional or multi-disciplinary project?')}
              </span>
            </h4>

            {/* Description - Bright Silver-White */}
            <p
              className="text-sm sm:text-base mt-3 font-normal leading-relaxed"
              style={{
                color: '#f1f5f9',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.3)',
              }}
            >
              {t('cta.desc', 'Tell our technical specialists what you need and we will evaluate technical scope, milestones, and feasibility up front.')}
            </p>
          </div>

          {/* Action Button */}
          <div className="relative z-10 shrink-0">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl font-bold text-sm shadow-xl transition-all duration-200 hover:scale-105 whitespace-nowrap flex items-center gap-2 group cursor-pointer"
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                boxShadow: '0 10px 25px -5px rgba(255, 255, 255, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
              }}
            >
              <span style={{ color: '#0f172a' }}>{t('cta.btn', 'Speak with an Expert')}</span>
              <span aria-hidden="true" style={{ color: '#0f172a' }} className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
