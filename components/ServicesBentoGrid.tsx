'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/context/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

interface ServiceCard {
  id: string
  title: string
  category: string
  description: string
  features: string[]
  href: string
  ctaLabel: string
  tag?: string
  gifSrc: string
  imageAlt: string
}

export default function ServicesBentoGrid() {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  const introSectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const arrowOuterRef = useRef<HTMLDivElement>(null)
  const arrowInnerRef = useRef<HTMLDivElement>(null)
  const arrowAngleRef = useRef<number>(0)
  const lastScrollYRef = useRef<number>(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const chars = headingRef.current.querySelectorAll('.services-char')
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { y: '115%', opacity: 0 },
            {
              y: '0%',
              opacity: 1,
              duration: 0.9,
              stagger: 0.05,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          )
        }
      }
    }, introSectionRef)

    if (typeof window === 'undefined' || shouldReduceMotion || !arrowInnerRef.current) {
      return () => ctx.revert()
    }

    lastScrollYRef.current = window.scrollY
    const rotateTo = gsap.quickTo(arrowInnerRef.current, 'rotate', {
      duration: 0.45,
      ease: 'power2.out',
    })

    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollYRef.current
      lastScrollYRef.current = currentY

      if (delta !== 0) {
        // Scroll down (delta > 0) rotates anticlockwise (negative); scroll up rotates clockwise (positive)
        arrowAngleRef.current -= delta * 0.14
        rotateTo(arrowAngleRef.current)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      ctx.revert()
    }
  }, [shouldReduceMotion])

  const servicesData: ServiceCard[] = [
    {
      id: 'academic',
      title: t('service.academic.title', 'Academic and Research Support'),
      category: t('service.academic.category', 'Research & Methodology'),
      description: t(
        'service.academic.desc',
        'Methodologically rigorous guidance for students, researchers, and academicians across quantitative and qualitative domains.'
      ),
      features: [
        'Research assistance & literature reviews',
        'Technical documentation & formatting',
        'Thesis & dissertation guidance',
        'Simulation, modeling & data analysis',
      ],
      href: '/services#academic',
      ctaLabel: 'Explore Academic Services',
      gifSrc: '/images/services/showcase-academic.gif',
      imageAlt: 'Academic research charts, scientific data modeling, and thesis visualization animation',
    },
    {
      id: 'software',
      title: t('service.software.title', 'Software and Web Development'),
      category: t('service.software.category', 'Engineering & Architecture'),
      description: t(
        'service.software.desc',
        'Production-ready digital products built with modern frameworks, high security, and scalable cloud architectures.'
      ),
      features: [
        'Modern responsive website development',
        'Full-stack web applications & portals',
        'REST & GraphQL API integrations',
        'Cloud setup, database design & CI/CD',
      ],
      href: '/services#technical',
      ctaLabel: 'Explore Software Services',
      gifSrc: '/images/services/showcase-software.gif',
      imageAlt: 'Full-stack web interfaces, code blocks, and cloud architecture showcase animation',
    },
    {
      id: 'digital',
      title: t('service.digital.title', 'Digital Growth and Marketing'),
      category: t('service.digital.category', 'Search & Acquisition'),
      description: t(
        'service.digital.desc',
        'Data-driven visibility strategies designed to build organic international traffic and verifiable customer acquisition.'
      ),
      features: [
        'Technical & International SEO architecture',
        'Conversion-focused content marketing',
        'Analytics setup & user flow reporting',
        'Targeted campaign management',
      ],
      href: '/services#marketing',
      ctaLabel: 'Explore Growth Services',
      gifSrc: '/images/services/showcase-digital.gif',
      imageAlt: 'SEO analytics dashboard, organic traffic growth curves, and acquisition metrics animation',
    },
    {
      id: 'solution',
      title: t('service.solution.title', 'Saarthi Solution Services'),
      category: t('service.solution.category', 'Core Digital & Academic'),
      description: t(
        'service.solution.desc',
        'End-to-end execution across Software & AI Development, Academic Research, Dissertation, Technical Simulations, and Corporate Solutions.'
      ),
      features: [
        'Full-stack web, mobile app & AI engineering',
        'Thesis, dissertation & research methodology',
        'Data science, machine learning & analytics',
        'Transparent milestone escrow & strict NDA',
      ],
      href: '/services?tab=solution',
      ctaLabel: 'Explore Saarthi Solutions',
      tag: 'Core Solutions',
      gifSrc: '/images/services/showcase-solution.gif',
      imageAlt: 'Connected AI pipelines, full-stack software, and enterprise solutions animation',
    },
    {
      id: 'craft',
      title: 'Saarthi Craft (Models & Files)',
      category: t('service.craft.category', 'Physical Exhibits & TLM Aids'),
      description: t(
        'service.craft.desc',
        'Curated physical models, handcrafted teaching aids, working science kits, and academic exhibition files crafted by verified specialists.'
      ),
      features: [
        'B.Ed TLM aids, chart sets & lesson plans',
        'Medical & nursing 3D anatomical models',
        'Robotics, IoT & Arduino working kits',
        'Science exhibition models & legal files',
      ],
      href: '/services?tab=craft',
      ctaLabel: 'Explore Saarthi Craft',
      tag: '500+ Items',
      gifSrc: '/images/services/showcase-craft.gif',
      imageAlt: '3D educational models, robotics prototypes, and science exhibition kits animation',
    },
    {
      id: 'xpress',
      title: t('service.xpress.title', 'Saarthi Xpress (Fast Track)'),
      category: t('service.xpress.category', 'Accelerated Turnaround'),
      description: t(
        'service.xpress.desc',
        'Fast-track execution for time-critical needs, with feasibility verification before any work commences.'
      ),
      features: [
        'Eligible quick-turnaround technical tasks',
        'Urgent code debugging & bug fixes',
        'Rapid deck & presentation formatting',
        'Same-day critical issue resolution',
      ],
      href: '/saarthi-xpress',
      ctaLabel: 'Launch Saarthi Xpress',
      tag: 'Quick Delivery',
      gifSrc: '/images/services/showcase-xpress.gif',
      imageAlt: 'High-speed sprint workflow, rapid task dispatch, and fast-track execution animation',
    },
  ]

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="scroll-mt-36 md:scroll-mt-44 bg-slate-50/70 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-x-clip pb-20 md:pb-28"
    >
      {/* ── 1. Editorial "OUR SERVICES" Intro Section with Atmospheric Mesh & Two-Layer Scroll-Scrubbed Arrow ── */}
      <div
        ref={introSectionRef}
        className="relative w-full min-h-[76vh] sm:min-h-[82vh] flex items-center overflow-x-clip px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 py-20 sm:py-28"
      >
        {/* Soft Blurred Cyan, Blue, Pink & Purple Gradient Backdrop */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 left-[6%] w-[36rem] h-[36rem] rounded-full bg-cyan-300/35 dark:bg-cyan-500/20 blur-[120px]" />
          <div className="absolute top-[12%] left-[34%] w-[40rem] h-[40rem] rounded-full bg-blue-400/30 dark:bg-blue-600/20 blur-[130px]" />
          <div className="absolute bottom-[-12%] right-[16%] w-[38rem] h-[38rem] rounded-full bg-pink-300/35 dark:bg-pink-500/20 blur-[130px]" />
          <div className="absolute top-[18%] -right-24 w-[34rem] h-[34rem] rounded-full bg-purple-400/30 dark:bg-purple-600/25 blur-[130px]" />
        </div>

        <div className="relative z-10 w-full select-none flex flex-col">
          {/* Heading Container with Bottom-Right Anchored Two-Layer Arrow */}
          <div className="relative w-full flex flex-col min-[850px]:block">
            <h2
              ref={headingRef}
              className="text-[clamp(3.6rem,12.5vw,10.75rem)] font-black tracking-[-0.045em] leading-[0.9] text-slate-950 dark:text-white font-heading uppercase"
            >
              <span className="block">
                <span className="split-word inline-block overflow-hidden align-top">
                  {'OUR'.split('').map((ch, idx) => (
                    <span
                      key={`our-${idx}`}
                      className="split-char services-char inline-block will-change-transform"
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              </span>
              <span className="block min-[850px]:pl-[13.5%]">
                <span className="split-word inline-block overflow-hidden align-top">
                  {'SERVICES'.split('').map((ch, idx) => (
                    <span
                      key={`srv-${idx}`}
                      className="split-char services-char inline-block will-change-transform"
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              </span>
            </h2>

            {/* Outer Arrow Wrapper (Stays Fixed/Stable Next to OUR SERVICES) */}
            <div
              ref={arrowOuterRef}
              aria-hidden="true"
              className="mt-6 self-end min-[850px]:mt-0 min-[850px]:absolute min-[850px]:bottom-0 min-[850px]:right-0 min-[850px]:h-full flex items-end justify-end pointer-events-none text-slate-950 dark:text-white"
            >
              {/* Inner Arrow Wrapper (Enlarged & Rotates Smoothly In-Place on Scroll) */}
              <div
                ref={arrowInnerRef}
                className="flex items-center justify-center h-28 sm:h-36 min-[850px]:h-[1.75ch] origin-center text-[clamp(3.6rem,12.5vw,10.75rem)] will-change-transform"
              >
                <svg
                  viewBox="0 0 120 120"
                  fill="currentColor"
                  className="h-full w-auto"
                >
                  <path d="M98 16.5L103.5 22L28.5 97H88V105H15V32H23V91.5L98 16.5Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Full-Width Sticky Stacking Service Cards Showcase ── */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-4 sm:pt-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.01, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full flex flex-col"
        >
          {servicesData.map((card, idx) => {
            const isLast = idx === servicesData.length - 1
            return (
              <article
                key={card.id}
                style={{
                  top: 'calc(var(--navbar-height, 136px) + 16px)',
                  zIndex: idx + 1,
                }}
                className={`sticky w-full h-[610px] sm:h-[570px] md:h-[470px] lg:h-[510px] rounded-[34px] sm:rounded-[42px] lg:rounded-[48px] bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-5 sm:p-8 md:p-9 lg:p-12 shadow-[0_22px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_24px_65px_rgba(3,10,24,0.65)] group overflow-hidden ${
                  isLast ? 'mb-0' : 'mb-[28vh] sm:mb-[32vh]'
                }`}
              >
                <div className="h-full grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 lg:gap-12 items-stretch">
                  {/* Left Side: Category, Title, Description, Service Points & CTA */}
                  <div className="md:col-span-6 lg:col-span-6 flex flex-col justify-between min-h-0 order-2 md:order-1">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                        <span className="text-xs sm:text-[13px] font-semibold text-[#0D9488] dark:text-teal-300 tracking-wide">
                          {card.category}
                        </span>
                        {card.tag && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-teal-200 border border-slate-200/80 dark:border-slate-600/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-teal-400" />
                            {card.tag}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-[28px] lg:text-[34px] font-extrabold tracking-tight text-slate-950 dark:text-white mb-2.5 sm:mb-3.5 group-hover:text-[#0D9488] dark:group-hover:text-teal-300 transition-colors duration-200 font-heading leading-[1.15]">
                        {card.title}
                      </h3>

                      <p className="text-xs sm:text-sm lg:text-[15.5px] text-slate-600 dark:text-slate-300 leading-relaxed mb-4 sm:mb-6 font-normal max-w-xl line-clamp-3">
                        {card.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 sm:gap-y-2.5">
                        {card.features.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] lg:text-sm text-slate-700 dark:text-slate-200 font-normal"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-teal-400 shrink-0 mt-1.5 lg:mt-2" />
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3 shrink-0">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-[#0D9488] dark:bg-[#13C6A4] dark:hover:bg-[#10B981] text-white dark:text-[#0B2545] text-xs sm:text-sm font-bold transition-all duration-200 group/cta"
                      >
                        <span>{card.ctaLabel}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover/cta:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                      <span className="text-xs text-slate-400 dark:text-slate-400 font-medium hidden sm:inline">
                        Transparent Scope
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Large Studio Visual / Animated GIF Media Panel */}
                  <div className="md:col-span-6 lg:col-span-6 relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-slate-100 dark:bg-[#0D213B] border border-slate-200/75 dark:border-slate-700/60 h-44 sm:h-48 md:h-full order-1 md:order-2">
                    <img
                      src={card.gifSrc}
                      alt={card.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
