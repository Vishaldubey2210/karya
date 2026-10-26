'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageCTABanner from '@/components/PageCTABanner'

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
    name: 'Pawandeep Kaur',
    role: 'Co-Founder & Head of Project Management',
    image_url: '/images/team/Pawandeep.jpg',
    vision: 'To build the most efficient, transparent, and student-friendly milestone execution engine globally.',
    mission: 'To ensure 100% on-time milestone delivery with strict quality audits and 98%+ client satisfaction.',
    statement: "Project management is not just about tracking deadlines — it's about people. Every thesis, software build, or business plan has an ambitious student or founder behind it.",
    expertise: ['Agile Sprints', 'Client Workflows', 'Milestone Assurance', 'Multi-Stack Delivery'],
  },
  {
    id: 3,
    name: 'Bhawna',
    role: 'Human Resources Executive',
    image_url: '/images/team/Bhawna.jpeg',
    vision: 'To curate India’s most rigorous network of verified subject matter experts across technical and academic domains.',
    mission: 'To recruit, audit, and support 1,000+ verified specialists with continuous skill enhancements by 2027.',
    statement: 'Specialists are our core foundation. Every vendor we audit, every PhD mentor we onboard — they all uphold the strict quality standards of the Karya Saarthi platform.',
    expertise: ['Talent Sourcing', 'Expert Vetting', 'Quality Audits', 'Vendor Relations'],
  },
  {
    id: 4,
    name: 'Rakhi Bhatt',
    role: 'Operations & Fulfillment Manager',
    image_url: '/images/team/Rakhi.jpeg',
    vision: 'To maintain an airtight operational pipeline where client inquiries receive expert technical responses within minutes.',
    mission: 'To maintain 99.4% operational efficiency and seamless escalation handling 6 days a week.',
    statement: 'Operations is the backbone of trust. I monitor project velocity, resolve bottlenecks, and ensure every deliverable meets client specifications before release.',
    expertise: ['SLA Enforcement', 'Escrow Workflows', 'Client Communication', 'Process Scaling'],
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
    agencies: 'No — file handover only',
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
        "From a small idea to India's most trusted project companion — powered by passion, driven by purpose.",
    },
    timeline: [
      {
        id: 1,
        year: '2024',
        title: 'Karya Saarthi Founded',
        description:
          'Started with a clear mission: provide accessible, verified technical execution and academic guidance with 1-on-1 walkthroughs.',
        sort_order: 1,
      },
      {
        id: 2,
        year: '2024',
        title: 'First 100 Projects & Multi-Domain Expansion',
        description:
          'Crossed 100+ vetted project deliveries across software engineering, master thesis mentoring, and corporate legal documentation.',
        sort_order: 2,
      },
      {
        id: 3,
        year: '2025',
        title: '500+ Milestones & Quality Audit System',
        description:
          'Expanded to 50+ service categories with automated plagiarism checks, milestone escrow workflows, and 100+ onboarded experts.',
        sort_order: 3,
      },
      {
        id: 4,
        year: '2025',
        title: 'International Reach & Multi-Currency Platform',
        description:
          'Launched global platform serving clients across the US, UK, Australia, Canada, and India with localized scoping and 24/7 support.',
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

  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ backgroundColor: '#ffffff', color: '#0f172a' }}>
      <Navbar />

      <main className="pt-24 pb-20">
        {/* ── 1. Hero Header: Rich, Full & Authoritative ───────── */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-14 pb-16 text-center border-b border-slate-200/80 bg-linear-to-b from-slate-50 via-indigo-50/20 to-white">
          <div className="max-w-5xl mx-auto">
            {/* Top Corporate Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-indigo-700 shadow-2xs mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Official Company Profile • Karyanex Private Limited</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6"
              style={{ color: '#0f172a' }}
            >
              Real Work. Real Learning. <br className="hidden sm:inline" />
              <span className="bg-linear-to-r from-indigo-600 via-indigo-700 to-violet-700 bg-clip-text text-transparent">
                Real Career &amp; Business Growth.
              </span>
            </h1>

            <p
              className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mb-10 font-normal"
              style={{ color: '#475569' }}
            >
              Karya Saarthi bridges the gap between academic theory and production-grade engineering. We deliver verified project solutions across full-stack development, postgraduate research, and digital growth — paired with direct 1-on-1 walkthroughs so you master your work.
            </p>

            {/* Legal Credentials Ribbon */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <span>🏛️</span>
                <span>Entity: <strong className="text-slate-900">Karyanex Private Limited</strong></span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <span>📜</span>
                <span>CIN: <strong className="text-slate-900">U85500BR2026PTC085054</strong></span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <span>📑</span>
                <span>GSTIN: <strong className="text-slate-900">10AAMCK8870B1ZN</strong></span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <span>🔒</span>
                <span>ISO &amp; Turnitin Verified Standards</span>
              </span>
            </div>

            {/* 4 Hero KPI Bento Cards (Fills Width Elegantly) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
              {data.achievements.slice(0, 4).map((a) => (
                <div
                  key={a.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all"
                >
                  <div className="text-2xl mb-2">{a.icon}</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight" style={{ color: '#0f172a' }}>
                    {a.value}
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">{a.label}</div>
                  {a.sublabel && (
                    <div className="text-[11px] text-slate-500 mt-0.5">{a.sublabel}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. The Genesis & Culture (Rich Two-Column Layout) ── */}
        <section className="px-4 sm:px-6 lg:px-8 py-20 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Story Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 border border-indigo-100 text-indigo-700">
                <span>🚀</span>
                <span>The Karya Saarthi Story</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight"
                style={{ color: '#0f172a' }}
              >
                Why We Built Karya Saarthi: <br />
                The Problem With Traditional Services
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal" style={{ color: '#475569' }}>
                For years, students and startups faced the same painful dilemma: freelancers often deliver plagiarized or broken code without explanation, while traditional agencies charge enterprise prices and disappear the moment you need to defend your project in viva or explain your architecture to stakeholders.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal" style={{ color: '#475569' }}>
                We built <strong>Karya Saarthi (Your Project Companion)</strong> on a fundamental principle: <em>Execution without comprehension is useless</em>. We pair qualified domain experts — from legal scholars and PhD researchers to full-stack engineers — directly with you. You receive guaranteed deliverables alongside hands-on walkthrough sessions so you master the methodology.
              </p>

              {/* 4 Feature Checklist Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <span className="text-emerald-600 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">100% Original Content</h4>
                    <p className="text-[11px] text-slate-500">Turnitin plagiarism report included</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <span className="text-indigo-600 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">1-on-1 Walkthroughs</h4>
                    <p className="text-[11px] text-slate-500">Viva &amp; technical defense prep</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <span className="text-blue-600 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Milestone Escrow</h4>
                    <p className="text-[11px] text-slate-500">Pay as stages are approved</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <span className="text-amber-600 text-base font-bold">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Free Revisions</h4>
                    <p className="text-[11px] text-slate-500">Continuous supervisor adjustments</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Video / Visual Column */}
            <div className="lg:col-span-6">
              <div className="bg-slate-50 rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm">
                <div className="rounded-2xl overflow-hidden border border-slate-300/80 bg-slate-950 shadow-md relative">
                  <video
                    src="/images/karyasaarthi.mp4"
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    className="w-full aspect-video object-cover"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between px-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">🎥 Inside Karya Saarthi Workspaces</span>
                  <span className="text-emerald-600 font-medium">● Production Verification Lab</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Core Values & Principles (6-Card Rich Bento) ───── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-50/70 border-y border-slate-200/80">
          <div className="w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Our Foundation
              </span>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3"
                style={{ color: '#0f172a' }}
              >
                The 6 Principles We Stand By
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600" style={{ color: '#475569' }}>
                Every milestone, research paper, and software repository is governed by these non-negotiable rules.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_PILLARS.map((pillar, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl">{pillar.icon}</span>
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2.5" style={{ color: '#0f172a' }}>
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal" style={{ color: '#475569' }}>
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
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
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Long-Term Horizon
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3"
              style={{ color: '#0f172a' }}
            >
              Our Vision &amp; Strategic Mission
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600" style={{ color: '#475569' }}>
              Where we are heading and how we plan to impact higher education and digital enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-linear-to-br from-white via-indigo-50/30 to-white rounded-3xl border border-indigo-200 p-8 sm:p-10 shadow-xs hover:shadow-lg transition-all relative overflow-hidden">
              <span className="absolute top-4 right-6 text-7xl font-serif text-indigo-100 pointer-events-none select-none">
                “
              </span>
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl mb-6 shadow-xs">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4" style={{ color: '#0f172a' }}>
                Our Vision
              </h3>
              <p className="text-base text-slate-700 leading-relaxed italic mb-8" style={{ color: '#334155' }}>
                &ldquo;{data.company.vision}&rdquo;
              </p>
              <div className="pt-6 border-t border-slate-200/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                  SK
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Adv. Saloni Kumari</h4>
                  <p className="text-xs text-indigo-600 font-medium">Founder &amp; Director, Karya Saarthi</p>
                </div>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-linear-to-br from-white via-emerald-50/30 to-white rounded-3xl border border-emerald-200 p-8 sm:p-10 shadow-xs hover:shadow-lg transition-all relative overflow-hidden">
              <span className="absolute top-4 right-6 text-7xl font-serif text-emerald-100 pointer-events-none select-none">
                “
              </span>
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl mb-6 shadow-xs">
                🚀
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4" style={{ color: '#0f172a' }}>
                Our Mission
              </h3>
              <p className="text-base text-slate-700 leading-relaxed italic mb-8" style={{ color: '#334155' }}>
                &ldquo;{data.company.mission}&rdquo;
              </p>
              <div className="pt-6 border-t border-slate-200/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                  PK
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Pawandeep Kaur</h4>
                  <p className="text-xs text-emerald-600 font-medium">Co-Founder &amp; Project Head</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. Comparison: Why Karya Saarthi Wins ────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-50/70 border-y border-slate-200/80">
          <div className="w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Transparent Accountability
              </span>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3"
                style={{ color: '#0f172a' }}
              >
                How We Compare
              </h2>
              <p className="mt-2 text-sm text-slate-600" style={{ color: '#475569' }}>
                See why over 500+ students, researchers, and startups trust Karya Saarthi over random freelancers.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/70 text-slate-700 font-bold">
                    <th className="p-4 sm:p-5">Feature &amp; Commitment</th>
                    <th className="p-4 sm:p-5 bg-indigo-50/60 text-indigo-900 border-x border-indigo-100">
                      ✨ Karya Saarthi (Platform)
                    </th>
                    <th className="p-4 sm:p-5">Random Freelancers</th>
                    <th className="p-4 sm:p-5">Traditional Agencies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {COMPARISON_POINTS.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-4 sm:p-5 font-bold text-slate-900">{row.feature}</td>
                      <td className="p-4 sm:p-5 bg-indigo-50/30 text-indigo-800 font-semibold border-x border-indigo-100/80">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{row.karyaSaarthi}</span>
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-500">{row.freelancers}</td>
                      <td className="p-4 sm:p-5 text-slate-500">{row.agencies}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── 6. Leadership & Team Profiles (Full-Bodied Cards) ── */}
        <section className="px-4 sm:px-6 lg:px-8 py-20 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              The Innovators Behind KS
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3"
              style={{ color: '#0f172a' }}
            >
              Meet Our Core Leadership
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600" style={{ color: '#475569' }}>
              Qualified legal professionals, experienced project managers, and technical coordinators dedicated to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.members.map((m) => (
              <div
                key={m.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl hover:border-indigo-300 transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Photo area */}
                  <div className="h-64 bg-slate-100 relative flex items-center justify-center border-b border-slate-100 group-hover:bg-indigo-50/20 transition-colors">
                    {m.image_url ? (
                      <Image
                        src={m.image_url}
                        alt={m.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 300px"
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                        onError={() => {}}
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-2xl font-bold">
                        {m.name.charAt(0)}
                      </div>
                    )}

                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-slate-700 shadow-xs">
                      Verified
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="font-bold text-slate-900 text-lg leading-snug" style={{ color: '#0f172a' }}>
                      {m.name}
                    </h3>
                    <p className="text-xs font-semibold text-indigo-600 mt-1 mb-3">
                      {m.role}
                    </p>

                    {m.statement && (
                      <p className="text-xs text-slate-600 leading-relaxed italic mb-4" style={{ color: '#475569' }}>
                        &ldquo;{m.statement}&rdquo;
                      </p>
                    )}

                    {/* Expertise Pills */}
                    {m.expertise && m.expertise.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-2">
                        {m.expertise.map((exp, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                          >
                            {exp}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
                  <span>Connect with Specialist</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 7. Milestones & Timeline ─────────────────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-slate-200/80">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Track Record
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3"
              style={{ color: '#0f172a' }}
            >
              Our Growth Roadmap
            </h2>
            <p className="mt-2 text-sm text-slate-600" style={{ color: '#475569' }}>
              How Karya Saarthi expanded from an initial prototype to a trusted global partner.
            </p>
          </div>

          <div className="relative border-l-2 border-indigo-200 ml-4 sm:ml-28 space-y-8 pl-6 sm:pl-10">
            {data.timeline.map((item) => (
              <div key={item.id} className="relative group">
                {/* Pulsing indicator */}
                <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-xs group-hover:scale-125 transition-transform" />

                {/* Desktop Year on Left */}
                <span className="hidden sm:inline-block absolute -left-28 top-1 text-xs font-extrabold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                  {item.year}
                </span>

                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs group-hover:shadow-md group-hover:border-indigo-300 transition-all">
                  <span className="sm:hidden inline-block text-xs font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md mb-2 border border-indigo-200">
                    {item.year}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5" style={{ color: '#0f172a' }}>
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal" style={{ color: '#475569' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 8. Frequently Asked Questions ───────────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-50/70 border-y border-slate-200/80">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Common Questions
              </span>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3"
                style={{ color: '#0f172a' }}
              >
                About Us FAQs
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = activeFaq === idx
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs transition-all"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left font-bold text-slate-900 text-sm sm:text-base gap-4 cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span className="text-indigo-600 text-lg transition-transform duration-200">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100 pt-3" style={{ color: '#475569' }}>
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
        <section className="px-4 sm:px-6 lg:px-8 py-12 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto text-center">
          <div className="p-8 rounded-3xl bg-slate-100/80 border border-slate-200/80 max-w-4xl mx-auto space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Karyanex Private Limited • Official Registry Details
            </h3>
            <p className="text-xs text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Karya Saarthi operates as a registered corporate entity under <strong>Karyanex Private Limited</strong> (CIN: U85500BR2026PTC085054 | GSTIN: 10AAMCK8870B1ZN). Registered office: Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, North Delhi 110084, IN. All projects are governed under Indian contract law, verified NDAs, and international client escrow agreements.
            </p>
          </div>
        </section>
      </main>

      {/* ── 10. Call to Action Banner ────────────────────────── */}
      <PageCTABanner
        headline="Ready to Work with Verified Specialists?"
        subtext="Whether you're preparing a doctoral thesis, prototyping an MVP, or scaling enterprise workflows — Karya Saarthi is your dedicated project partner."
        primaryLabel="Get Free Project Estimate →"
        primaryHref="/contact"
        secondaryLabel="💬 Chat on WhatsApp"
        secondaryHref="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
        variant="violet"
      />

      <Footer />
    </div>
  )
}
