'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

export default function HowItWorksWorkflow() {
  const { t } = useLanguage()

  const howTitle = t('how.title', 'How It Works')
  const titleParts = howTitle.trim().split(/\s+/)
  const accentWord = titleParts.length > 1 ? titleParts.pop() : ''
  const primaryTitle = titleParts.join(' ')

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
    <section id="workflow"
      aria-label="How Karya Saarthi Works"
      className="scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      <div id="how-it-works" className="scroll-mt-44 md:scroll-mt-52" />
      {/* Signature Home Dot-Dot Background Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
          backgroundSize: '24px 24px',
          opacity: 0.14,
        }}
      />
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-teal-100/35 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] shadow-2xs mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83]" />
            </span>
            <span>{t('how.badge', 'Clear, Predictable Workflow')}</span>
          </div>
          <h2
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#172B45] tracking-tight leading-[1.12]"
            style={{ color: '#172B45', fontWeight: 800 }}
          >
            {primaryTitle}
            {accentWord && (
              <>
                {' '}
                <span className="text-[#159B83]" style={{ color: '#159B83' }}>
                  {accentWord}
                </span>
              </>
            )}
          </h2>
          <p
            className="text-base sm:text-lg md:text-xl text-slate-700 mt-4 font-medium max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#334155', fontWeight: 500 }}
          >
            {t('how.desc', 'A transparent four-step process designed to turn complex objectives into high-quality, verified results.')}
          </p>
        </div>

        {/* Steps Grid: 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {/* Prominent connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-13 left-14 right-14 h-[3px] bg-gradient-to-r from-[#0E9E83]/40 via-[#0E9E83] to-[#0E9E83]/40 z-0 rounded-full"
          />

          {steps.map((s) => {
            return (
              <div
                key={s.step}
                className="group relative z-10 flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 hover:border-[#0E9E83]/50 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out text-left"
              >
                <div>
                  {/* Step Badge - Unified Teal Green Accent */}
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-emerald-600/30 ring-4 ring-emerald-50 mb-6 group-hover:scale-105 group-hover:bg-emerald-500 transition-all duration-300">{s.step}</div>

                  <span className="text-[10px] font-bold tracking-wider uppercase text-[#0E9E83] bg-[#0E9E83]/10 border border-[#0E9E83]/20 px-2 py-0.5 rounded-md inline-block mb-2">
                    {s.badge}
                  </span>

                  <h3
                    className="text-lg font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors mb-2.5"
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
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83]" />
                  <span className="truncate">{s.detail}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Action Callout Banner - Clean Modern Light Theme */}
        <div
          className="relative overflow-hidden mt-16 p-6 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-md flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left"
          style={{
            background: 'linear-gradient(135deg, #F8FAFC 0%, #ECFDF5 100%)',
          }}
        >
          {/* Soft light ambient illumination glow effects */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-200/25 rounded-full blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-xl">
            {/* Soft Warm Amber Eyebrow Badge */}
            <span className="inline-flex items-center text-[11px] uppercase font-extrabold tracking-wider px-3.5 py-1.5 rounded-full mb-3.5 shadow-2xs bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
              {t('cta.tag', 'Custom Requirements Welcome')}
            </span>

            {/* Main Headline */}
            <h4 className="text-[#0F172A] text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug">
              {t('cta.title', 'Have an unconventional or multi-disciplinary project?')}
            </h4>

            {/* Description */}
            <p className="text-sm sm:text-base mt-3 font-normal leading-relaxed text-[#475569]">
              {t('cta.desc', 'Tell our technical specialists what you need and we will evaluate technical scope, milestones, and feasibility up front.')}
            </p>
          </div>

          {/* Action Button - Vibrant Emerald Brand Accent with Crisp White Text */}
          <div className="relative z-10 shrink-0 w-full md:w-auto flex justify-center md:justify-end">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm text-[#FFFFFF] bg-[#059669] hover:bg-[#047857] shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap group cursor-pointer border border-[#059669]"
            >
              <span>{t('cta.btn', 'Speak with an Expert')}</span>
              <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200 font-bold">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
