'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowDown, Check, ShieldCheck, Clock, Users } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const SERVICE_TAGS = [
  { label: 'Software & Web Apps', href: '/services#technical' },
  { label: 'Thesis & Research', href: '/services#academic' },
  { label: 'Digital Growth & SEO', href: '/services#marketing' },
  { label: 'Saarthi Xpress 1–24h', href: '/saarthi-xpress' },
  { label: 'Saarthi Craft Models', href: '/services?tab=craft' },
]

export default function HeroSection() {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  const floatSlow = shouldReduceMotion
    ? {}
    : {
        animate: { y: [0, -8, 0] },
        transition: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' as const },
      }

  const floatMedium = shouldReduceMotion
    ? {}
    : {
        animate: { y: [0, 7, 0] },
        transition: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.6 },
      }

  const floatGentle = shouldReduceMotion
    ? {}
    : {
        animate: { y: [0, -6, 0] },
        transition: { duration: 7.2, repeat: Infinity, ease: 'easeInOut' as const, delay: 1.1 },
      }

  return (
    <section
      aria-label="Hero - Your Vision. Our Expertise. Your Success."
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white dark:from-[#0B2545] dark:via-[#0D2B52] dark:to-[#0B2545] min-h-[calc(100svh-var(--navbar-height,108px))] flex items-center"
      style={{
        paddingTop: 'calc(var(--navbar-height, 108px) + 28px)',
        paddingBottom: 'clamp(48px, 6vw, 84px)',
      }}
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(13, 148, 136, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(13, 148, 136, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: '44px 44px',
        }}
      />

      {/* Ambient Navy & Teal Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full bg-teal-200/30 dark:bg-teal-500/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[620px] h-[540px] rounded-full bg-sky-100/45 dark:bg-[#13C6A4]/10 blur-3xl pointer-events-none"
      />

      {/* Full-Width Full-Bleed Content Container (No outer framed card/box) */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* ── Left Column: Headline, Subtitle, Description, Service Tags, CTAs, Trust Points ── */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Main Display Headline */}
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="text-[2.25rem] sm:text-5xl xl:text-[3.5rem] 2xl:text-[4rem] font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.08] font-heading"
            >
              Your Vision. Our Expertise.{' '}
              <span className="text-[#0D9488] dark:text-[#13C6A4] block sm:inline">
                Your Success.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
              className="mt-4 text-base sm:text-xl font-bold text-[#172B45] dark:text-teal-200 tracking-tight"
            >
              {t('hero.slogan', 'Hum Hai Aapke Saarthi — Your Trusted Partner.')}
            </motion.h2>

            {/* Concise Description */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
              className="mt-4 text-sm sm:text-base lg:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl"
            >
              {t(
                'hero.desc1',
                'Have an idea to build, a thesis to complete, or software to engineer? Karya Saarthi combines vetted domain expertise with 1-on-1 walkthrough guidance so you master your work with confidence and complete IP ownership.'
              )}
            </motion.p>

            {/* Service Tags */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2 max-w-xl"
              aria-label="Core service domains"
            >
              {SERVICE_TAGS.map((tag) => (
                <Link
                  key={tag.label}
                  href={tag.href}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/90 dark:bg-[#112D4E]/90 text-[#0B2545] dark:text-slate-200 border border-slate-200/90 dark:border-teal-500/30 hover:border-[#0D9488] dark:hover:border-[#13C6A4] hover:text-[#0D9488] dark:hover:text-[#13C6A4] shadow-2xs transition-all duration-200 hover:-translate-y-0.5"
                >
                  {tag.label}
                </Link>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: 'easeOut' }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto"
            >
              <Link
                href="/estimate"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#13C6A4] dark:hover:bg-[#10B981] text-white dark:text-[#0B2545] font-bold text-sm shadow-lg shadow-teal-600/20 dark:shadow-[0_6px_24px_rgba(19,198,164,0.3)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2 group"
              >
                <span>Start Your Project</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/services"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white dark:bg-[#112D4E] hover:bg-slate-50 dark:hover:bg-[#173A63] text-[#0B2545] dark:text-slate-100 font-semibold text-sm border border-slate-300/90 dark:border-slate-500/50 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2 shadow-2xs"
              >
                <span>Explore Services</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Real Policy & Execution Trust Points */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: 'easeOut' }}
              className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-700/60 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 w-full max-w-xl"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-[#112D4E] border border-teal-200/80 dark:border-teal-500/40 text-[#0D9488] dark:text-[#13C6A4] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>Strict NDA Confidentiality</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-[#112D4E] border border-teal-200/80 dark:border-teal-500/40 text-[#0D9488] dark:text-[#13C6A4] flex items-center justify-center shrink-0">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>Guaranteed Response &lt; 24h</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-[#112D4E] border border-teal-200/80 dark:border-teal-500/40 text-[#0D9488] dark:text-[#13C6A4] flex items-center justify-center shrink-0">
                  <Users className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>Direct Specialist Collaboration</span>
              </span>
            </motion.div>
          </div>

          {/* ── Right Column: Unframed Layered Floating Portfolio Visual Composition ── */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
              className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-center py-6 sm:py-8"
            >
              {/* Primary Centerpiece Portfolio Visual (No outer container frame) */}
              <motion.div
                {...floatGentle}
                className="relative z-10 w-[86%] sm:w-[78%] lg:w-[82%] ml-auto mr-auto lg:mr-4 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,37,69,0.22)] dark:shadow-[0_28px_64px_-12px_rgba(2,8,20,0.75)] border border-white/80 dark:border-teal-400/20 bg-white dark:bg-[#112D4E] group"
              >
                <Link href="/portfolio/karyasaarthi-net" className="block relative aspect-[16/10]">
                  <img
                    src="/images/why-karya-saarthi-3d.webp"
                    alt="Karya Saarthi integrated software engineering and academic execution showcase"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2545]/85 via-[#0B2545]/35 to-transparent p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#13C6A4] tracking-wide">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Client-Owned IP &amp; Walkthroughs
                      </span>
                      <p className="text-sm sm:text-base font-bold text-white leading-snug mt-0.5">
                        Custom Engineering &amp; Research Delivery
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Floating Top-Left Portfolio Tile: Cloud & Full-Stack Web */}
              <motion.div
                {...floatSlow}
                className="absolute top-0 left-0 sm:left-2 lg:left-0 z-20 w-[44%] sm:w-[40%] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_18px_40px_-12px_rgba(11,37,69,0.28)] border border-white/90 dark:border-teal-400/25 bg-[#0B2545] group"
              >
                <Link href="/services#technical" className="block relative aspect-[16/10]">
                  <img
                    src="/images/articles/modern-fullstack-architecture-v2.jpg"
                    alt="Full-stack cloud architecture project showcase"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2545]/90 to-transparent px-3 py-2">
                    <p className="text-[11px] sm:text-xs font-bold text-white truncate">
                      Full-Stack &amp; Cloud Systems
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* Floating Bottom-Left Portfolio Tile: Academic Research & Thesis */}
              <motion.div
                {...floatMedium}
                className="absolute bottom-1 sm:bottom-2 left-2 sm:left-6 lg:left-2 z-20 w-[45%] sm:w-[41%] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_18px_42px_-12px_rgba(11,37,69,0.28)] border border-white/90 dark:border-teal-400/25 bg-[#0B2545] group"
              >
                <Link href="/services#academic" className="block relative aspect-[16/10]">
                  <img
                    src="/images/articles/academic-research-paper-guide-v2.jpg"
                    alt="Academic research and thesis methodology portfolio"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2545]/90 to-transparent px-3 py-2">
                    <p className="text-[11px] sm:text-xs font-bold text-white truncate">
                      Thesis &amp; Research Methodology
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* Floating Bottom-Right Portfolio Tile: Hardware / IoT & Saarthi Craft */}
              <motion.div
                {...floatSlow}
                className="hidden sm:block absolute -bottom-1 right-1 lg:right-0 z-20 w-[36%] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_18px_40px_-12px_rgba(11,37,69,0.28)] border border-white/90 dark:border-teal-400/25 bg-white dark:bg-[#112D4E] group"
              >
                <Link href="/services?tab=craft" className="block relative aspect-[16/10]">
                  <img
                    src="/images/saarthi-craft/robotics-iot.jpg"
                    alt="Saarthi Craft IoT and robotics prototype build"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2545]/90 to-transparent px-3 py-2">
                    <p className="text-[11px] sm:text-xs font-bold text-white truncate">
                      IoT &amp; Prototype Models
                    </p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
