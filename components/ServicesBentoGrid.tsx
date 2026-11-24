'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

interface ServiceCard {
  id: string
  title: string
  category: string
  description: string
  features: string[]
  href: string
  tag?: string
  icon: string
  visualMockup: React.ReactNode
}

export default function ServicesBentoGrid() {
  const { t } = useLanguage()

  const servicesData: ServiceCard[] = [
    {
      id: 'academic',
      title: t('service.academic.title', 'Academic and Research Support'),
      category: t('service.academic.category', 'Research & Methodology'),
      description: t('service.academic.desc', 'Methodologically rigorous guidance for students, researchers, and academicians across quantitative and qualitative domains.'),
      features: [
        'Research assistance & literature reviews',
        'Technical documentation & formatting',
        'Thesis & dissertation guidance',
        'Simulation, modeling & data analysis',
      ],
      href: '/services#academic',
      icon: '📚',
      visualMockup: (
        <div className="w-full h-32 mb-4 p-3 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-left flex flex-col justify-between shadow-2xs">
          <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-200 dark:border-slate-800 text-[11px]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="shrink-0 text-xs">📄</span>
              <span className="font-mono text-slate-800 dark:text-slate-100 font-bold truncate">thesis_methodology.pdf</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100/90 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-800/80 shrink-0 text-[10px]">
              Turnitin &lt; 5% Verified
            </span>
          </div>
          <div className="space-y-2 py-1">
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-teal-500 dark:bg-teal-400 shrink-0" />
              <div className="h-2 w-3/4 bg-slate-300 dark:bg-slate-700 rounded-full" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shrink-0" />
              <div className="h-2 w-full bg-slate-300/80 dark:bg-slate-700/80 rounded-full" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" />
              <div className="h-2 w-4/5 bg-slate-300/80 dark:bg-slate-700/80 rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 pt-1.5 border-t border-slate-200 dark:border-slate-800">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400" />
              Quantitative Synthesis
            </span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/50">
              100% Original
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 'software',
      title: t('service.software.title', 'Software and Web Development'),
      category: t('service.software.category', 'Engineering & Architecture'),
      description: t('service.software.desc', 'Production-ready digital products built with modern frameworks, high security, and scalable cloud architectures.'),
      features: [
        'Modern responsive website development',
        'Full-stack web applications & portals',
        'REST & GraphQL API integrations',
        'Cloud setup, database design & CI/CD',
      ],
      href: '/services#technical',
      icon: '💻',
      visualMockup: (
        <div className="w-full h-32 mb-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#090d16] text-left font-mono flex flex-col justify-between shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="flex items-center justify-between px-3 py-1.5 bg-slate-100/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800/80 text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80 dark:bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500" />
              <span className="text-slate-700 dark:text-slate-300 font-semibold ml-1.5 text-[10px]">app.tsx</span>
            </div>
            <span className="text-[9.5px] px-1.5 py-0.2 rounded bg-teal-100/80 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 font-bold border border-teal-200/60 dark:border-teal-800/60">
              Next.js 16
            </span>
          </div>
          <div className="px-3 py-2 text-xs font-mono leading-relaxed flex-1 flex flex-col justify-center">
            <p className="text-slate-800 dark:text-slate-100 truncate">
              <span className="text-indigo-600 dark:text-sky-400 font-semibold">export default</span>{' '}
              <span className="text-purple-600 dark:text-sky-300">function</span>{' '}
              <span className="text-blue-700 dark:text-amber-300 font-semibold">WebApp</span>() &#123;
            </p>
            <p className="text-slate-600 dark:text-slate-400 pl-3 truncate">
              return &lt;<span className="text-emerald-600 dark:text-emerald-400 font-semibold">CloudArchitecture</span>{' '}
              <span className="text-teal-600 dark:text-teal-300">scale</span>=<span className="text-amber-600 dark:text-amber-200">&quot;auto&quot;</span> /&gt;;
            </p>
            <p className="text-slate-800 dark:text-slate-100">&#125;</p>
          </div>
        </div>
      ),
    },
    {
      id: 'digital',
      title: t('service.digital.title', 'Digital Growth and Marketing'),
      category: t('service.digital.category', 'Search & Acquisition'),
      description: t('service.digital.desc', 'Data-driven visibility strategies designed to build organic international traffic and verifiable customer acquisition.'),
      features: [
        'Technical & International SEO architecture',
        'Conversion-focused content marketing',
        'Analytics setup & user flow reporting',
        'Targeted campaign management',
      ],
      href: '/services#marketing',
      icon: '📈',
      visualMockup: (
        <div className="w-full h-32 mb-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-slate-800 text-[10.5px]">
            <span className="font-bold text-slate-700 dark:text-slate-200">SEO &amp; Traffic Velocity</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">+184% YoY</span>
          </div>
          <div className="flex items-end gap-1.5 h-10 pt-1">
            <div className="w-1/6 h-2/5 bg-teal-200 dark:bg-teal-900 rounded-t" />
            <div className="w-1/6 h-3/5 bg-teal-300 dark:bg-teal-800 rounded-t" />
            <div className="w-1/6 h-1/2 bg-teal-300 dark:bg-teal-800 rounded-t" />
            <div className="w-1/6 h-4/5 bg-teal-400 dark:bg-teal-700 rounded-t" />
            <div className="w-1/6 h-3/4 bg-teal-500 dark:bg-teal-600 rounded-t" />
            <div className="w-1/6 h-full bg-[#0D9488] rounded-t" />
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800/60">
            <span>International Indexing</span>
            <span className="text-teal-600 dark:text-teal-400 font-medium">Tier-1 Markets</span>
          </div>
        </div>
      ),
    },
    {
      id: 'solution',
      title: t('service.solution.title', 'Saarthi Solution Services'),
      category: t('service.solution.category', 'Core Digital & Academic'),
      description: t('service.solution.desc', 'End-to-end execution across Software & AI Development, Academic Research, Dissertation, Technical Simulations, and Corporate Solutions.'),
      features: [
        'Full-stack web, mobile app & AI engineering',
        'Thesis, dissertation & research methodology',
        'Data science, machine learning & analytics',
        'Transparent milestone escrow & strict NDA',
      ],
      href: '/services?tab=solution',
      tag: 'Core Solutions',
      icon: '⚡',
      visualMockup: (
        <div className="w-full mb-4 p-3 rounded-xl bg-teal-50/80 dark:bg-teal-950/50 border border-teal-200/70 dark:border-teal-800 text-left">
          <div className="flex items-center justify-between text-[11px] font-bold text-teal-900 dark:text-teal-200 mb-1">
            <span>Enterprise Suite</span>
            <span className="px-1.5 py-0.5 rounded bg-teal-200/80 dark:bg-teal-900 text-teal-950 dark:text-teal-100 text-[10px]">Enterprise Scopes</span>
          </div>
          <p className="text-[10.5px] text-teal-700 dark:text-teal-300">
            Escrow-protected delivery from scoping to verified deployment.
          </p>
        </div>
      ),
    },
    {
      id: 'craft',
      title: 'Saarthi Craft (Models & Files)',
      category: t('service.craft.category', 'Physical Exhibits & TLM Aids'),
      description: t('service.craft.desc', 'Curated physical models, handcrafted teaching aids, working science kits, and academic exhibition files crafted by verified specialists.'),
      features: [
        'B.Ed TLM aids, chart sets & lesson plans',
        'Medical & nursing 3D anatomical models',
        'Robotics, IoT & Arduino working kits',
        'Science exhibition models & legal files',
      ],
      href: '/services?tab=craft',
      tag: '500+ Items',
      icon: '🎨',
      visualMockup: (
        <div className="w-full mb-4 p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800 text-left">
          <div className="flex items-center justify-between text-[11px] font-bold text-emerald-900 dark:text-emerald-200 mb-1">
            <span>Handcrafted Physical Models</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-200/80 dark:bg-emerald-900 text-emerald-950 dark:text-emerald-100 text-[10px]">500+ Kits</span>
          </div>
          <p className="text-[10.5px] text-emerald-700 dark:text-emerald-300">
            Nationwide courier shipping &amp; custom exhibit fabrication.
          </p>
        </div>
      ),
    },
    {
      id: 'xpress',
      title: t('service.xpress.title', 'Saarthi Xpress (Fast Track)'),
      category: t('service.xpress.category', 'Accelerated Turnaround'),
      description: t('service.xpress.desc', 'Fast-track execution for time-critical needs, with feasibility verification before any work commences.'),
      features: [
        'Eligible quick-turnaround technical tasks',
        'Urgent code debugging & bug fixes',
        'Rapid deck & presentation formatting',
        'Same-day critical issue resolution',
      ],
      href: '/saarthi-xpress',
      tag: 'Quick Delivery',
      icon: '⚡',
      visualMockup: (
        <div className="w-full mb-4 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/50 border border-amber-200/70 dark:border-amber-800 text-left">
          <div className="flex items-center justify-between text-[11px] font-bold text-amber-900 dark:text-amber-200 mb-1">
            <span>Fast-Track Sprint Division</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-200/80 dark:bg-amber-900 text-amber-950 dark:text-amber-100 text-[10px]">1–24h Window</span>
          </div>
          <p className="text-[10.5px] text-amber-700 dark:text-amber-300">
            Dedicated sprint specialists for emergency deadlines.
          </p>
        </div>
      ),
    },
  ]

  return (
    <section
      id="services"
      aria-label="Services Built for Real Outcomes"
      className="scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-white dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-xs font-semibold mb-4 border border-teal-200/60 dark:border-teal-800">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
            STRUCTURED SOLUTIONS
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-[#E2E8F0] leading-tight font-heading mb-4"
          >
            Services Built for Real Outcomes
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            End-to-end guidance and technical delivery backed by vetted domain experts.
          </p>

          {/* Quick Filter Navigation Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/services?tab=solution"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 transition-colors"
            >
              <span>⚡</span>
              <span>Saarthi Solution →</span>
            </Link>
            <Link
              href="/services?tab=craft"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <span>🎨</span>
              <span>Saarthi Craft (Models &amp; Files) →</span>
            </Link>
            <Link
              href="/saarthi-xpress"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors"
            >
              <span>⚡</span>
              <span>Saarthi Xpress (Fast Track) →</span>
            </Link>
          </div>
        </div>

        {/* 6-Card Bento Grid with Visual Mockups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {servicesData.map((card) => (
            <div
              key={card.id}
              className="relative rounded-2xl bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group"
            >
              <div>
                {/* Visual Header / Mockup Preview (Requirement 4) */}
                {card.visualMockup}

                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl p-2 rounded-xl bg-slate-50 dark:bg-[#183B6B] border border-slate-200/80 dark:border-slate-500/40 inline-block shadow-2xs">
                    {card.icon}
                  </span>
                  {card.tag && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-teal-50 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                      {card.tag}
                    </span>
                  )}
                </div>

                <span className="text-xs font-semibold text-slate-400 dark:text-slate-400 uppercase tracking-wider block mb-1">
                  {card.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#E2E8F0] mb-2 group-hover:text-[#0D9488] transition-colors duration-200 font-heading">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 font-normal">
                  {card.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {card.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 font-normal">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400 shrink-0 mt-1.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:text-[#0F766E] transition-colors"
                >
                  <span>Explore Services</span>
                  <span>→</span>
                </Link>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  Transparent Scope
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
