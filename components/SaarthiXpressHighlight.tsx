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
        className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden border-y border-slate-800"
      >
        {/* Ambient atmospheric background glows */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-[550px] h-[550px] bg-gradient-to-br from-amber-500/15 via-[#0B2545]/15 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 w-[450px] h-[450px] bg-[#0B2545]/25 rounded-full blur-3xl pointer-events-none"
        />

        {/* Subtle dot overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#6366f1 1.2px, transparent 1.2px)`,
            backgroundSize: '24px 24px',
            opacity: 0.12,
          }}
        />

        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading, Context & Direct Action */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/40 text-amber-300 text-xs font-semibold mb-6 shadow-xs backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                </span>
                <span>⚡ Saarthi Xpress Fast Track</span>
                <span className="text-slate-500">•</span>
                <span className="text-[11px] text-slate-300 font-normal">Feasibility Verified First</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.15]"
                style={{ color: '#ffffff' }}
              >
                Working Against a Tight Deadline?{' '}
                <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-teal-300 bg-clip-text text-transparent">
                  Get Rapid Specialist Delivery.
                </span>
              </h2>

              <p
                className="text-base sm:text-lg leading-relaxed mb-8 font-normal"
                style={{ color: '#cbd5e1' }}
              >
                Explore our available quick-turnaround services and tell us what you need. We confirm feasibility, milestone scope, and delivery timing within hours before taking on your project with zero compromise on quality.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => setEstimateOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-amber-500/25 cursor-pointer text-center flex items-center justify-center gap-2 group"
                >
                  <span>Request Urgent Support</span>
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </button>

                <Link
                  href="/saarthi-xpress"
                  className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold border-2 border-white/80 hover:border-white transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center shadow-xs cursor-pointer"
                >
                  View Eligible Express Services
                </Link>
              </div>

              <div className="pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>Immediate feasibility evaluation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>Vetted sprint engineers &amp; researchers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>Zero compromise on work quality</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Sprint Console / Feature Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-800 bg-slate-800/80 backdrop-blur-md p-6 sm:p-7 shadow-2xl relative overflow-hidden">
                {/* Header of card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-700/80 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="text-base">⚡</span>
                    <h3 className="text-sm font-bold text-white tracking-wide uppercase" style={{ color: '#ffffff' }}>
                      Rapid Dispatch Console
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>DESK ACTIVE</span>
                  </div>
                </div>

                {/* 3 Key Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-bold text-amber-400">24–72h</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">Turnaround</p>
                  </div>
                  <div className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-bold text-amber-400">&lt; 2h</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">Feasibility Check</p>
                  </div>
                  <div className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-bold text-emerald-400">100%</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">NDA Protected</p>
                  </div>
                </div>

                {/* Eligible Sprint Tracks */}
                <div className="space-y-2 mb-5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Supported Sprint Tracks
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-300 flex items-center gap-2">
                      <span className="text-amber-400">⚡</span>
                      <span>Academic Writing</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-300 flex items-center gap-2">
                      <span className="text-amber-400">⚡</span>
                      <span>Code &amp; Bug Fixes</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-300 flex items-center gap-2">
                      <span className="text-amber-400">⚡</span>
                      <span>MVP Prototyping</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-slate-300 flex items-center gap-2">
                      <span className="text-amber-400">⚡</span>
                      <span>Data Analysis</span>
                    </div>
                  </div>
                </div>

                {/* Direct Instant Contact */}
                <a
                  href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20have%20an%20urgent%20sprint%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-700/70 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-semibold flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2 transition-colors group cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[#25D366]">●</span>
                    <span>Direct Urgent Desk on WhatsApp</span>
                  </span>
                  <span className="text-slate-300 group-hover:text-white group-hover:translate-x-0.5 transition-all">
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
