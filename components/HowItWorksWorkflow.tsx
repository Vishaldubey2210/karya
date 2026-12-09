'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper'
import { EffectCreative, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-creative'
import 'swiper/css/navigation'
import { useLanguage } from '@/context/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

interface WorkflowStep {
  step: string
  tabLabel: string
  title: string
  description: string
  detail: string
  badge: string
  icon: React.ReactNode
}

function StepVisualStage({ step }: { step: WorkflowStep }) {
  return (
    <div className="relative w-full h-full min-h-[240px] sm:min-h-[260px] md:min-h-[310px] md:aspect-[562/340] bg-gradient-to-br from-emerald-50 via-teal-50/75 to-slate-100 dark:from-[#0D213B] dark:via-[#112D4E] dark:to-[#0A192F] p-5 sm:p-6 md:p-7 flex flex-col justify-between overflow-hidden select-none">
      {/* Soft radial glow & subtle grid */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-emerald-400/15 dark:bg-teal-400/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.18] dark:opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#0d9488 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Oversized Step Number Watermark */}
      <span
        aria-hidden="true"
        className="absolute -bottom-5 right-5 text-[7rem] sm:text-[8.5rem] lg:text-[9.5rem] font-black leading-none font-mono text-emerald-900/[0.06] dark:text-teal-300/[0.07] pointer-events-none"
      >
        {step.step}
      </span>

      {/* Top Row: Step Icon Container + Status Pill */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="w-12 h-12 rounded-2xl bg-white/95 dark:bg-[#183B6B] border border-teal-200/70 dark:border-teal-500/30 flex items-center justify-center shadow-sm">
          {step.icon}
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 dark:bg-slate-900/80 border border-emerald-200/80 dark:border-teal-700/60 text-[11px] font-bold text-teal-800 dark:text-teal-300 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{step.badge}</span>
        </span>
      </div>

      {/* Step-Specific Interactive Stage Graphic */}
      <div className="relative z-10 my-4 sm:my-5">
        {step.step === '01' && (
          <div className="rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-emerald-200/70 dark:border-slate-700/80 p-4 sm:p-5 shadow-md space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span>Structured Project Brief</span>
              <span className="text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 rounded-md text-[10.5px]">
                Feasibility &lt; 24h
              </span>
            </div>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Requirements &amp; Guidelines Parsed</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">OK</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-500" />
                  <span>Timeline &amp; Milestone Breakdown</span>
                </span>
                <span className="text-[10px] font-mono text-teal-700 dark:text-teal-400 font-bold">READY</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Scope Matrix', 'Fixed Quote', 'Zero Ambiguity'].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-emerald-200/70 dark:border-teal-800/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {step.step === '02' && (
          <div className="rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-emerald-200/70 dark:border-slate-700/80 p-4 sm:p-5 shadow-md space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span>Domain Specialist Alignment</span>
              <span className="text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2 py-0.5 rounded-md text-[10.5px]">
                Vetted Pod Assigned
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
              {[
                'Academic Research',
                'Full-Stack Web',
                'AI & Data Science',
                'Digital Growth',
              ].map((domain, idx) => (
                <div
                  key={domain}
                  className={`px-2.5 py-2 rounded-xl border flex items-center gap-2 ${
                    idx < 2
                      ? 'bg-emerald-50/90 dark:bg-teal-950/70 border-emerald-300 dark:border-teal-700 text-slate-900 dark:text-white'
                      : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">{domain}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step.step === '03' && (
          <div className="rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-emerald-200/70 dark:border-slate-700/80 p-4 sm:p-5 shadow-md space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span>Active Sprint &amp; Walkthroughs</span>
              <span className="text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 rounded-md text-[10.5px]">
                Live Milestones
              </span>
            </div>
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Architecture &amp; Core Commits</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">100%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>1-on-1 Concept Walkthrough</span>
                  <span className="font-mono text-teal-700 dark:text-teal-400">In Review</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        )}

        {step.step === '04' && (
          <div className="rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-emerald-200/70 dark:border-slate-700/80 p-4 sm:p-5 shadow-md space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span>Verified Deliverables Package</span>
              <span className="text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded-md text-[10.5px]">
                100% IP Rights
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              {[
                'Turnitin Verified',
                'Full Source Code',
                'Complete Docs',
                'Revision Warranty',
              ].map((item) => (
                <div
                  key={item}
                  className="px-2.5 py-2 rounded-xl bg-emerald-50/80 dark:bg-teal-950/60 border border-emerald-200/80 dark:border-teal-800/70 flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 dark:text-emerald-400 font-black">✓</span>
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Subtle Label */}
      <div className="relative z-10 flex items-center gap-2 text-[11px] font-semibold text-teal-900/75 dark:text-teal-300/80">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
        <span>{step.detail}</span>
      </div>
    </div>
  )
}

export default function HowItWorksWorkflow() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState(0)
  const [isBeginning, setIsBeginning] = useState(true)
  const [isEnd, setIsEnd] = useState(false)
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null)
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null)

  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const tabsContainerRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const carouselRowRef = useRef<HTMLDivElement>(null)
  const carouselBoxRef = useRef<HTMLDivElement>(null)
  const prevWrapRef = useRef<HTMLDivElement>(null)
  const nextWrapRef = useRef<HTMLDivElement>(null)
  const swiperRef = useRef<SwiperType | null>(null)

  const steps: WorkflowStep[] = [
    {
      step: '01',
      tabLabel: '01 · Scoping',
      title: t('workflow.step1.title', 'Share Your Requirements'),
      description:
        'Submit your project brief, academic guidelines, or technical specs via our quick estimate form.',
      detail: 'Scope evaluation & timeline feasibility',
      badge: 'Step 1: Scoping',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
    {
      step: '02',
      tabLabel: '02 · Team Match',
      title: t('workflow.step2.title', 'Get Matched with Experts'),
      description:
        'Get paired with a dedicated specialist team in research, full-stack web, AI, or digital growth.',
      detail: 'Domain-specific technical alignment',
      badge: 'Step 2: Team Match',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      step: '03',
      tabLabel: '03 · Execution',
      title: t('workflow.step3.title', 'Collaborate & Track Sprints'),
      description:
        'Track milestone updates, inspect commits, and join 1-on-1 walkthroughs to master every step.',
      detail: 'Continuous feedback & mentorship',
      badge: 'Step 3: Execution',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      step: '04',
      tabLabel: '04 · Delivery',
      title: t('workflow.step4.title', 'Review & Full IP Delivery'),
      description:
        'Receive verified deliverables with docs, Turnitin reports, source code, and revision warranty.',
      detail: 'Complete ownership & 100% IP rights',
      badge: 'Step 4: Delivery',
      icon: (
        <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
    },
  ]

  // GSAP ScrollTrigger entrance animations inside gsap.context()
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current && sectionRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: '100%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      const validTabs = tabRefs.current.filter((el): el is HTMLButtonElement => Boolean(el))
      if (validTabs.length > 0 && tabsContainerRef.current) {
        gsap.fromTo(
          validTabs,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: tabsContainerRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      if (carouselBoxRef.current && carouselRowRef.current) {
        gsap.fromTo(
          carouselBoxRef.current,
          { opacity: 0, x: 250, z: -250 },
          {
            opacity: 1,
            x: 0,
            z: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: carouselRowRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }

      if (prevWrapRef.current && carouselRowRef.current) {
        gsap.fromTo(
          prevWrapRef.current,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: carouselRowRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }

      if (nextWrapRef.current && carouselRowRef.current) {
        gsap.fromTo(
          nextWrapRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: carouselRowRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleTabClick = (index: number) => {
    setActiveTab(index)
    swiperRef.current?.slideTo(index)
  }

  const handleSlideChange = (swiper: SwiperType) => {
    const idx = swiper.activeIndex
    setActiveTab(idx)
    setIsBeginning(swiper.isBeginning)
    setIsEnd(swiper.isEnd)
    const tabEl = tabRefs.current[idx]
    if (tabEl) {
      tabEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="workflow"
      aria-label="How Karya Saarthi Works"
      className="scroll-mt-44 md:scroll-mt-52 py-10 md:py-12 bg-white dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-x-clip"
    >
      <div id="how-it-works" className="scroll-mt-44 md:scroll-mt-52" />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Masked Slide-Up Reveal */}
        <div className="max-w-3xl mx-auto text-center mb-5 md:mb-6">
          <div className="inline-block overflow-hidden">
            <h2
              ref={headingRef}
              className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-tight font-heading pb-0.5"
            >
              How Karya Saarthi Works
            </h2>
          </div>
        </div>

        {/* Pill Navigation Tabs (horizontally scrollable on mobile with scroll-snap-type: x proximity) */}
        <div
          ref={tabsContainerRef}
          className="flex items-center md:justify-center gap-2.5 sm:gap-3 overflow-x-auto pb-1.5 mb-6 md:mb-7 [scroll-snap-type:x_proximity] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          role="tablist"
          aria-label="Workflow steps navigation"
        >
          {steps.map((s, idx) => {
            const isActive = activeTab === idx
            return (
              <button
                key={s.step}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabClick(idx)}
                style={{ padding: '0.6rem 1.25rem' }}
                className={`[scroll-snap-align:center] rounded-[2rem] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-all duration-300 ease-out cursor-pointer ${
                  isActive
                    ? 'bg-[#0f172a] text-white border-[#0f172a] dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500 shadow-md'
                    : 'bg-white/70 dark:bg-[#112D4E]/80 text-slate-700 dark:text-slate-200 border-slate-200/90 dark:border-slate-600/50 hover:bg-teal-50/80 hover:border-teal-300 dark:hover:bg-[#183B6B]'
                }`}
              >
                {s.tabLabel}
              </button>
            )
          })}
        </div>

        {/* Carousel Row with Side Arrows (>1024px) */}
        <div
          ref={carouselRowRef}
          className="flex items-center gap-4 lg:gap-8 max-w-6xl mx-auto"
          style={{ perspective: '1200px' }}
        >
          {/* Left Prev Arrow (>1024px) */}
          <div ref={prevWrapRef} className="hidden min-[1025px]:flex shrink-0">
            <button
              ref={setPrevEl}
              type="button"
              aria-label="Previous workflow step"
              disabled={isBeginning}
              className={`ks-wf-arrow flex items-center justify-center w-14 h-14 cursor-pointer transition-opacity duration-300 ${
                isBeginning ? 'opacity-25 pointer-events-none' : 'opacity-100'
              }`}
            >
              <svg
                className="ks-wf-arrow-icon w-6 h-6 text-[#0f172a] dark:text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>
          </div>

          {/* 3D Carousel Box */}
          <div
            ref={carouselBoxRef}
            className="flex-1 min-w-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Swiper
              modules={[EffectCreative, Navigation]}
              speed={600}
              resistanceRatio={0}
              grabCursor={true}
              effect="creative"
              autoHeight={true}
              creativeEffect={{
                prev: { opacity: 0, translate: ['-100%', 0, -300] },
                next: { opacity: 0, translate: ['100%', 0, -300] },
              }}
              navigation={{
                prevEl,
                nextEl,
              }}
              onBeforeInit={(swiper) => {
                swiperRef.current = swiper
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper
                setIsBeginning(swiper.isBeginning)
                setIsEnd(swiper.isEnd)
              }}
              onSlideChange={handleSlideChange}
              className="w-full"
            >
              {steps.map((s) => (
                <SwiperSlide key={s.step}>
                  {/* Signature Asymmetric Card Box */}
                  <div className="ks-wf-card flex flex-col md:flex-row bg-slate-50/90 dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/35 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_50px_rgba(3,10,24,0.6)] overflow-hidden">
                    {/* Left 50% Visual Stage */}
                    <div className="w-full md:flex-[0_0_50%]">
                      <StepVisualStage step={s} />
                    </div>

                    {/* Right 50% Content Panel */}
                    <div className="w-full md:flex-[0_0_50%] p-5 sm:p-7 md:px-10 md:py-7 flex flex-col justify-between text-left">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <span className="text-[11px] font-bold tracking-wider uppercase text-teal-800 dark:text-teal-300 bg-teal-100/80 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800/80 px-3 py-1 rounded-full">
                            {s.badge}
                          </span>
                          <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-400">
                            {s.step} / 04
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-slate-900 dark:text-white tracking-tight font-heading mb-2.5 leading-snug">
                          {s.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                          {s.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-700/70 space-y-3">
                        <div className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 font-semibold">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          <span>{s.detail}</span>
                        </div>

                        <div className="p-3 sm:px-4 sm:py-3 rounded-2xl bg-gradient-to-r from-teal-50 via-white to-emerald-50 dark:from-[#0D213B] dark:via-[#163864] dark:to-[#0D213B] border border-teal-200/80 dark:border-slate-600/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                              Ready to start with verified specialists?
                            </p>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                              Detailed milestone estimate within 24 hours.
                            </p>
                          </div>
                          <Link
                            href="/services"
                            className="bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-semibold px-4 py-2 rounded-full shadow-sm text-xs transition-all hover:-translate-y-0.5 shrink-0 inline-flex items-center justify-center gap-1 whitespace-nowrap"
                          >
                            Start Scoping Now →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Right Next Arrow (>1024px) */}
          <div ref={nextWrapRef} className="hidden min-[1025px]:flex shrink-0">
            <button
              ref={setNextEl}
              type="button"
              aria-label="Next workflow step"
              disabled={isEnd}
              className={`ks-wf-arrow flex items-center justify-center w-14 h-14 cursor-pointer transition-opacity duration-300 ${
                isEnd ? 'opacity-25 pointer-events-none' : 'opacity-100'
              }`}
            >
              <svg
                className="ks-wf-arrow-icon w-6 h-6 text-[#0f172a] dark:text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .ks-wf-card {
          min-height: 310px;
          border-radius: 20px 130px 20px 20px;
        }
        @media (max-width: 768px) {
          .ks-wf-card {
            min-height: 0;
            border-radius: 18px;
          }
        }
        .ks-wf-arrow {
          position: relative;
        }
        .ks-wf-arrow::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 2.5px solid #0f172a;
          border-radius: 100%;
          transform: scale(0.5);
          opacity: 0;
          transition: all 0.3s ease;
          pointer-events: none;
        }
        html.dark .ks-wf-arrow::before,
        [data-theme='dark'] .ks-wf-arrow::before {
          border-color: #34d399;
        }
        .ks-wf-arrow-icon {
          transition: all 0.3s ease;
        }
        .ks-wf-arrow:hover::before {
          transform: scale(1);
          opacity: 1;
        }
        .ks-wf-arrow:hover .ks-wf-arrow-icon {
          transform: scale(0.55);
        }
      `}</style>
    </section>
  )
}
