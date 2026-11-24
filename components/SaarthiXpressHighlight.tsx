'use client'

import Link from 'next/link'
import { useState } from 'react'
import EstimateModal from './EstimateModal'

export default function SaarthiXpressHighlight() {
  const [estimateOpen, setEstimateOpen] = useState(false)

  return (
    <>
      <section
        aria-label="Saarthi Xpress Urgent Support"
        className="py-20 md:py-28 bg-white dark:bg-[#0B2545] text-[#0F172A] dark:text-[#E2E8F0] relative overflow-hidden border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
        style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
      >
        {/* Subtle brand dot background pattern matching main Hero section */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#0E9E83 1.4px, transparent 1.4px)`,
            backgroundSize: '24px 24px',
            opacity: 0.12,
          }}
        />

        {/* Soft atmospheric radial glows matching HeroSection */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-[520px] h-[520px] bg-gradient-to-br from-teal-100/45 via-emerald-50/30 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 w-[450px] h-[450px] bg-gradient-to-tr from-sky-100/40 via-teal-50/30 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading, Context & Direct Action */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-teal-50/90 border border-teal-200 text-teal-800 text-xs font-semibold mb-6 shadow-2xs backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0E9E83]" />
                </span>
                <span>⚡ Saarthi Xpress Fast Track</span>
                <span className="text-teal-300">•</span>
                <span className="text-[11px] text-teal-700 font-medium">Feasibility Verified First</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 leading-[1.14] text-slate-900 dark:text-white"
                style={{
                  fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
                }}
              >
                Working Against a Tight Deadline?{' '}
                <span className="text-[#0E9E83] block sm:inline mt-1">
                  Get Rapid Specialist Delivery.
                </span>
              </h2>

              <p
                className="text-base sm:text-lg leading-relaxed mb-8 font-normal text-slate-600 dark:text-slate-300"
              >
                Explore our available quick-turnaround services and tell us what you need. We confirm feasibility, milestone scope, and delivery timing within hours before taking on your project with zero compromise on quality.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => setEstimateOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-[#0E9E83] hover:bg-[#0B826B] text-white text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-[#0E9E83]/25 cursor-pointer text-center flex items-center justify-center gap-2 group"
                >
                  <span>Request Urgent Support</span>
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </button>

                <Link
                  href="/saarthi-xpress"
                  className="px-7 py-3.5 rounded-xl bg-white dark:bg-[#0A1628] hover:bg-slate-50 dark:hover:bg-[#0E1E38] text-[#1E293B] dark:text-slate-100 text-sm font-bold border border-slate-300 dark:border-slate-700 hover:border-[#0E9E83]/60 dark:hover:border-teal-400 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center shadow-xs cursor-pointer"
                >
                  View Eligible Express Services
                </Link>
              </div>

              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700 dark:text-slate-300 font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800 text-[#0E9E83] dark:text-teal-300 font-bold flex items-center justify-center text-[11px] shrink-0 shadow-2xs">
                    ✓
                  </span>
                  <span>Immediate feasibility evaluation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800 text-[#0E9E83] dark:text-teal-300 font-bold flex items-center justify-center text-[11px] shrink-0 shadow-2xs">
                    ✓
                  </span>
                  <span>Vetted sprint engineers &amp; researchers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800 text-[#0E9E83] dark:text-teal-300 font-bold flex items-center justify-center text-[11px] shrink-0 shadow-2xs">
                    ✓
                  </span>
                  <span>Zero compromise on work quality</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Sprint Console / Elevated White Brand Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-500/30 bg-white dark:bg-[#112D4E] p-6 sm:p-7 shadow-xl shadow-slate-200/60 dark:shadow-teal-950/20 relative overflow-hidden">
                {/* Header of card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700/60 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/80 border border-teal-200/80 dark:border-teal-800 text-[#0E9E83] dark:text-teal-300 flex items-center justify-center text-sm shrink-0">
                      ⚡
                    </span>
                    <h3
                      className="text-sm font-bold text-[#1E293B] dark:text-[#E2E8F0] tracking-wide uppercase"
                      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
                    >
                      Rapid Dispatch Console
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#16A34A] dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                    <span>DESK ACTIVE</span>
                  </div>
                </div>

                {/* 3 Key Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-[#F8FAFC] dark:bg-[#183B6B] border border-slate-200/80 dark:border-slate-500/30 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-extrabold text-[#1E293B] dark:text-[#E2E8F0]">24–72h</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-300 font-medium mt-0.5 leading-tight">Turnaround</p>
                  </div>
                  <div className="bg-[#F8FAFC] dark:bg-[#183B6B] border border-slate-200/80 dark:border-slate-500/30 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-extrabold text-[#0E9E83] dark:text-teal-300">&lt; 2h</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-300 font-medium mt-0.5 leading-tight">Feasibility Check</p>
                  </div>
                  <div className="bg-[#F8FAFC] dark:bg-[#183B6B] border border-slate-200/80 dark:border-slate-500/30 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-extrabold text-[#16A34A] dark:text-emerald-300">100%</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-300 font-medium mt-0.5 leading-tight">NDA Protected</p>
                  </div>
                </div>

                {/* Eligible Sprint Tracks */}
                <div className="space-y-2 mb-5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Supported Sprint Tracks
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#183B6B] hover:bg-teal-50/50 dark:hover:bg-teal-950/50 border border-slate-200/80 dark:border-slate-500/30 hover:border-teal-200 dark:hover:border-teal-700 text-[#1E293B] dark:text-slate-200 font-semibold flex items-center gap-2 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] dark:bg-teal-400 shrink-0" />
                      <span>Academic Writing</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#183B6B] hover:bg-teal-50/50 dark:hover:bg-teal-950/50 border border-slate-200/80 dark:border-slate-500/30 hover:border-teal-200 dark:hover:border-teal-700 text-[#1E293B] dark:text-slate-200 font-semibold flex items-center gap-2 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] dark:bg-teal-400 shrink-0" />
                      <span>Code &amp; Bug Fixes</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#183B6B] hover:bg-teal-50/50 dark:hover:bg-teal-950/50 border border-slate-200/80 dark:border-slate-500/30 hover:border-teal-200 dark:hover:border-teal-700 text-[#1E293B] dark:text-slate-200 font-semibold flex items-center gap-2 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] dark:bg-teal-400 shrink-0" />
                      <span>MVP Prototyping</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#183B6B] hover:bg-teal-50/50 dark:hover:bg-teal-950/50 border border-slate-200/80 dark:border-slate-500/30 hover:border-teal-200 dark:hover:border-teal-700 text-[#1E293B] dark:text-slate-200 font-semibold flex items-center gap-2 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] dark:bg-teal-400 shrink-0" />
                      <span>Data Analysis</span>
                    </div>
                  </div>
                </div>

                {/* Direct Instant Contact */}
                <a
                  href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20have%20an%20urgent%20sprint%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#ECFDF5] dark:bg-emerald-950/70 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/80 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 text-xs font-semibold flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2 transition-colors group cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[#16A34A]">●</span>
                    <span>Direct Urgent Desk on WhatsApp</span>
                  </span>
                  <span className="text-[#047857] dark:text-emerald-400 font-bold group-hover:text-[#064E3B] dark:group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all">
                    +91-8595025753 →
                  </span>
                </a>
              </div>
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
