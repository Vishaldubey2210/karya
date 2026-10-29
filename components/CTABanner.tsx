'use client'

import Link from 'next/link'
import { useState } from 'react'
import EstimateModal from './EstimateModal'

export default function CTABanner() {
  const [estimateOpen, setEstimateOpen] = useState(false)

  return (
    <>
      <section
        aria-label="Final Call to Action"
        className="relative py-20 md:py-28 bg-white text-center border-b border-slate-200 overflow-hidden"
      >
        {/* Ambient radial glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-indigo-100/50 via-purple-100/30 to-pink-50/20 blur-3xl pointer-events-none rounded-full"
        />

        <div className="relative w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50/90 border border-teal-200 px-3.5 py-1 rounded-full shadow-2xs backdrop-blur-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
              <span>Begin Your Journey</span>
            </span>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-5 mb-4 leading-tight"
              style={{ color: '#0f172a' }}
            >
              Ready to Move Your Project Forward?
            </h2>

            <p
              className="text-base sm:text-lg text-slate-700 leading-relaxed mb-10 font-normal max-w-xl mx-auto"
              style={{ color: '#334155' }}
            >
              Share your requirements and let our team help you explore the right next steps with structured execution.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => setEstimateOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#00163d] hover:bg-[#07214f] border border-amber-400/40 text-white font-semibold text-sm shadow-md hover:shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Get a Project Estimate</span>
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>

              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm border border-slate-300 hover:border-teal-400 shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                style={{ color: '#0f172a', backgroundColor: '#ffffff' }}
              >
                <span style={{ color: '#0f172a' }}>Contact Our Team</span>
              </Link>
            </div>

            <div className="mt-12 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                Transparent Milestone Pricing
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                NDA Protected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                Global Delivery Capabilities
              </span>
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
