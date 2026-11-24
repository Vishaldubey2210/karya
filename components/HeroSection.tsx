'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import EstimateModal from './EstimateModal'
import { useLanguage } from '@/context/LanguageContext'

export default function HeroSection() {
  const [estimateOpen, setEstimateOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <>
      <section
        aria-label="Hero - Your Vision. Our Expertise. Your Success."
        className="relative pt-44 sm:pt-48 md:pt-52 lg:pt-56 pb-16 sm:pb-20 md:pb-28 overflow-hidden bg-slate-50/50 dark:bg-[#0B2545]"
        style={{ paddingTop: 'calc(var(--navbar-height, 185px) + 20px)' }}
      >
        {/* Modern Teal/Navy Abstract Mesh Gradient & Architectural Grid Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-25"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(19, 198, 164, 0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(19, 198, 164, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '36px 36px',
          }}
        />

        {/* Ambient Teal & Deep Navy Radial Glows */}
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/4 w-[600px] h-[500px] bg-gradient-to-br from-teal-200/35 via-emerald-100/20 to-transparent dark:from-teal-500/15 dark:via-blue-600/10 dark:to-transparent rounded-full blur-3xl pointer-events-none animate-pulse duration-[7000ms]"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-gradient-to-bl from-teal-100/30 via-sky-100/20 to-transparent dark:from-teal-400/12 dark:to-transparent rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* ── Left Column: Headlines, Trust, and 2 Primary CTAs ── */}
            <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
              {/* Eyebrow Pill with live pulse beacon */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50/90 dark:bg-[#112D4E] border border-teal-200/80 dark:border-teal-500/40 text-[11px] sm:text-xs font-semibold text-teal-800 dark:text-teal-300 mb-5 shadow-2xs backdrop-blur-md mx-auto lg:mx-0"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600 dark:bg-teal-400" />
                </span>
                <span className="leading-tight font-medium">
                  {t('hero.eyebrow', "India's First Project Solutions Company Where Education Meets Execution")}
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-[1.12] mb-3 font-heading break-words text-center lg:text-left"
              >
                Your Vision. Our Expertise.{' '}
                <span className="text-[#0D9488] dark:text-[#13C6A4] dark:drop-shadow-[0_0_15px_rgba(19,198,164,0.35)] block sm:inline mt-1">
                  Your Success.
                </span>
              </motion.h1>

              {/* Sub-heading / Slogan */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
                className="text-base sm:text-xl font-bold text-[#0B2545] dark:text-teal-200 mb-4 tracking-tight text-center lg:text-left"
              >
                {t('hero.slogan', 'Hum Hai Aapke Saarthi — Your Trusted Partner.')}
              </motion.h2>

              {/* Description Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
                className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-200 leading-relaxed font-normal max-w-2xl mb-7 text-center lg:text-left mx-auto lg:mx-0"
              >
                {t('hero.desc1', 'Have an idea to build, a thesis to complete, or software to engineer? Karya Saarthi combines vetted domain expertise with 1-on-1 walkthrough guidance so you master your work with confidence and complete IP ownership.')}
              </motion.p>

              {/* Trust Checkmarks Row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 font-semibold mb-8 mx-auto lg:mx-0"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-[#112D4E] border dark:border-teal-500/40 text-teal-700 dark:text-teal-300 flex items-center justify-center text-[10px] font-black shrink-0">✓</span>
                  <span>Strict NDA Confidentiality</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-[#112D4E] border dark:border-teal-500/40 text-teal-700 dark:text-teal-300 flex items-center justify-center text-[10px] font-black shrink-0">✓</span>
                  <span>Guaranteed Response &lt; 24h</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-[#112D4E] border dark:border-teal-500/40 text-teal-700 dark:text-teal-300 flex items-center justify-center text-[10px] font-black shrink-0">✓</span>
                  <span>Direct Specialist Collaboration</span>
                </span>
              </motion.div>

              {/* ── CTA Hierarchy: Exactly 2 Clear Actions (Requirement 3) ── */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-10 w-full max-w-md lg:max-w-none mx-auto lg:mx-0"
              >
                {/* 1. Primary Solid Teal Button: Start Your Project */}
                <button
                  type="button"
                  onClick={() => setEstimateOpen(true)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full sm:rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white dark:bg-[#13C6A4] dark:hover:bg-[#10B981] dark:text-[#0B2545] font-bold dark:font-extrabold text-sm shadow-md hover:shadow-teal-600/30 dark:shadow-[0_4px_20px_rgba(19,198,164,0.35)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group"
                >
                  <span>⚡</span>
                  <span>Start Your Project</span>
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </button>

                {/* 2. Secondary Outlined Button: Explore Services */}
                <Link
                  href="/services"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full sm:rounded-xl bg-white dark:bg-[#112D4E] hover:bg-slate-50 dark:hover:bg-[#183B6B] text-slate-800 dark:text-[#E2E8F0] font-semibold text-sm border border-slate-300 dark:border-slate-500/50 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <span>Explore Services</span>
                  <span>↓</span>
                </Link>
              </motion.div>

              {/* 4 Stats Grid */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-slate-200/80 dark:border-slate-500/30 w-full"
              >
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-[#112D4E]/80 border border-slate-200/70 dark:border-slate-500/30 text-center">
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#E2E8F0]">500+</p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">Projects Delivered</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-[#112D4E]/80 border border-slate-200/70 dark:border-slate-500/30 text-center">
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#E2E8F0]">2,000+</p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">Happy Clients</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-[#112D4E]/80 border border-slate-200/70 dark:border-slate-500/30 text-center">
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#E2E8F0]">98.6%</p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">Satisfaction Rate</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-[#112D4E]/80 border border-slate-200/70 dark:border-slate-500/30 text-center">
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#E2E8F0]">5.0★</p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">Average Rating</p>
                </div>
              </motion.div>
            </div>

            {/* ── Right Column: Sleek 3D Collaborative Workspace Visual ── */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                className="relative rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-white/95 via-teal-50/50 to-white/90 dark:from-[#112D4E] dark:via-[#163864] dark:to-[#112D4E] border border-teal-500/25 dark:border-slate-400/25 shadow-[0_20px_50px_rgba(13,148,136,0.14)] dark:shadow-[0_20px_50px_rgba(3,10,24,0.65),0_0_25px_rgba(19,198,164,0.1)] backdrop-blur-xl"
              >
                {/* Decorative Browser Bar with Clean Workspace Portal URL */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-200/80 dark:border-slate-500/30 text-xs gap-2">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-2xs" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-2xs" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-2xs" />
                  </div>
                  <Link
                    href="/dashboard"
                    title="Open Karya Saarthi Client Workspace"
                    className="flex-1 max-w-[260px] sm:max-w-[280px] mx-auto px-3 py-1 rounded-lg bg-slate-100/90 dark:bg-[#07152B]/90 border border-slate-200/80 dark:border-teal-500/30 hover:border-teal-500/60 dark:hover:border-teal-400/60 text-[11px] font-mono text-slate-600 dark:text-teal-200/90 flex items-center justify-center gap-1.5 shadow-inner transition-all group/url cursor-pointer"
                  >
                    <svg className="w-2.5 h-2.5 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <span className="truncate">workspace.karyasaarthi.com</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  </Link>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-950/90 text-teal-800 dark:text-teal-300 font-bold border border-teal-200 dark:border-teal-700/60 shrink-0 shadow-2xs">
                    v2.4 Live
                  </span>
                </div>

                {/* Central Workspace Card with Multi-Domain Visuals */}
                <div className="space-y-3.5">
                  {/* Visual 1: Full-Stack Code & Engineering Review */}
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-[#183B6B]/90 border border-slate-200/80 dark:border-slate-400/30 shadow-xs dark:shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-teal-50 dark:bg-teal-900/60 text-teal-600 dark:text-teal-300 text-xs font-bold border dark:border-teal-700/40">
                          &lt;/&gt;
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-[#E2E8F0]">
                          Software &amp; AI Engineering
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border dark:border-emerald-700/50 px-2 py-0.5 rounded-full font-bold">
                        100% Deployed
                      </span>
                    </div>
                    {/* Terminal/Code Editor Box with High-Contrast Syntax Highlighted Tokens */}
                    <div className="bg-slate-950 dark:bg-[#020617] rounded-xl p-3 font-mono text-[11px] border border-slate-800 dark:border-slate-900/90 shadow-inner leading-relaxed text-slate-200">
                      <p className="text-slate-400 font-medium">// Production-ready Next.js &amp; Cloud Architecture</p>
                      <p className="text-slate-200">
                        <span className="text-purple-400 dark:text-[#C084FC] font-semibold">const</span>{' '}
                        <span className="text-sky-300 dark:text-[#7DD3FC] font-semibold">app</span>
                        <span className="text-slate-300"> = </span>
                        <span className="text-yellow-400 dark:text-[#FDE047] font-semibold">buildProject</span>
                        <span className="text-slate-300">(&#123; </span>
                        <span className="text-emerald-400 dark:text-[#34D399] font-medium">nda</span>
                        <span className="text-slate-300">: </span>
                        <span className="text-rose-400 dark:text-[#FB7185] font-semibold">true</span>
                        <span className="text-slate-300">, </span>
                        <span className="text-emerald-400 dark:text-[#34D399] font-medium">cleanCode</span>
                        <span className="text-slate-300">: </span>
                        <span className="text-rose-400 dark:text-[#FB7185] font-semibold">true</span>
                        <span className="text-slate-300"> &#125;);</span>
                      </p>
                    </div>
                  </div>

                  {/* Visual 2: Academic & Research Guidance */}
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-[#183B6B]/90 border border-slate-200/80 dark:border-slate-400/30 shadow-xs dark:shadow-md">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/60 text-amber-600 dark:text-amber-300 text-xs font-bold border dark:border-amber-700/40">
                          📚
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-[#E2E8F0]">
                          Academic Thesis &amp; Defense Mentorship
                        </span>
                      </div>
                      <span className="text-[10.5px] font-bold text-teal-700 dark:text-teal-200 bg-teal-50 dark:bg-teal-900/70 border dark:border-teal-700/50 px-2 py-0.5 rounded-full">
                        &lt; 5% Plagiarism
                      </span>
                    </div>
                    <p className="text-[11.5px] text-slate-600 dark:text-slate-200 leading-snug">
                      Turnitin checked thesis with 1-on-1 viva presentation coaching sessions.
                    </p>
                  </div>

                  {/* Visual 3: Floating Live Outcome Badges */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="p-2.5 rounded-xl bg-teal-50/80 dark:bg-[#163864] border border-teal-200/70 dark:border-teal-500/40 text-left">
                      <p className="text-[10px] text-teal-700 dark:text-teal-300 font-bold uppercase">Protection</p>
                      <p className="text-xs font-extrabold text-slate-900 dark:text-[#E2E8F0] mt-0.5">Milestone Escrow</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-[#163864] border border-amber-200/70 dark:border-amber-500/40 text-left">
                      <p className="text-[10px] text-amber-700 dark:text-amber-300 font-bold uppercase">Speed</p>
                      <p className="text-xs font-extrabold text-slate-900 dark:text-[#E2E8F0] mt-0.5">Saarthi Xpress 1–24h</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Social Proof Pill */}
                <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-500/30 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="text-amber-400">★★★★★</span>
                    <strong className="text-slate-800 dark:text-[#E2E8F0]">4.9/5</strong> (2,000+ Reviews)
                  </span>
                  <span className="text-teal-600 dark:text-teal-300 font-bold">100% Client IP Rights</span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Inquiry Estimate Modal */}
      {estimateOpen && (
        <EstimateModal
          isOpen={estimateOpen}
          onClose={() => setEstimateOpen(false)}
          initialTab="inquiry"
        />
      )}
    </>
  )
}
