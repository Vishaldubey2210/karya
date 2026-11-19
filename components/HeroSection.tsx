'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import EstimateModal from './EstimateModal'
import { useLanguage } from '@/context/LanguageContext'

export default function HeroSection() {
  const [estimateOpen, setEstimateOpen] = useState(false)
  const [modalTab, setModalTab] = useState<'inquiry' | 'signin'>('inquiry')
  const { t } = useLanguage()

  return (
    <>
      <section
        aria-label="Hero - Your Vision. Our Expertise. Your Success."
        className="relative pt-56 sm:pt-48 md:pt-52 lg:pt-56 pb-16 sm:pb-20 md:pb-28 overflow-hidden bg-white" style={{ paddingTop: 'calc(var(--navbar-height, 195px) + 24px)' }}
      >
        {/* Visible dot-dot background pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#0E9E83 1.6px, transparent 1.6px)`,
            backgroundSize: '24px 24px',
            opacity: 0.16,
          }}
        />

        {/* Soft atmospheric radial gradients */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-teal-100/40 via-sky-50/20 to-transparent blur-3xl pointer-events-none animate-pulse duration-[8000ms]"
        />
        <div
          aria-hidden="true"
          className="absolute top-28 -left-32 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-36 -right-32 w-80 h-80 bg-sky-100/30 rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center">
            {/* Eyebrow Pill with live pulse beacon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-teal-50/90 hover:bg-teal-100/80 border border-teal-200 text-[10.5px] sm:text-xs font-semibold text-teal-800 mb-6 shadow-2xs backdrop-blur-md transition-all duration-200 hover:scale-[1.02] max-w-[94vw] sm:max-w-none text-center"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600" />
              </span>
              <span className="leading-tight">{t('hero.eyebrow', "India's First Project Solutions Company Where Education Meets Execution")}</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.14] mb-4"
              style={{ color: "#0f172a" }}
            >
              Your Vision. Our Expertise.{" "}
              <span className="text-[#0E9E83] block sm:inline mt-1" style={{ color: "#0E9E83" }}>
                Your Success.
              </span>
            </motion.h1>

            {/* Sub-heading / Slogan */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
              className="text-lg sm:text-2xl font-bold text-[#0B2545] mb-5 tracking-tight"
            >
              {t('hero.slogan', 'Hum Hai Aapke Saarthi - Your Trusted Partner.')}
            </motion.h2>

            {/* Sub-text Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="space-y-3.5 max-w-3xl mx-auto mb-11 sm:mb-12 md:mb-14 text-base sm:text-lg md:text-xl leading-relaxed font-normal"
              style={{ color: "#334155" }}
            >
              <p>
                {t('hero.desc1', 'Have an idea to build, a project to complete, or a skill to develop? Karya Saarthi is your partner in academic guidance, research support, software development, and digital solutions.')}
              </p>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal">
                {t('hero.desc2', 'We bring technical expertise and practical guidance together to help you turn your ideas into meaningful outcomes - with greater clarity, confidence, and control at every step.')}
              </p>
            </motion.div>

            {/* Trust points with checkmarks */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:gap-10 lg:gap-14 text-xs sm:text-sm text-slate-700 font-semibold mb-8 sm:mb-10"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 border border-teal-200 text-teal-600 font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">✓</span>
                <span>{t('hero.trust1', 'Strict NDA Confidentiality')}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 border border-teal-200 text-teal-600 font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">✓</span>
                <span>{t('hero.trust2', 'Guaranteed Response < 24h')}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 border border-teal-200 text-teal-600 font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">✓</span>
                <span>{t('hero.trust3', 'Direct Specialist Collaboration')}</span>
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mb-6"
            >
              <button
                type="button"
                onClick={() => {
                  setModalTab('inquiry')
                  setEstimateOpen(true)
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#00163d] hover:bg-[#07214f] border border-amber-400/40 text-white font-bold text-sm shadow-md hover:shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>⚡</span>
                <span>{t('hero.ctaPrimary', 'Get Started (Process Inquiry)')}</span>
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setModalTab('signin')
                  setEstimateOpen(true)
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm border border-slate-200 shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🔐</span>
                <span>Sign In to Portal</span>
              </button>

              <Link
                href="/#services"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-50/80 hover:bg-slate-100 text-slate-700 font-semibold text-sm border border-slate-200/80 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-1.5"
              >
                <span>{t('hero.ctaSecondary', 'Explore Services')}</span>
              </Link>
            </motion.div>

            {/* Social Proof Line */}
            <p className="text-xs sm:text-sm text-slate-500 font-medium mb-8">
              {t('hero.socialProof', 'Trusted by 2,000+ Students & Professionals from Top Universities')}
            </p>

            {/* 4 Key Hero Stats (500+, 2000+, 98%, 5★) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
              className="pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center w-full max-w-4xl mx-auto mb-10"
            >
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-teal-200 hover:bg-white transition-all shadow-2xs">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight" style={{ color: '#0f172a' }}>500+</p>
                <p className="text-xs font-semibold text-slate-600 mt-1">{t('hero.stat.projectsLabel', 'Projects Completed')}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-teal-200 hover:bg-white transition-all shadow-2xs">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight" style={{ color: '#0f172a' }}>2000+</p>
                <p className="text-xs font-semibold text-slate-600 mt-1">Happy Clients</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-teal-200 hover:bg-white transition-all shadow-2xs">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight" style={{ color: '#0f172a' }}>98%</p>
                <p className="text-xs font-semibold text-slate-600 mt-1">{t('hero.stat.satisfactionLabel', 'Satisfaction Rate')}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-teal-200 hover:bg-white transition-all shadow-2xs">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight" style={{ color: '#0f172a' }}>5★</p>
                <p className="text-xs font-semibold text-slate-600 mt-1">Average Rating</p>
              </div>
            </motion.div>

            {/* Core Value Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left w-full"
            >
              <div className="p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-teal-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs group">
                <p className="text-xs font-semibold text-slate-900 group-hover:text-[#0E9E83] transition-colors" style={{ color: '#0f172a' }}>
                  Structured Execution
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5" style={{ color: '#64748b' }}>
                  Defined milestones &amp; deliverables
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-teal-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs group">
                <p className="text-xs font-semibold text-slate-900 group-hover:text-[#0E9E83] transition-colors" style={{ color: '#0f172a' }}>
                  Direct Guidance
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5" style={{ color: '#64748b' }}>
                  Walkthroughs &amp; learning sessions
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-teal-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs group">
                <p className="text-xs font-semibold text-slate-900 group-hover:text-[#0E9E83] transition-colors" style={{ color: '#0f172a' }}>
                  Multi-Stack Expertise
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5" style={{ color: '#64748b' }}>
                  Full-stack, AI, research &amp; SEO
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-teal-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs group">
                <p className="text-xs font-semibold text-slate-900 group-hover:text-[#0E9E83] transition-colors" style={{ color: '#0f172a' }}>
                  Global Standards
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5" style={{ color: '#64748b' }}>
                  Serving clients worldwide
                </p>
              </div>
            </motion.div>
          </div>

          {/* Polished Interface Mockup / Technical Workspace Visual - Full Coverage */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
            className="mt-14 w-full max-w-[1600px] mx-auto rounded-2xl border border-slate-800 bg-slate-950 text-slate-200 shadow-2xl overflow-hidden hover:border-slate-700 transition-all duration-300"
          >
            {/* Apple / Mac OS style Mockup chrome */}
            <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/90 border-b border-slate-800/80 text-xs gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] inline-block shadow-xs shrink-0" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] inline-block shadow-xs shrink-0" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] inline-block shadow-xs shrink-0" />
                <span className="ml-1 sm:ml-2 font-mono text-[10px] sm:text-[11px] text-slate-400 truncate">
                  workspace.karyasaarthi.com/project-hub
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 text-slate-400 text-[10px] sm:text-[11px] shrink-0">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-medium text-emerald-400 hidden xs:inline">Live Project Engine</span>
                <span className="font-medium text-emerald-400 xs:hidden">Live</span>
              </div>
            </div>

            {/* Dashboard Content Mockup */}
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                <p className="text-slate-400 font-medium text-[11px] uppercase tracking-wider mb-2">Milestone Tracking</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 border border-slate-800/60">
                    <span className="text-slate-200 font-medium">1. Technical Specification</span>
                    <span className="text-emerald-400 font-semibold text-[10px]">Verified ✓</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 border border-slate-800/60">
                    <span className="text-slate-200 font-medium">2. Core Build / Analysis</span>
                    <span className="text-teal-400 font-semibold text-[10px]">In Progress 85%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 border border-slate-800/60">
                    <span className="text-slate-300 font-medium">3. Peer Review &amp; Walkthrough</span>
                    <span className="text-slate-500 text-[10px]">Scheduled</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                <p className="text-slate-400 font-medium text-[11px] uppercase tracking-wider mb-2">Architecture &amp; Artifacts</p>
                <div className="space-y-2 font-mono text-[11px]">
                  <div className="p-2 rounded-lg bg-slate-950/90 text-slate-300 border border-slate-800/50">
                    <span className="text-teal-400">git</span> checkout release/v2.4<br />
                    <span className="text-emerald-400">✓ 42 unit tests passed</span><br />
                    <span className="text-slate-400">✓ Documentation generated</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans">
                    Clean code, structured documentation, and artifact packages delivered.
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                <p className="text-slate-400 font-medium text-[11px] uppercase tracking-wider mb-2">Guided Learning Session</p>
                <div className="p-3 rounded-lg bg-teal-950/40 border border-teal-900/50 mb-2">
                  <p className="text-teal-200 font-medium text-xs mb-1">Interactive Code &amp; Thesis Review</p>
                  <p className="text-[11px] text-teal-300/80">
                    Understand the codebase architecture, methodology, and rationale to defend or present with total confidence.
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>Mentor Assigned</span>
                  <span className="text-emerald-400 font-semibold">Active Specialist</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        initialTab={modalTab}
      />
    </>
  )
}
