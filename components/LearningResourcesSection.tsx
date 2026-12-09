'use client'

import { Fragment, useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BookOpen, Code2, Headphones, Radio } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface ResourceItem {
  id: string
  title: string
  category: string
  summary: string
  href: string
  date: string
  badge: string
  icon: 'guide' | 'code' | 'audio' | 'live'
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'Research Methodology: Quantitative & Qualitative Studies',
    category: 'Academic Guide',
    summary:
      'A step-by-step breakdown on formulating research hypotheses, data sampling protocols, and defending literature citations.',
    href: '/blogs',
    date: 'Updated Monthly',
    badge: 'Guide',
    icon: 'guide',
  },
  {
    id: 'res-2',
    title: 'Modern Full-Stack Architecture with Next.js 16 & PostgreSQL',
    category: 'Engineering',
    summary:
      'Best practices for server components, schema design, authentication state management, and edge performance optimization.',
    href: '/blogs',
    date: 'Engineering Series',
    badge: 'Code',
    icon: 'code',
  },
  {
    id: 'res-3',
    title: 'Karya Saarthi Audio Podcast: Tech Careers & Founder Insights',
    category: 'Podcast',
    summary:
      'Conversations with practitioners discussing technical interview preparation, freelance systems, and emerging AI tooling.',
    href: '/podcasts',
    date: 'Bi-Weekly',
    badge: 'Audio',
    icon: 'audio',
  },
  {
    id: 'res-4',
    title: 'Workshops & Community Technical Sessions',
    category: 'Events',
    summary:
      'Interactive technical webinars covering academic writing tools, full-stack deployment, and digital marketing foundations.',
    href: '/events',
    date: 'Upcoming Sessions',
    badge: 'Live',
    icon: 'live',
  },
]

const HEADING_LINES = ['Learning &', 'Resources.']

function ResourceIcon({ type }: { type: ResourceItem['icon'] }) {
  if (type === 'guide') return <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
  if (type === 'code') return <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
  if (type === 'audio') return <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
  return <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
}

export default function LearningResourcesSection() {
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
        const cardTextEls = cardsRowRef.current.querySelectorAll('.ks-res-text')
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
      id="resources"
      aria-label="Learning and Resources"
      className="py-12 sm:py-16 md:py-20 bg-slate-50/70 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-x-clip transition-colors duration-200"
    >
      {/* Ambient Emerald, Teal & Soft Sky Glow Wash */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-24 right-[6%] w-[34rem] h-[26rem] rounded-full bg-emerald-300/25 dark:bg-emerald-500/15 blur-[110px]" />
        <div className="absolute bottom-[-10%] left-[38%] w-[30rem] h-[24rem] rounded-full bg-teal-300/25 dark:bg-teal-500/12 blur-[115px]" />
        <div className="absolute top-[28%] right-[24%] w-[26rem] h-[22rem] rounded-full bg-sky-200/30 dark:bg-sky-600/12 blur-[110px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* 1. Top Editorial 2-Column Heading Row (Large Bold Heading + Right Copy, No Browse Button) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-10 mb-8 sm:mb-11">
          <h2 className="w-full md:max-w-[58%] text-4xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-black tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-[1.03] font-heading">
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

          <div className="w-full md:max-w-[460px] lg:max-w-[500px] overflow-hidden shrink-0">
            <p
              ref={introRef}
              className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal will-change-transform"
            >
              Practical guides, engineering write-ups, and audio podcasts curated by our practitioners to support your ongoing growth.
            </p>
          </div>
        </div>

        {/* 2. 4 Asymmetric Frosted Glass Resource Cards Row with `×` Connectors */}
        <div
          ref={cardsRowRef}
          className="flex flex-col lg:flex-row items-stretch justify-between gap-3 lg:gap-0"
        >
          {RESOURCES.map((item, idx) => (
            <Fragment key={item.id}>
              <Link
                href={item.href}
                className="ks-resource-card group relative flex-1 min-w-0 flex flex-col justify-between p-6 sm:p-7 lg:p-6 xl:p-7 pb-10 sm:pb-11 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] text-left"
              >
                <div>
                  {/* Card Top: Badge & Icon (No 01/02/03/04 numbers) */}
                  <div className="ks-res-text flex items-center justify-between gap-2 mb-5 pr-6 xl:pr-8">
                    <span className="font-mono text-xs font-bold tracking-wider uppercase text-emerald-700 dark:text-teal-300">
                      {item.badge} · {item.date}
                    </span>
                    <span className="text-slate-500/80 dark:text-teal-300/75 group-hover:text-emerald-700 dark:group-hover:text-teal-300 transition-colors">
                      <ResourceIcon type={item.icon} />
                    </span>
                  </div>

                  {/* Middle: Category & Bold Title matching TrustCredibilityBar proportions */}
                  <div className="ks-res-text mb-5 sm:mb-6">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-teal-400 uppercase tracking-wider block mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="text-lg sm:text-xl lg:text-[20px] xl:text-[22px] font-bold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-[1.2] font-heading group-hover:text-[#0D9488] dark:group-hover:text-teal-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Bottom: Summary */}
                <p className="ks-res-text text-xs sm:text-sm leading-relaxed font-normal text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>

                {/* Hover-only Explore Resource CTA */}
                <span className="pointer-events-none absolute bottom-3.5 right-5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200">
                  <span>Explore Resource</span>
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </span>
              </Link>

              {/* `×` Multiplication Connector Centered Between Cards */}
              {idx < RESOURCES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="h-6 w-full lg:h-auto lg:w-8 xl:w-12 flex items-center justify-center shrink-0 text-slate-400/85 dark:text-teal-400/60"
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
        .ks-resource-card {
          height: 100%;
          border-radius: 10px 72px 10px 10px;
          background-color: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
        }
        @media (min-width: 1280px) {
          .ks-resource-card {
            border-radius: 10px 100px 10px 10px;
          }
        }
        :global(html.dark) .ks-resource-card,
        :global([data-theme='dark']) .ks-resource-card {
          background-color: rgba(17, 45, 78, 0.72);
          border: 1px solid rgba(148, 163, 184, 0.22);
          box-shadow: 0 14px 36px rgba(3, 10, 24, 0.45);
        }
      `}</style>
    </section>
  )
}
