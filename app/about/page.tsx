'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageCTABanner from '@/components/PageCTABanner'
import WhyKaryaSaarthiGraphic from '@/components/WhyKaryaSaarthiGraphic'
import TeamSection from '@/components/TeamSection'

interface TimelineItem {
  id: number
  year: string
  title: string
  description: string
  sort_order: number
}

interface Member {
  id: number
  name: string
  role: string
  image_url: string | null
  vision: string | null
  mission: string | null
  statement: string | null
  expertise?: string[]
}

interface Achievement {
  id: number
  icon: string
  value: string
  label: string
  sublabel?: string
}

interface Company {
  vision: string
  mission: string
  story: string
  tagline: string
}

interface AboutData {
  company: Company
  timeline: TimelineItem[]
  achievements: Achievement[]
  members: Member[]
}

const FALLBACK_MEMBERS: Member[] = [
  {
    id: 1,
    name: 'Adv. Saloni Kumari',
    role: 'Founder & Director',
    image_url: '/images/team/Saloni.jpg',
    vision: 'To create a global platform where knowledge meets opportunity, making quality technical development and academic guidance accessible to all.',
    mission: 'To empower 10 million students and 1 million businesses by 2030 through structured execution and mentorship.',
    statement: "As a legal professional turned entrepreneur, I've witnessed the massive gap between what university education teaches and what industry execution demands. Karya Saarthi bridges that gap with integrity.",
    expertise: ['Corporate Law', 'Strategic Governance', 'Academic Integrity', 'Venture Leadership'],
  },
  {
    id: 2,
    name: 'Damini Yadav',
    role: 'Co-Founder & Software Engineer',
    image_url: '/images/team/damini-yadav.jpg',
    vision: 'To engineer resilient, high-performance digital ecosystems and empower users through accessible, cutting-edge software architecture.',
    mission: 'To drive visionary technical innovation, architecting scalable full-stack platforms and high-velocity digital solutions that scale seamlessly.',
    statement: 'As Co-Founder and Software Engineer, I architect scalable full-stack infrastructure, high-velocity digital systems, and intuitive user experiences with precision, modern React/Next.js frameworks, and purposeful design.',
    expertise: ['Co-Founder', 'Software Engineering', 'Technical Architecture', 'Next.js & React', 'Full-Stack Solutions'],
  },
  {
    id: 3,
    name: 'Annu Priya',
    role: 'Digital Marketing Head',
    image_url: '/images/team/annu-priya.jpg',
    vision: 'To drive data-driven brand traction, digital authority, and high-ROI acquisition strategies for Karya Saarthi.',
    mission: 'To manage high-performing digital marketing campaigns and amplify reach across global academic and tech platforms.',
    statement: 'Digital presence is about trust and resonance. I develop data-backed promotional strategies that generate trackable client growth and brand authority.',
    expertise: ['Performance Marketing', 'Google Ads', 'Social Media Growth', 'SEO Strategy', 'Campaign Management'],
  },
  {
    id: 4,
    name: 'Divya Bhalla',
    role: 'Marketing Executive & Client Relations',
    image_url: '/images/team/divya-bhalla.jpg',
    vision: 'To lead marketing execution and deliver unmatched client satisfaction through empathetic, transparent communication.',
    mission: 'To maintain stellar client relationships, streamline stakeholder communications, and foster long-term partnerships.',
    statement: 'Clear communication and dedicated relationship management are the keys to successful project execution and lasting client trust.',
    expertise: ['Marketing Execution', 'Team Leadership', 'Client Communication', 'Stakeholder Relations'],
  },
]

const CORE_PILLARS = [
  {
    icon: '🛡️',
    title: 'Zero Plagiarism Guarantee',
    desc: 'Every thesis, paper, and technical document is created from scratch with an official Turnitin similarity report (<5% guaranteed).',
    badge: 'Academic Integrity',
  },
  {
    icon: '👨‍🏫',
    title: 'Personal Walkthrough Sessions',
    desc: 'We don’t just hand over files. Our specialists conduct 1-on-1 walkthrough sessions so you can defend your work and viva confidently.',
    badge: '1-on-1 Mentorship',
  },
  {
    icon: '💻',
    title: 'Production-Grade Stacks',
    desc: 'Websites and software systems engineered using Next.js 16, TypeScript, Supabase PostgreSQL, and clean modern architectures.',
    badge: 'Modern Engineering',
  },
  {
    icon: '⚡',
    title: 'Saarthi Xpress Turnarounds',
    desc: 'Rapid-deployment sprints for urgent deadlines, backed by upfront technical feasibility checks before commitment.',
    badge: 'Rapid Turnaround',
  },
  {
    icon: '🔒',
    title: 'Strict NDA & Client Privacy',
    desc: 'Bank-level confidentiality and intellectual property isolation. Your research, ideas, and data remain 100% your property.',
    badge: 'Legal Protection',
  },
  {
    icon: '🔄',
    title: 'Unlimited Milestone Revisions',
    desc: 'Continuous iterations based on your supervisor’s or stakeholder’s feedback until complete milestone satisfaction is achieved.',
    badge: 'Milestone Assurance',
  },
]

const COMPARISON_POINTS = [
  {
    feature: '1-on-1 Teaching & Viva Preparation',
    karyaSaarthi: 'Included with every project (6-8 sessions)',
    freelancers: 'Rarely available / Extra charge',
    agencies: 'No - file handover only',
  },
  {
    feature: 'Originality & Plagiarism Proof',
    karyaSaarthi: 'Official Turnitin report included (<5%)',
    freelancers: 'No proof or questionable tools',
    agencies: 'Extra charge or generic checks',
  },
  {
    feature: 'Milestone Escrow Security',
    karyaSaarthi: 'Pay as verified milestones are achieved',
    freelancers: 'High advance / No protection',
    agencies: '100% upfront lock-in',
  },
  {
    feature: 'Revision Guarantee',
    karyaSaarthi: 'Unlimited free revisions per scope',
    freelancers: '1-2 revisions then ghosting',
    agencies: 'Heavy change-request fees',
  },
  {
    feature: 'Corporate Accountability',
    karyaSaarthi: 'Karyanex Pvt Ltd (CIN & GSTIN Registered)',
    freelancers: 'Unverified individuals',
    agencies: 'Opaque middlemen',
  },
]

const FAQS = [
  {
    q: 'What makes Karya Saarthi different from normal academic or coding services?',
    a: 'Traditional services simply write code or documents and hand them over, leaving you stranded during presentations, code reviews, or viva defenses. Karya Saarthi pairs you with dedicated specialists who build the project AND conduct comprehensive 1-on-1 walkthrough sessions so you deeply understand every line of code and research chapter.',
  },
  {
    q: 'Who owns the intellectual property and copyright of completed projects?',
    a: 'You own 100% of all intellectual property, source code, research data, and documentation upon project completion and milestone clearance. We operate under strict non-disclosure agreements (NDAs).',
  },
  {
    q: 'How does milestone-based payment work?',
    a: 'We break projects into clear, transparent milestones (e.g. Chapter 1-2 / Architecture Wireframe, Implementation Sprint, Final Testing & Review). You inspect and approve each stage before releasing payment for subsequent phases.',
  },
  {
    q: 'What if my professor or project manager requests revisions?',
    a: 'We provide unlimited revisions within the agreed project scope. If your guide provides feedback or suggests changes, our specialists update the work without additional fees until full satisfaction.',
  },
]

export default function AboutPage() {
  const [data, setData] = useState<AboutData>({
    company: {
      vision:
        'To create a global platform where knowledge meets opportunity, making quality technical development and academic guidance accessible to every student, researcher, and business worldwide.',
      mission:
        'To empower 10 million students and 1 million businesses by 2030 through structured execution, collaborative mentorship, and verified specialist solutions.',
      story:
        'Karya Saarthi was founded with a vision to bridge the gap between academic theory and industry engineering standards through hands-on guidance.',
      tagline:
        "From a small idea to India's most trusted project companion - powered by passion, driven by purpose.",
    },
    timeline: [
      {
        id: 1,
        year: '15 August 2025',
        title: 'Karya Saarthi is Born',
        description:
          'Started with a zero-investment mission by Saloni Kumari to bridge the gap between academic execution and genuine learning. Launched with a vision to never let a student fail due to lack of support.',
        sort_order: 1,
      },
      {
        id: 2,
        year: 'Late 2025 - Early 2026',
        title: 'Crossed 500+ Projects & 2,000+ Clients',
        description:
          'Expanded from just academic help to 1,209+ diverse services including software development, AI, and digital marketing. Built a core team and a network of 500+ verified specialists.',
        sort_order: 2,
      },
      {
        id: 3,
        year: 'May 2026',
        title: 'Karyanex Private Limited Registered',
        description:
          "Officially registered as a Private Limited Company in Bihar. Achieved a milestone of ₹25 Lakh in revenue and ₹5 Lakh net profit, proving the startup's sustainable business model.",
        sort_order: 3,
      },
      {
        id: 4,
        year: 'Late 2026',
        title: 'Global Expansion & Tech Ecosystem',
        description:
          "Launched the high-performance global platform serving 195+ countries, introduced AI-powered CRM automation, and launched the 'Saarthi Scholar' Chrome Extension.",
        sort_order: 4,
      },
    ],
    achievements: [
      { id: 1, icon: '🏆', value: '500+', label: 'Projects Completed', sublabel: 'Across 10+ countries' },
      { id: 2, icon: '⭐', value: '4.9/5', label: 'Client Satisfaction', sublabel: 'Verified reviews' },
      { id: 3, icon: '🎓', value: '50+', label: 'Service Domains', sublabel: 'Tech, Thesis & Growth' },
      { id: 4, icon: '👨‍💼', value: '100+', label: 'Vetted Specialists', sublabel: 'Domain experts' },
      { id: 5, icon: '🔄', value: '80%', label: 'Repeat Clients', sublabel: 'Long-term trust' },
      { id: 6, icon: '⚡', value: '24-48h', label: 'Express Turnaround', sublabel: 'Saarthi Xpress sprints' },
    ],
    members: FALLBACK_MEMBERS,
  })

  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  useEffect(() => {
    fetch('/api/admin/about?public=true')
      .then((r) => r.json())
      .then((d) => {
        if (d.company && d.company.vision) {
          setData((prev) => ({
            ...prev,
            company: d.company,
            timeline: d.timeline && d.timeline.length ? d.timeline : prev.timeline,
            achievements: d.achievements && d.achievements.length ? d.achievements : prev.achievements,
            members: d.members && d.members.length ? d.members : prev.members,
          }))
        }
      })
      .catch(() => {
        /* silent fallback */
      })
  }, [])

  // Minor update for PR sync.
  return (
    <div className="min-h-screen bg-white dark:bg-[#050D1A] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar />

      <main className="pt-56 sm:pt-48 md:pt-52 lg:pt-56 pb-20" style={{ paddingTop: 'calc(var(--navbar-height, 195px) + 24px)' }}>
        {/* ── 1. Hero Header: Rich, Full & Authoritative ───────── */}
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 text-center border-b border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#050D1A] transition-colors duration-200">
          {/* Signature Home Dot-Dot Background Pattern */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-16 dark:opacity-5"
            style={{
              backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
              backgroundSize: '24px 24px',
            }}
          />
          {/* Soft atmospheric radial glows matching Home Hero */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-gradient-to-b from-teal-100/40 via-sky-50/20 to-transparent dark:from-teal-950/20 dark:via-transparent blur-3xl pointer-events-none"
          />
          <div className="relative z-10 max-w-5xl mx-auto">
            {/* Top Corporate Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/60 shadow-2xs mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Official Company Profile • Karyanex Private Limited</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
              Real Work. Real Learning. <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-500 dark:from-emerald-400 dark:via-teal-200 dark:to-amber-400 bg-clip-text text-transparent">
                Real Career &amp; Business Growth.
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10 font-normal">
              Karya Saarthi bridges the gap between academic theory and production-grade engineering. We deliver verified project solutions across full-stack development, postgraduate research, and digital growth - paired with direct 1-on-1 walkthroughs so you master your work.
            </p>

            {/* Legal Credentials Ribbon */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                <span>🏛️</span>
                <span>Entity: <strong className="text-slate-900 dark:text-white">Karyanex Private Limited</strong></span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                <span>📜</span>
                <span>CIN: <strong className="text-slate-900 dark:text-white font-mono">U85500BR2026PTC085054</strong></span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                <span>📑</span>
                <span>GSTIN: <strong className="text-slate-900 dark:text-white font-mono">10AAMCK8870B1ZN</strong></span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                <span>🔒</span>
                <span>ISO &amp; Turnitin Verified Standards</span>
              </span>
            </div>

            {/* 4 Hero KPI Bento Cards (Fills Width Elegantly) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
              {data.achievements.slice(0, 4).map((a, idx) => {
                const isGold = idx === 1
                const isTeal = idx === 0 || idx === 2
                const valColor = isGold
                  ? 'text-amber-600 dark:text-amber-400'
                  : isTeal
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-[#00163d] dark:text-slate-100'
                const hoverBorder = isGold
                  ? 'hover:border-amber-300 dark:hover:border-amber-500/50'
                  : isTeal
                  ? 'hover:border-teal-300 dark:hover:border-teal-500/50'
                  : 'hover:border-slate-400 dark:hover:border-slate-600'

                return (
                  <div
                    key={a.id}
                    className={`bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:shadow-md ${hoverBorder} transition-all`}
                  >
                    <div className="text-2xl mb-2">{a.icon}</div>
                    <div className={`text-2xl sm:text-3xl font-extrabold ${valColor} tracking-tight`}>
                      {a.value}
                    </div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">{a.label}</div>
                    {a.sublabel && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{a.sublabel}</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── 2. The Genesis & Culture (Rich Two-Column Layout) ── */}
        <section className="px-4 sm:px-6 lg:px-8 py-20 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Story Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300">
                <span>🚀</span>
                <span>The Karya Saarthi Story</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Why We Built Karya Saarthi: <br />
                The Problem With Traditional Services
              </h2>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                For years, students and startups faced the same painful dilemma: freelancers often deliver plagiarized or broken code without explanation, while traditional agencies charge enterprise prices and disappear the moment you need to defend your project in viva or explain your architecture to stakeholders.
              </p>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                We built <strong>Karya Saarthi (Your Project Companion)</strong> on a fundamental principle: <em>Execution without comprehension is useless</em>. We pair qualified domain experts - from legal scholars and PhD researchers to full-stack engineers - directly with you. You receive guaranteed deliverables alongside hands-on walkthrough sessions so you master the methodology.
              </p>

              {/* 4 Feature Checklist Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <span className="text-emerald-600 dark:text-emerald-400 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">100% Original Content</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Turnitin plagiarism report included</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <span className="text-[#0E9E83] dark:text-teal-400 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">1-on-1 Walkthroughs</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Viva &amp; technical defense prep</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Milestone Escrow</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Pay as stages are approved</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <span className="text-amber-600 dark:text-amber-400 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Free Revisions</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Continuous supervisor adjustments</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphic / Interactive Comparison Visual Column */}
            <div className="lg:col-span-6">
              <WhyKaryaSaarthiGraphic />
            </div>
          </div>
        </section>

        {/* ── 3. Core Values & Principles (6-Card Rich Bento) ───── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-50/70 dark:bg-[#0b1120] border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
          <div className="w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/5 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-[#0B2545]/15 dark:border-teal-800/80 font-semibold">
                Our Foundation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-3">
                The 6 Principles We Stand By
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Every milestone, research paper, and software repository is governed by these non-negotiable rules.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_PILLARS.map((pillar, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 p-7 shadow-xs hover:shadow-lg hover:border-[#0E9E83] dark:hover:border-teal-400 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl">{pillar.icon}</span>
                      <span className="text-[10px] font-bold text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/10 dark:bg-teal-950/60 border border-[#0B2545]/20 dark:border-teal-800 px-2.5 py-0.5 rounded-full">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span>✓</span>
                    <span>Verified Commitment</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Vision & Mission (Substantial Showcase Cards) ─── */}
        <section className="px-4 sm:px-6 lg:px-8 py-20 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/5 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-[#0B2545]/15 dark:border-teal-800/80 font-semibold">
              Long-Term Horizon
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-3">
              Our Vision &amp; Strategic Mission
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Where we are heading and how we plan to impact higher education and digital enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-white dark:bg-slate-900/80 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs hover:shadow-lg transition-all relative overflow-hidden">
              <span className="absolute top-4 right-6 text-7xl font-serif text-slate-200 dark:text-slate-800/40 pointer-events-none select-none">
                “
              </span>
              <div className="w-12 h-12 rounded-2xl bg-[#0B2545] dark:bg-slate-800 text-white dark:text-teal-300 flex items-center justify-center text-2xl mb-6 shadow-xs border border-slate-700/40">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Vision
              </h3>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed italic mb-8">
                &ldquo;{data.company.vision}&rdquo;
              </p>
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0B2545]/10 dark:bg-slate-800 text-[#0B2545] dark:text-teal-300 flex items-center justify-center font-bold text-sm">
                  SK
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Adv. Saloni Kumari</h4>
                  <p className="text-xs text-[#0E9E83] dark:text-teal-400 font-bold">Founder &amp; Director, Karya Saarthi</p>
                </div>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-white dark:bg-slate-900/80 rounded-3xl border border-emerald-200 dark:border-emerald-800/80 p-8 sm:p-10 shadow-xs hover:shadow-lg transition-all relative overflow-hidden">
              <span className="absolute top-4 right-6 text-7xl font-serif text-emerald-100 dark:text-emerald-950/40 pointer-events-none select-none">
                “
              </span>
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center text-2xl mb-6 shadow-xs">
                🚀
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed italic mb-8">
                &ldquo;{data.company.mission}&rdquo;
              </p>
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Karya Saarthi Team</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. Comparison: Why Karya Saarthi Wins ────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-50/70 dark:bg-[#0b1120] border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
          <div className="w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/5 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-[#0B2545]/15 dark:border-teal-800/80 font-semibold">
                Transparent Accountability
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-3">
                How We Compare
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                See why over 500+ students, researchers, and startups trust Karya Saarthi over random freelancers.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 font-bold">
                    <th className="p-4 sm:p-5">Feature &amp; Commitment</th>
                    <th className="p-4 sm:p-5 bg-[#0B2545]/5 dark:bg-teal-950/40 text-[#0B2545] dark:text-teal-300 border-x border-slate-200 dark:border-slate-800 font-bold">
                      ✨ Karya Saarthi (Platform)
                    </th>
                    <th className="p-4 sm:p-5">Random Freelancers</th>
                    <th className="p-4 sm:p-5">Traditional Agencies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                  {COMPARISON_POINTS.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 sm:p-5 font-bold text-slate-900 dark:text-white">{row.feature}</td>
                      <td className="p-4 sm:p-5 bg-[#0B2545]/5 dark:bg-teal-950/40 text-[#0B2545] dark:text-teal-300 font-semibold border-x border-slate-200 dark:border-slate-800">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                          <span>{row.karyaSaarthi}</span>
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-500 dark:text-slate-400">{row.freelancers}</td>
                      <td className="p-4 sm:p-5 text-slate-500 dark:text-slate-400">{row.agencies}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── 6. Leadership & Team Profiles (3D Flip Cards - Unified with Home Page) ── */}
        <TeamSection />

        {/* ── 7. Milestones & Timeline ─────────────────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-slate-200/80 dark:border-slate-800">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0E9E83] dark:text-teal-300 bg-[#0E9E83]/10 dark:bg-teal-950/60 px-3.5 py-1.5 rounded-full border border-[#0E9E83]/20 dark:border-teal-800/80 font-bold shadow-2xs">
              Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-3">
              Our Growth Roadmap
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              How Karya Saarthi expanded from an initial prototype to a trusted global partner.
            </p>
          </div>

          <div className="relative border-l-[3px] border-[#0E9E83] dark:border-teal-400 ml-4 sm:ml-52 space-y-8 pl-6 sm:pl-10">
            {data.timeline.map((item) => (
              <div key={item.id} className="relative group">
                {/* Pulsing indicator */}
                <span className="absolute -left-[31px] sm:-left-[49px] top-2 w-4 h-4 rounded-full bg-[#0E9E83] dark:bg-teal-400 border-4 border-white dark:border-slate-900 shadow-sm group-hover:scale-125 transition-transform" />

                {/* Desktop Year on Left */}
                <span className="hidden sm:inline-flex absolute -left-[204px] w-40 top-1 items-center justify-center text-xs font-bold text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/10 dark:bg-teal-950/60 px-2.5 py-1 rounded-lg border border-[#0B2545]/20 dark:border-teal-800/80 text-center shadow-2xs">
                  {item.year}
                </span>

                <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-xs group-hover:shadow-md group-hover:border-[#0E9E83] dark:group-hover:border-teal-400 transition-all">
                  <span className="sm:hidden inline-block text-xs font-bold text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/10 dark:bg-teal-950/60 px-2.5 py-0.5 rounded-md mb-2 border border-[#0B2545]/20 dark:border-teal-800/80">
                    {item.year}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 8. Frequently Asked Questions ───────────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-50/70 dark:bg-[#0b1120] border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E9E83] dark:text-teal-300 bg-[#0E9E83]/10 dark:bg-teal-950/60 px-3.5 py-1.5 rounded-full border border-[#0E9E83]/20 dark:border-teal-800/80 font-bold shadow-2xs">
                Common Questions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-3">
                About Us FAQs
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = activeFaq === idx
                return (
                  <div
                    key={idx}
                    className={`bg-white dark:bg-slate-900/90 rounded-2xl border p-5 shadow-xs transition-all ${
                      isOpen
                        ? 'border-[#0E9E83] dark:border-teal-400 shadow-sm ring-1 ring-[#0E9E83]/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left font-bold text-slate-900 dark:text-white text-sm sm:text-base gap-4 cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span className="w-7 h-7 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#0E9E83] dark:text-teal-300 flex items-center justify-center text-lg font-bold transition-transform duration-200 shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal border-t border-slate-100 dark:border-slate-800 pt-3">
                        {faq.a}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── 9. Official Registered Credentials ──────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-14 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto text-center">
          <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#ECFDF5]/60 dark:from-[#0A1120] dark:via-slate-900 dark:to-[#050D1A] border border-[#286A9B]/20 dark:border-slate-800 shadow-md shadow-[#172B45]/5 max-w-4xl mx-auto space-y-4">
            {/* Subtle Brand Top Accent Strip */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#172B45] via-[#286A9B] to-[#0E9E83]"
            />

            {/* Soft corner brand glow */}
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#0E9E83]/10 dark:bg-[#0E9E83]/5 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#286A9B]/10 dark:bg-[#286A9B]/5 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0E9E83] dark:text-teal-300 uppercase tracking-wider bg-teal-50 dark:bg-teal-950/70 border border-[#0E9E83]/30 dark:border-teal-800 px-3.5 py-1.5 rounded-full shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#0E9E83] dark:bg-teal-400" />
                <span>🏛️ Verified Corporate Entity</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#172B45] dark:text-white">
                Karyanex Private Limited{' '}
                <span className="text-[#F2A900] mx-1">•</span>{' '}
                <span className="text-[#0E9E83] dark:text-teal-400">Official Registry Details</span>
              </h3>

              {/* Highlighted CIN & GSTIN Credential Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800/90 border border-[#286A9B]/25 dark:border-slate-700 text-xs shadow-2xs">
                  <span className="font-bold text-[#286A9B] dark:text-sky-400 uppercase tracking-wider">CIN:</span>
                  <span className="font-mono font-bold text-[#172B45] dark:text-slate-100">U85500BR2026PTC085054</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800/90 border border-[#0E9E83]/30 dark:border-slate-700 text-xs shadow-2xs">
                  <span className="font-bold text-[#0E9E83] dark:text-teal-400 uppercase tracking-wider">GSTIN:</span>
                  <span className="font-mono font-bold text-[#172B45] dark:text-slate-100">10AAMCK8870B1ZN</span>
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
                Karya Saarthi operates as a registered corporate entity under{' '}
                <strong className="font-bold text-[#172B45] dark:text-white">Karyanex Private Limited</strong>. Registered office:{' '}
                <span className="text-[#1E293B] dark:text-slate-200 font-medium">
                  Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, North Delhi 110084, IN
                </span>
                . All projects are governed under Indian contract law,{' '}
                <span className="text-[#0E9E83] dark:text-teal-300 font-semibold">verified NDAs</span>, and{' '}
                <span className="text-[#286A9B] dark:text-sky-300 font-semibold">international client escrow agreements</span>.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ── 10. Call to Action Banner ────────────────────────── */}
      <PageCTABanner
        headline="Ready to Work with Verified Specialists?"
        subtext="Whether you're preparing a doctoral thesis, prototyping an MVP, or scaling enterprise workflows - Karya Saarthi is your dedicated project partner."
        primaryLabel="Get Free Project Estimate →"
        primaryHref="/contact"
        secondaryLabel="💬 Chat on WhatsApp"
        secondaryHref="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
        variant="navy"
      />

      <Footer />
    </div>
  )
}
