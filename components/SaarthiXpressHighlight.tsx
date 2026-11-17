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
        className="py-20 md:py-28 bg-[#F8FAFC] text-[#0F172A] relative overflow-hidden border-y border-slate-200/80"
      >
        {/* Soft ambient radial light glows for subtle depth */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-[550px] h-[550px] bg-gradient-to-br from-amber-200/35 via-orange-100/25 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 w-[450px] h-[450px] bg-gradient-to-tr from-teal-100/40 via-sky-100/30 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        {/* Subtle light dot grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#94a3b8 1.1px, transparent 1.1px)`,
            backgroundSize: '24px 24px',
            opacity: 0.22,
          }}
        />

        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading, Context & Direct Action */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-xs font-semibold mb-6 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                </span>
                <span>⚡ Saarthi Xpress Fast Track</span>
                <span className="text-amber-400">•</span>
                <span className="text-[11px] text-[#92400E] font-medium">Feasibility Verified First</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.15] text-[#0F172A]">
                Working Against a Tight Deadline?{' '}
                <span className="bg-gradient-to-r from-[#EA580C] via-[#D97706] to-[#0D9488] bg-clip-text text-transparent">
                  Get Rapid Specialist Delivery.
                </span>
              </h2>

              <p className="text-base sm:text-lg leading-relaxed mb-8 font-normal text-[#475569]">
                Explore our available quick-turnaround services and tell us what you need. We confirm feasibility, milestone scope, and delivery timing within hours before taking on your project with zero compromise on quality.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => setEstimateOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-orange-500/25 cursor-pointer text-center flex items-center justify-center gap-2 group"
                >
                  <span>Request Urgent Support</span>
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </button>

                <Link
                  href="/saarthi-xpress"
                  className="px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#1E293B] text-sm font-bold border border-[#CBD5E1] hover:border-slate-400 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center shadow-xs cursor-pointer"
                >
                  View Eligible Express Services
                </Link>
              </div>

              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#334155] font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-[#EA580C] font-bold">✓</span>
                  <span>Immediate feasibility evaluation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#059669] font-bold">✓</span>
                  <span>Vetted sprint engineers &amp; researchers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#EA580C] font-bold">✓</span>
                  <span>Zero compromise on work quality</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Sprint Console / Elevated White Feature Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-7 shadow-lg shadow-slate-200/70 relative overflow-hidden">
                {/* Header of card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="text-base">⚡</span>
                    <h3 className="text-sm font-bold text-[#0F172A] tracking-wide uppercase">
                      Rapid Dispatch Console
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                    <span>DESK ACTIVE</span>
                  </div>
                </div>

                {/* 3 Key Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-[#F1F5F9] border border-slate-200/80 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-bold text-[#D97706]">24–72h</p>
                    <p className="text-[10px] text-[#475569] font-medium mt-0.5 leading-tight">Turnaround</p>
                  </div>
                  <div className="bg-[#F1F5F9] border border-slate-200/80 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-bold text-[#D97706]">&lt; 2h</p>
                    <p className="text-[10px] text-[#475569] font-medium mt-0.5 leading-tight">Feasibility Check</p>
                  </div>
                  <div className="bg-[#F1F5F9] border border-slate-200/80 rounded-xl p-3 text-center">
                    <p className="text-lg sm:text-xl font-bold text-[#059669]">100%</p>
                    <p className="text-[10px] text-[#475569] font-medium mt-0.5 leading-tight">NDA Protected</p>
                  </div>
                </div>

                {/* Eligible Sprint Tracks */}
                <div className="space-y-2 mb-5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    Supported Sprint Tracks
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200/80 text-[#1E293B] font-medium flex items-center gap-2">
                      <span className="text-[#D97706]">⚡</span>
                      <span>Academic Writing</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200/80 text-[#1E293B] font-medium flex items-center gap-2">
                      <span className="text-[#D97706]">⚡</span>
                      <span>Code &amp; Bug Fixes</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200/80 text-[#1E293B] font-medium flex items-center gap-2">
                      <span className="text-[#D97706]">⚡</span>
                      <span>MVP Prototyping</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200/80 text-[#1E293B] font-medium flex items-center gap-2">
                      <span className="text-[#D97706]">⚡</span>
                      <span>Data Analysis</span>
                    </div>
                  </div>
                </div>

                {/* Direct Instant Contact */}
                <a
                  href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20have%20an%20urgent%20sprint%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#ECFDF5] hover:bg-emerald-100/80 border border-[#A7F3D0] text-[#065F46] text-xs font-semibold flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2 transition-colors group cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[#059669]">●</span>
                    <span>Direct Urgent Desk on WhatsApp</span>
                  </span>
                  <span className="text-[#047857] font-bold group-hover:text-[#064E3B] group-hover:translate-x-0.5 transition-all">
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
