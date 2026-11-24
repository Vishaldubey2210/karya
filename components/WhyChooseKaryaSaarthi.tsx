'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function WhyChooseKaryaSaarthi() {
  return (
    <section
      id="why-us"
      aria-label="Why Choose Karya Saarthi"
      className="py-20 md:py-28 bg-slate-50/60 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-xs font-semibold mb-4 border border-teal-200/60 dark:border-teal-800">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
            THE KARYA SAARTHI ADVANTAGE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-tight font-heading mb-4">
            Built for Outcomes. Designed for Trust.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            Why 2,000+ students, researchers, and enterprises choose our verified collaborative model over traditional agencies.
          </p>
        </div>

        {/* ── Modern Asymmetrical Bento Box Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          
          {/* Bento Card 1 (Span 7, Large Hero Bento) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7 rounded-3xl bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-7 sm:p-9 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800">
                  Core Differentiator #1
                </span>
                <span className="text-2xl p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
                  🎯
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#E2E8F0] font-heading mb-3 group-hover:text-[#0D9488] transition-colors">
                Relevant Technical Expertise &amp; 1-on-1 Walkthroughs
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                Unlike services that dump deliverables and vanish, our subject leads walk you through the codebase, statistical models, and literature methodology in live coaching sessions. You understand every decision, so you defend your work with confidence.
              </p>
            </div>

            {/* Interactive Badge Preview within Bento Card */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#183B6B]/80 border border-slate-200/70 dark:border-slate-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-teal-700 dark:text-teal-300 font-bold">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span>6–8 Dedicated Mentorship Sessions Included</span>
              </div>
              <span className="text-slate-500 dark:text-slate-400 font-medium">100% Defense Ready</span>
            </div>
          </motion.div>

          {/* Bento Card 2 (Span 5, Medium Bento) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-5 rounded-3xl bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-7 sm:p-9 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800">
                  Roadmap Milestone
                </span>
                <span className="text-2xl p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
                  🗺️
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#E2E8F0] font-heading mb-3 group-hover:text-[#0D9488] transition-colors">
                Structured Milestone Roadmaps
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-4">
                Every project follows an agreed sprint plan with transparent milestone reviews. Zero last-minute surprises or missed delivery windows.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Milestone Progress Tracking</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">100% on schedule</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full w-4/5" />
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3 (Span 4, Small Bento) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-4 rounded-3xl bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group"
          >
            <div>
              <div className="text-2xl p-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 w-fit mb-4">
                💬
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-[#E2E8F0] font-heading mb-2 group-hover:text-[#0D9488] transition-colors">
                Honest Scoping &amp; SLA
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                If a deadline or tech stack is unfeasible, we tell you up front. We value transparent communication over unrealistic promises.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-teal-700 dark:text-teal-300">
              ⚡ Guaranteed Response &lt; 24h
            </div>
          </motion.div>

          {/* Bento Card 4 (Span 4, Small Bento) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-4 rounded-3xl bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group"
          >
            <div>
              <div className="text-2xl p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 w-fit mb-4">
                📄
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-[#E2E8F0] font-heading mb-2 group-hover:text-[#0D9488] transition-colors">
                100% Original + Turnitin Report
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Every line of code and research paper is built from scratch. We provide verified Turnitin plagiarism (&lt;5%) and humanization reports.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              ✓ Turnitin Verified Proof
            </div>
          </motion.div>

          {/* Bento Card 5 (Span 4, Small Bento) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="md:col-span-4 rounded-3xl bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group"
          >
            <div>
              <div className="text-2xl p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 w-fit mb-4">
                🔒
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-[#E2E8F0] font-heading mb-2 group-hover:text-[#0D9488] transition-colors">
                Strict NDA &amp; 100% IP Ownership
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Your data and code remain completely private. Full intellectual property rights and copyrights are transferred to you upon milestone delivery.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-teal-700 dark:text-teal-300">
              🔐 Encrypted &amp; Milestone Escrow
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
