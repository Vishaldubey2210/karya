'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { UiIcon } from '@/components/UiIcon'

export default function EnterpriseClient() {
  const [formData, setFormData] = useState({
    companyName: '',
    workEmail: '',
    phone: '',
    teamScale: 'Dedicated Engineering Pod (3-5 Engineers)',
    offering: 'Dedicated Engineering Pods',
    projectBrief: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [showDeckModal, setShowDeckModal] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.companyName,
          email: formData.workEmail,
          phone: formData.phone,
          service: `Enterprise: ${formData.offering} (${formData.teamScale})`,
          message: `Company: ${formData.companyName}\nWork Email: ${formData.workEmail}\nPhone: ${formData.phone}\nOffering: ${formData.offering}\nTeam Scale: ${formData.teamScale}\n\nProject Scope & Requirements:\n${formData.projectBrief}`,
        }),
      })

      const data = await res.json()

      if (!res.ok && !data.fallback) {
        throw new Error(data.error || 'Failed to submit enterprise inquiry. Please try again.')
      }

      setSubmitted(true)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setErrorMessage(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const offerings = [
    {
      id: 'engineering-pods',
      title: 'Dedicated Engineering Pods',
      badge: 'Core B2B Offering',
      icon: 'code',
      description:
        'Full-stack, AI/ML, and cloud engineers embedded directly into your company’s product roadmap with sprint-based milestones and daily visibility.',
      highlights: [
        'Next.js 16, Python, Supabase, AWS & GCP specialists',
        'Daily standup syncs & seamless Jira/GitHub integration',
        'Elastic staffing: Scale from 1 to 10+ dedicated engineers',
        'Full architectural blueprints and rigorous peer review',
      ],
    },
    {
      id: 'academic-rd',
      title: 'Institutional & University R&D Partnerships',
      badge: 'Higher Ed & Incubators',
      icon: 'graduation',
      description:
        'Bulk research methodology workshops, publication synthesis, and technical lab incubation tailored for universities, colleges, and research institutions.',
      highlights: [
        'Structured institutional MoU frameworks and governance',
        'Quantitative data modeling & peer-review standard synthesis',
        'Turnitin & IEEE/Scopus formatting compliance screening',
        'Faculty and postgraduate sprint mentorship programs',
      ],
    },
    {
      id: 'ai-automation',
      title: 'Custom AI, RAG & Workflow Automation',
      badge: 'Enterprise Intelligence',
      icon: 'bot',
      description:
        'Private enterprise knowledge bases, CRM and WhatsApp automation pipelines, and domain-tuned LLM workflows deployed securely on your infrastructure.',
      highlights: [
        'Retrieval-Augmented Generation (RAG) over private docs',
        'Zero data leak guarantee — runs on your private VPC',
        'Automated lead qualification and CRM dispatch pipelines',
        'Real-time analytics and predictive workflow triggers',
      ],
    },
    {
      id: 'white-label',
      title: 'White-Label Agency & Technical Fulfillment',
      badge: 'Consulting & Agencies',
      icon: 'shield',
      description:
        'Confidential, high-velocity technical execution for digital agencies, consulting firms, and enterprise software houses needing elastic burst capacity.',
      highlights: [
        '100% white-label deliverables branded with your identity',
        'Immediate capacity ramp without long-term recruitment overhead',
        'Full intellectual property handoff upon milestone completion',
        'Mutual Non-Disclosure Agreement (NDA) executed upfront',
      ],
    },
  ]

  const governancePillars = [
    {
      icon: 'file',
      title: '100% IP Ownership',
      desc: 'All custom source code, architectures, trained workflows, and research assets belong strictly to your organization upon milestone sign-off.',
    },
    {
      icon: 'lock',
      title: 'Mutual NDA Protection',
      desc: 'Legally enforceable Non-Disclosure Agreements executed prior to technical scoping to protect trade secrets and sensitive business data.',
    },
    {
      icon: 'credit-card',
      title: 'GST-Compliant Invoicing',
      desc: 'Corporate tax invoices issued by Karyanex Private Limited with full GST input credit, milestone escrow, and predictable commercial terms.',
    },
    {
      icon: 'user',
      title: 'Dedicated Account Lead',
      desc: 'Single senior technical point of contact with weekly executive reviews, SLA guarantees, and direct communication lines.',
    },
  ]

  return (
    <div className="bg-white dark:bg-[#0B2545] text-slate-900 dark:text-[#E2E8F0] min-h-screen">
      {/* ── Hero Section ────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-24 border-b border-slate-200 dark:border-slate-800">
        {/* Subtle dot-dot matrix background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#0E9E83 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.12,
          }}
        />

        {/* Ambient atmospheric glow */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[360px] bg-gradient-to-b from-emerald-100/40 via-teal-50/20 to-transparent dark:from-emerald-950/20 dark:via-transparent dark:to-transparent blur-3xl pointer-events-none"
        />

        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 text-xs sm:text-sm font-bold mb-6 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
            <span>ENTERPRISE &amp; INSTITUTIONAL SOLUTIONS</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-5xl mx-auto leading-[1.15] mb-6">
            Enterprise-Grade Engineering, Research &amp;{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 dark:from-emerald-400 dark:via-teal-300 dark:to-emerald-400 bg-clip-text text-transparent">
              Dedicated Teams at Scale.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal mb-10">
            Accelerate technical execution, institutional R&amp;D, and custom software deployment with SLA-backed specialist pods, private AI knowledge systems, and white-label delivery under strict NDA.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#enterprise-form"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm sm:text-base shadow-lg shadow-emerald-700/20 dark:shadow-emerald-500/20 transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Schedule Enterprise Consultation</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <button
              type="button"
              onClick={() => setShowDeckModal(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-800 dark:border-slate-700 dark:hover:border-slate-600 dark:text-slate-100 font-semibold text-sm sm:text-base bg-white dark:bg-slate-900/60 shadow-xs hover:shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span><UiIcon name="download" className="w-4 h-4 inline-block shrink-0" /></span>
              <span>Download Enterprise Deck</span>
            </button>
          </div>

          {/* Enterprise Trust Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-slate-200/80 dark:border-slate-800 text-left sm:text-center">
            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                1,210+
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                Verified Technical Services
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                99.4%
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                Milestone SLA Adherence
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                100%
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                IP Ownership &amp; Mutual NDA
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                GST Valid
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                Karyanex Pvt. Ltd. Invoicing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Enterprise Offerings ─────────────────────────── */}
      <section className="py-20 md:py-28 bg-slate-50/60 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-3.5 py-1.5 rounded-full mb-3 shadow-2xs">
              <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Tailored B2B Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Core Enterprise Capabilities
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-3 font-normal max-w-2xl mx-auto">
              From dedicated engineering talent pods to confidential white-label execution, we empower organizations with predictable delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offerings.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white dark:bg-[#0A1424] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-8 sm:p-10 shadow-xs hover:shadow-xl hover:border-emerald-500/40 dark:hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-3xl sm:text-4xl p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800">
                      <UiIcon name={item.icon} className="w-4 h-4 inline-block shrink-0" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                    {item.description}
                  </p>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0E1E34] border border-slate-200 dark:border-slate-700/80 space-y-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                      Deliverable Framework:
                    </span>
                    {item.highlights.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5">
                          <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                        </span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <a
                    href="#enterprise-form"
                    onClick={() => setFormData((prev) => ({ ...prev, offering: item.title }))}
                    className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Request Scoping for {item.title}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    SLA-Backed
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enterprise Governance & Compliance Strip ──────────── */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800">
        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Institutional Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Built for Corporate Compliance &amp; Rigorous Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {governancePillars.map((g, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-emerald-500/40 transition-colors"
              >
                <span className="text-3xl mb-3 block"><UiIcon name={g.icon} className="w-4 h-4 inline-block shrink-0" /></span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {g.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enterprise Inquiry Form ───────────────────────────── */}
      <section
        id="enterprise-form"
        className="scroll-mt-28 py-20 md:py-28 bg-slate-50/70 dark:bg-[#0B2545]"
      >
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-3.5 py-1.5 rounded-full mb-3 shadow-2xs">
              Direct B2B Liaison
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Request a Custom Enterprise Scope &amp; Proposal
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-xl mx-auto">
              Our senior enterprise architects review briefs within 12 hours. We guarantee complete NDA confidentiality from initial contact.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0A1424] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <span className="text-5xl block"><UiIcon name="sparkles" className="w-4 h-4 inline-block shrink-0" /></span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  Enterprise Request Received!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Thank you for reaching out. Our Senior Enterprise Solutions Lead will contact you at{' '}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {formData.workEmail}
                  </span>{' '}
                  within 12 hours with an initial scope, rate card, and mutual NDA agreement.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="https://wa.me/919310756758?text=Hello%20Karya%20Saarthi%20Enterprise%20Team%2C%20we%20just%20submitted%20an%20enterprise%20inquiry%20for%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <span><UiIcon name="message" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span>Chat on Enterprise WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        companyName: '',
                        workEmail: '',
                        phone: '',
                        teamScale: 'Dedicated Engineering Pod (3-5 Engineers)',
                        offering: 'Dedicated Engineering Pods',
                        projectBrief: '',
                      })
                    }}
                    className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300 text-xs sm:text-sm font-medium">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Company / Institution Name */}
                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Company or Institution Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      required
                      placeholder="e.g. Acme Health Technologies / Delhi Univ."
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm"
                    />
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="workEmail"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Official Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="workEmail"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm"
                    />
                  </div>

                  {/* Offering of Interest */}
                  <div>
                    <label
                      htmlFor="offering"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Core Offering of Interest <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="offering"
                      value={formData.offering}
                      onChange={(e) => setFormData({ ...formData, offering: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm cursor-pointer"
                    >
                      <option value="Dedicated Engineering Pods">Dedicated Engineering Pods</option>
                      <option value="Institutional & University R&D Partnerships">Institutional &amp; University R&amp;D Partnerships</option>
                      <option value="Custom AI, RAG & Workflow Automation">Custom AI, RAG &amp; Workflow Automation</option>
                      <option value="White-Label Agency & Technical Fulfillment">White-Label Agency &amp; Technical Fulfillment</option>
                    </select>
                  </div>
                </div>

                {/* Team Scale */}
                <div>
                  <label
                    htmlFor="teamScale"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Engagement Scale / Estimated Team Size
                  </label>
                  <select
                    id="teamScale"
                    value={formData.teamScale}
                    onChange={(e) => setFormData({ ...formData, teamScale: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm cursor-pointer"
                  >
                    <option value="Startup / Pilot Sprint (1-2 Specialists)">Startup / Pilot Sprint (1-2 Specialists)</option>
                    <option value="Dedicated Engineering Pod (3-5 Engineers)">Dedicated Engineering Pod (3-5 Engineers)</option>
                    <option value="Full Cross-Functional Team (6-12 Specialists)">Full Cross-Functional Team (6-12 Specialists)</option>
                    <option value="Institutional / University Campus Wide MoU">Institutional / University Campus Wide MoU</option>
                    <option value="Ongoing White-Label Agency Fulfillment">Ongoing White-Label Agency Fulfillment</option>
                  </select>
                </div>

                {/* Project Brief */}
                <div>
                  <label
                    htmlFor="projectBrief"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Requirements &amp; Scope Overview <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="projectBrief"
                    required
                    rows={4}
                    placeholder="Briefly outline your product goals, required tech stack, estimated timelines, or academic R&D requirements..."
                    value={formData.projectBrief}
                    onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-700/20 dark:shadow-emerald-500/20 transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white dark:border-slate-950 border-t-transparent rounded-full animate-spin" />
                        <span>Submitting Enterprise Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enterprise Scope &amp; Request Proposal</span>
                        <span aria-hidden="true">&rarr;</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center mt-3">
                    <UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /> All submissions are strictly confidential and governed by our mutual Non-Disclosure Agreement standards.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Enterprise Deck Modal ────────────────────────────── */}
      {showDeckModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fadeIn"
          onClick={() => setShowDeckModal(false)}
        >
          <div
            className="relative w-full max-w-lg bg-white dark:bg-[#0f172a] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-2xl"><UiIcon name="file" className="w-4 h-4 inline-block shrink-0" /></span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Karya Saarthi Enterprise Overview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDeckModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Our 2026 Enterprise Capabilities Deck includes:
            </p>

            <ul className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 space-y-2 pl-1">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>Dedicated Pod SLA metrics, hourly &amp; sprint rate cards</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>Institutional MoU terms, academic compliance &amp; Turnitin standards</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>Private VPC RAG architecture blueprints &amp; data privacy standards</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>White-label agency service fulfillment and IP transfer covenants</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-2.5">
              <a
                href="#enterprise-form"
                onClick={() => setShowDeckModal(false)}
                className="w-full sm:flex-1 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-xs text-center transition-colors cursor-pointer"
              >
                Request Custom PDF Deck via Email →
              </a>
              <button
                type="button"
                onClick={() => setShowDeckModal(false)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
