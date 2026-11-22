'use client'

import Link from 'next/link'
import { useState } from 'react'
import EstimateModal from './EstimateModal'

function CheckDotIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  )
}

const TRUST_ITEMS = [
  'Transparent Milestone Pricing',
  'NDA Protected',
  'Global Delivery Capabilities',
]

export default function CTABanner() {
  const [estimateOpen, setEstimateOpen] = useState(false)

  return (
    <>
      <section
        id="final-cta"
        aria-label="Final Call to Action"
        className="relative py-20 sm:py-24 md:py-28 text-center bg-gradient-to-b from-white via-[#F4F9FD] to-[#F8FAFC] dark:from-[#050D1A] dark:via-[#0A1120] dark:to-[#050D1A] border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200 overflow-hidden"
        style={{
          fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
        }}
      >
        {/* Subtle low-opacity architectural dot pattern using brand blue */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#286A9B 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            opacity: 0.08,
          }}
        />

        {/* Soft abstract geometric brand accents (restrained, low-opacity) */}
        <div
          aria-hidden="true"
          className="absolute -top-36 -left-24 w-[420px] h-[420px] rounded-full border border-[#286A9B]/[0.09] bg-[#286A9B]/[0.04] blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-36 -right-24 w-[420px] h-[420px] rounded-full border border-[#159B83]/[0.09] bg-[#159B83]/[0.04] blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-10 right-[12%] w-24 h-24 rounded-2xl border border-[#286A9B]/[0.08] rotate-12 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute bottom-10 left-[12%] w-20 h-20 rounded-full border border-[#159B83]/[0.10] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Eyebrow Pill Badge - Subtle Light Teal + Brand Teal Green */}
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#159B83] bg-[#159B83]/[0.08] border border-[#159B83]/25 px-4 py-1.5 rounded-full shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#159B83]" />
              <span>Begin Your Journey</span>
            </span>

            {/* Main Heading - Deep Navy (#172B45) with Professional Blue (#286A9B) highlight */}
            <h2
              className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight mt-5 mb-4 leading-[1.15] text-[#172B45] dark:text-white"
            >
              Ready to Move Your{' '}
              <span className="text-[#159B83]">
                Project Forward?
              </span>
            </h2>

            {/* Description Text */}
            <p
              className="text-base sm:text-lg leading-relaxed mb-9 sm:mb-10 font-normal max-w-xl mx-auto text-[#64748B] dark:text-slate-300"
            >
              Share your requirements and let our team help you explore the right next steps with structured execution.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              {/* Primary CTA */}
              <button
                type="button"
                onClick={() => setEstimateOpen(true)}
                className="w-full sm:w-auto h-12 px-8 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-bold text-sm shadow-lg shadow-emerald-700/20 dark:shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer inline-flex items-center justify-center gap-2 group"
              >
                <span>Start Your Project Now</span>
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform duration-200 font-bold"
                >
                  →
                </span>
              </button>

              {/* Secondary CTA */}
              <Link
                href="/contact"
                className="w-full sm:w-auto h-12 px-8 rounded-xl bg-white dark:bg-[#0A1628] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold text-sm border border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-teal-400 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>

            {/* Trust Indicators - Clean Teal Icons, Subtle Gold Accent Divider & Crisp Slate Text */}
            <div className="mt-11 pt-6 border-t border-[#286A9B]/15 dark:border-slate-800 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-3 text-xs sm:text-[13px] font-medium text-[#64748B] dark:text-slate-400">
              {TRUST_ITEMS.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#159B83]/12 dark:bg-teal-950/70 border border-[#159B83]/25 dark:border-teal-800 text-[#159B83] dark:text-teal-400 flex items-center justify-center shrink-0">
                    <CheckDotIcon className="w-2.5 h-2.5" />
                  </span>
                  <span className="text-[#475569] dark:text-slate-300">{item}</span>
                  {idx < TRUST_ITEMS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#F2A900]/75 ml-4"
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
      />
    </>
  )
}
