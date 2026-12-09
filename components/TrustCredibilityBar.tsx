'use client'

import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { UiIcon } from '@/components/UiIcon'

gsap.registerPlugin(ScrollTrigger)

interface CredibilityPillar {
  num: string
  icon: string
  titleLines: [string, string]
  description: string
}

const CREDIBILITY_PILLARS: CredibilityPillar[] = [
  {
    num: '01 —',
    icon: 'zap',
    titleLines: ['End-to-End', 'Delivery'],
    description:
      'Structured execution from initial requirements and architecture to production-ready deliverables.',
  },
  {
    num: '02 —',
    icon: 'graduation',
    titleLines: ['Guided', 'Comprehension'],
    description:
      'We walk you through every module, paper section, and code commit so you understand how it was built.',
  },
  {
    num: '03 —',
    icon: 'wrench',
    titleLines: ['Multi-Stack', 'Expertise'],
    description:
      'Specialized teams for full-stack engineering, academic research, UI/UX design, and digital growth.',
  },
  {
    num: '04 —',
    icon: 'lock',
    titleLines: ['Transparent &', 'Confidential'],
    description:
      'Clear scope definitions, defined revision policies, and strict NDA-level project confidentiality.',
  },
]

const HEADING_LINES = [
  'Shaping how scholars,',
  'founders, and teams',
  'ship real work.',
]

export default function TrustCredibilityBar() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const introRef = useRef<HTMLParagraphElement>(null)
  const cardsRowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validLines = lineRefs.current.filter((el): el is HTMLSpanElement => Boolean(el))
      if (validLines.length > 0 && sectionRef.current) {
        gsap.fromTo(
          validLines,
          { y: '115%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (introRef.current && sectionRef.current) {
        gsap.fromTo(
          introRef.current,
          { y: '100%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            delay: 0.18,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (cardsRowRef.current) {
        const cardTextEls = cardsRowRef.current.querySelectorAll('.ks-card-text')
        if (cardTextEls.length > 0) {
          gsap.fromTo(
            cardTextEls,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: cardsRowRef.current,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Trust and Credibility"
      className="py-16 sm:py-20 md:py-24 bg-slate-50/70 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-x-clip transition-colors duration-200"
    >
      {/* Subtle Theme-Matched Emerald, Teal & Soft Slate-Blue Ambient Glow Wash */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-24 right-[6%] w-[34rem] h-[26rem] rounded-full bg-emerald-300/25 dark:bg-emerald-500/15 blur-[110px]" />
        <div className="absolute bottom-[-10%] left-[38%] w-[30rem] h-[24rem] rounded-full bg-teal-300/25 dark:bg-teal-500/12 blur-[115px]" />
        <div className="absolute top-[28%] right-[24%] w-[26rem] h-[22rem] rounded-full bg-sky-200/30 dark:bg-sky-600/12 blur-[110px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* 1. Top Editorial 2-Column Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10 mb-12 sm:mb-16">
          {/* Left: Bold 3-line Masked Heading */}
          <h2 className="w-full md:max-w-[60%] text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-extrabold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-[1.08] font-heading">
            {HEADING_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-0.5">
                <span
                  ref={(el) => {
                    lineRefs.current[i] = el
                  }}
                  className="block will-change-transform"
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>

          {/* Right: Concise Intro Paragraph inside Masked Reveal */}
          <div className="w-full md:max-w-[460px] lg:max-w-[500px] overflow-hidden shrink-0">
            <p
              ref={introRef}
              className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal will-change-transform"
            >
              We combine milestone-backed technical execution with guided 1-on-1 comprehension — delivering verified engineering, academic research, and growth systems with strict confidentiality.
            </p>
          </div>
        </div>

        {/* 2. 4 Asymmetric Frosted Glass Cards Row with `×` Connectors */}
        <div
          ref={cardsRowRef}
          className="flex flex-col lg:flex-row items-stretch justify-between gap-3 lg:gap-0"
        >
          {CREDIBILITY_PILLARS.map((pillar, idx) => (
            <Fragment key={pillar.num}>
              <article className="ks-trust-card group flex-1 min-w-0 flex flex-col justify-between p-7 sm:p-8 lg:p-7 xl:p-9 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                <div>
                  {/* Card Top: Index (`01 —`) paired subtly with icon */}
                  <div className="ks-card-text flex items-center justify-between gap-2 mb-6 sm:mb-7">
                    <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-emerald-700 dark:text-teal-300">
                      {pillar.num}
                    </span>
                    <span className="text-slate-500/80 dark:text-teal-300/75 group-hover:text-emerald-700 dark:group-hover:text-teal-300 transition-colors">
                      <UiIcon name={pillar.icon} className="w-4 h-4 shrink-0" />
                    </span>
                  </div>

                  {/* Middle: Two-Line Title with Generous Bottom Spacing */}
                  <h3 className="ks-card-text text-xl sm:text-2xl lg:text-[22px] xl:text-[25px] font-bold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-[1.18] mb-8 sm:mb-10 font-heading group-hover:text-[#0D9488] dark:group-hover:text-teal-300 transition-colors">
                    <span className="block">{pillar.titleLines[0]}</span>
                    <span className="block">{pillar.titleLines[1]}</span>
                  </h3>
                </div>

                {/* Bottom: Concise Description Paragraph */}
                <p className="ks-card-text text-xs sm:text-sm leading-relaxed font-normal text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </article>

              {/* `×` Multiplication Connector Centered Between Cards */}
              {idx < CREDIBILITY_PILLARS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="h-8 w-full lg:h-auto lg:w-10 xl:w-14 flex items-center justify-center shrink-0 text-slate-400/85 dark:text-teal-400/60"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  >
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </svg>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      <style jsx>{`
        .ks-trust-card {
          height: 100%;
          border-radius: 10px 72px 10px 10px;
          background-color: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
        }
        @media (min-width: 1280px) {
          .ks-trust-card {
            border-radius: 10px 100px 10px 10px;
          }
        }
        :global(html.dark) .ks-trust-card,
        :global([data-theme='dark']) .ks-trust-card {
          background-color: rgba(17, 45, 78, 0.72);
          border: 1px solid rgba(148, 163, 184, 0.22);
          box-shadow: 0 14px 36px rgba(3, 10, 24, 0.45);
        }
      `}</style>
    </section>
  )
}
