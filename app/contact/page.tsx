'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { UiIcon } from '@/components/UiIcon'

const ENTERPRISE_METRICS = [
  { value: '99.4%', label: 'On-Time Milestone SLA', color: '#172B45' },
  { value: '< 24h', label: 'Architect Scoping', color: '#159B83' },
  { value: '195+', label: 'Countries Served', color: '#286A9B' },
]

const ENTERPRISE_BLUEPRINT = [
  {
    step: '01',
    title: 'Discovery & Mutual NDA',
    desc: 'Signed confidentiality agreement, technical feasibility review, and security compliance alignment.',
  },
  {
    step: '02',
    title: 'Dedicated Specialist Pod',
    desc: 'Curated senior engineers, PhD researchers, or technical leads matched to your stack & domain.',
  },
  {
    step: '03',
    title: 'Milestone Sprint Execution',
    desc: 'Transparent weekly checkpoints, staging builds, and live architecture reviews with zero blind spots.',
  },
  {
    step: '04',
    title: 'Full IP Handover & SLA',
    desc: '100% client-owned code & documentation, guided team walkthroughs, and retainer support options.',
  },
]

const SERVICE_CATEGORIES = [
  { id: 'academic', name: 'Academic & Research Support', short: 'Academic & Research', icon: 'graduation' },
  { id: 'technical', name: 'Software & Full-Stack Web Development', short: 'Software & Web', icon: 'code' },
  { id: 'marketing', name: 'Digital Growth & International SEO', short: 'Digital Growth', icon: 'trending' },
  { id: 'xpress', name: 'Saarthi Xpress (Fast-Track Technical Support)', short: 'Saarthi Xpress', icon: 'zap' },
  { id: 'enterprise', name: 'Enterprise & Institutional Consulting', short: 'Enterprise', icon: 'building' },
  { id: 'custom', name: 'Other Custom Project Requirements', short: 'Custom Scope', icon: 'sparkles' },
]

const CONTACT_CHANNELS = [
  {
    id: 'phone' as const,
    label: 'Verified Phone',
    value: '+91-8595025753',
    link: 'tel:+918595025753',
    actionText: 'Direct Call',
    desc: 'Mon – Sat: 9:00 AM – 7:00 PM IST (WhatsApp inquiries active)',
  },
  {
    id: 'email' as const,
    label: 'Official Support Email',
    value: 'support@karyasaarthi.com',
    link: 'mailto:support@karyasaarthi.com',
    actionText: 'Send Email',
    desc: 'Average response time: within 1 business day',
  },
  {
    id: 'office' as const,
    label: 'Registered Office',
    value: 'Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, North Delhi - 110084, IN',
    link: null,
    actionText: null,
    desc: 'Corporate operations and technical coordination center',
  },
]

const TRUST_POINTS = [
  { id: 'nda' as const, title: '100% Strict NDA', desc: 'Your project brief, datasets, and codebase remain strictly confidential.' },
  { id: 'scoping' as const, title: 'Rapid Scoping', desc: 'Direct technical evaluation and milestone roadmap within 24 hours.' },
  { id: 'team' as const, title: 'Domain-Matched Team', desc: 'Assigned to qualified computer scientists, researchers, or marketers.' },
  { id: 'revision' as const, title: 'Revision Support', desc: 'Structured post-delivery walkthroughs and agreed revision policies.' },
]

function ChannelOutlineIcon({ type }: { type: 'phone' | 'email' | 'office' }) {
  if (type === 'phone') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  }
  if (type === 'email') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    )
  }
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function StandardOutlineIcon({ type }: { type: 'nda' | 'scoping' | 'team' | 'revision' }) {
  if (type === 'nda') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    )
  }
  if (type === 'scoping') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  }
  if (type === 'team') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    )
  }
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function WhatsAppOutlineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

const DIAL_CODES = [
  { code: '+1', country: 'US / Canada', flag: 'US' },
  { code: '+44', country: 'United Kingdom', flag: 'GB' },
  { code: '+91', country: 'India', flag: 'IN' },
  { code: '+61', country: 'Australia', flag: 'AU' },
  { code: '+971', country: 'UAE', flag: 'AE' },
  { code: '+49', country: 'Germany', flag: 'DE' },
  { code: '+65', country: 'Singapore', flag: 'SG' },
  { code: '+33', country: 'France', flag: 'FR' },
  { code: '+966', country: 'Saudi Arabia', flag: 'SA' },
  { code: '+81', country: 'Japan', flag: 'JP' },
  { code: '+92', country: 'Pakistan', flag: 'PK' },
  { code: '+86', country: 'China', flag: 'CN' },
  { code: '+64', country: 'New Zealand', flag: 'NZ' },
]

function ContactForm() {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')

  const [form, setForm] = useState({
    name: '',
    email: '',
    dialCode: '+1',
    phone: '',
    country: 'United States',
    service: 'Enterprise & Institutional Consulting',
    message: '',
  })
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  // Pre-select service based on URL parameter ?type=enterprise, etc.
  useEffect(() => {
    if (!typeParam) return
    const lower = typeParam.toLowerCase()
    if (lower.includes('enterprise')) {
      setForm((prev) => ({ ...prev, service: 'Enterprise & Institutional Consulting' }))
    } else if (lower.includes('academic') || lower.includes('research')) {
      setForm((prev) => ({ ...prev, service: 'Academic & Research Support' }))
    } else if (lower.includes('tech') || lower.includes('software') || lower.includes('web')) {
      setForm((prev) => ({ ...prev, service: 'Software & Full-Stack Web Development' }))
    } else if (lower.includes('xpress') || lower.includes('urgent') || lower.includes('fast')) {
      setForm((prev) => ({ ...prev, service: 'Saarthi Xpress (Fast-Track Technical Support)' }))
    } else if (lower.includes('marketing') || lower.includes('seo') || lower.includes('growth')) {
      setForm((prev) => ({ ...prev, service: 'Digital Growth & International SEO' }))
    }
  }, [typeParam])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMsg('')

    // Honeypot spam bot check
    if (honeypot) {
      setStatus('success')
      setMsg('Thank you for reaching out! Our team will get back to you shortly.')
      return
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setMsg('Please fill in all required fields (Name, Email, and Project Brief).')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    if (!emailRegex.test(form.email.trim())) {
      setStatus('error')
      setMsg('Please enter a valid email address (e.g. name@domain.com).')
      return
    }

    try {
      const fullPhone = form.phone.trim() ? `${form.dialCode} ${form.phone.trim()}` : null
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: fullPhone,
        service: form.service || 'General Inquiry',
        message: `[Country: ${form.country}]\n\n${form.message.trim()}`,
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setStatus('success')
        setMsg('Thank you for reaching out! Our technical solutions lead will review your project requirements and get back to you within 24 hours.')
        setForm({
          name: '',
          email: '',
          dialCode: '+1',
          phone: '',
          country: 'United States',
          service: 'Enterprise & Institutional Consulting',
          message: '',
        })
        setHoneypot('')
      } else {
        const d = await res.json().catch(() => ({}))
        setStatus('error')
        setMsg(d.error || 'Failed to submit message. Please try again or reach out directly via WhatsApp.')
      }
    } catch {
      setStatus('error')
      setMsg('Network connection issue. Please try again or contact us directly at support@karyasaarthi.com')
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* ── Page Hero Header (Centered) ─────────────────────────── */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 pt-2 sm:pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] shadow-2xs mb-5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83]" />
          </span>
          <span>Global Scoping &amp; Technical Inquiries</span>
        </div>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#172B45] leading-[1.15] mb-4"
          style={{ color: '#172B45' }}
        >
          Let’s Build Something{' '}
          <span className="text-[#159B83]" style={{ color: '#159B83' }}>
            Exceptional Together
          </span>
        </h1>

        <p
          className="text-sm sm:text-base md:text-lg text-[#64748B] leading-relaxed font-normal max-w-2xl mx-auto"
          style={{ color: '#64748B' }}
        >
          Have a complex technical project, postgraduate research inquiry, or institutional requirement? Share your brief to receive an honest technical assessment and milestone roadmap.
        </p>

        {/* Quick Micro-Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 mt-6 pt-6 border-t border-slate-200/80 text-xs sm:text-[13px] text-[#64748B] font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#159B83] font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>Strict NDA Confidentiality</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#159B83] font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>Guaranteed Response &lt; 24h</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#F2A900] font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>Direct Specialist Collaboration</span>
          </span>
        </div>
      </div>

      {/* ── Main Two-Column Centered Container (Balanced Bottom Alignment) ── */}
      <div className="w-full flex flex-col lg:flex-row gap-7 lg:gap-8 items-start lg:items-stretch justify-center">
        {/* ── Left Column: Interactive Project Requirements Form + Enterprise Blueprint (58%) ── */}
        <div className="w-full lg:w-[58%] flex flex-col gap-6">
          <form
            onSubmit={handleSubmit}
            className="relative bg-white rounded-3xl border border-[#E2E8F0] shadow-lg shadow-[#172B45]/[0.05] p-6 sm:p-8 lg:p-9 transition-all duration-200 overflow-hidden"
          >
            {/* Subtle Brand Navy-to-Teal Top Accent Bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#172B45] via-[#286A9B] to-[#159B83]"
            />

            <div>
              <div className="flex items-start sm:items-center justify-between gap-3 mb-6 pb-5 border-b border-slate-100">
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-extrabold text-[#172B45] tracking-tight"
                    style={{ color: '#172B45' }}
                  >
                    Send Project Requirements
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#64748B] mt-1">
                    Fill in your details below for a structured scope &amp; timeline estimate.
                  </p>
                </div>
                <span className="text-[11px] font-semibold font-mono text-[#286A9B] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1 rounded-full shrink-0 hidden sm:inline-block">
                  Step 1 of 1
                </span>
              </div>

              {/* Status Alerts */}
              {status === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-3">
                  <span className="text-[#159B83] text-base font-bold flex-shrink-0"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                  <div>
                    <span className="font-bold block">Inquiry Submitted Successfully!</span>
                    <p className="mt-0.5 text-emerald-800 leading-relaxed">{msg}</p>
                  </div>
                </div>
              )}
              {status === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm flex items-start gap-3">
                  <span className="text-rose-600 text-base font-bold flex-shrink-0"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                  <div>
                    <span className="font-bold block">Submission Problem</span>
                    <p className="mt-0.5 text-rose-700 leading-relaxed">{msg}</p>
                  </div>
                </div>
              )}

              {/* Service Domain Selection Pills */}
              <div className="mb-6">
                <label className="block text-[11px] font-bold text-[#172B45] uppercase tracking-wider mb-3">
                  Select Service Domain <span className="text-[#159B83]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const isSelected = form.service === cat.name
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => setForm({ ...form, service: cat.name })}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-150 inline-flex items-center gap-1.5 cursor-pointer border ${
                          isSelected
                            ? 'bg-[#159B83] text-white border-[#159B83] shadow-sm shadow-[#159B83]/25'
                            : 'bg-[#F8FAFC] hover:bg-teal-50/60 text-[#172B45] border-[#E2E8F0] hover:border-[#159B83]/40'
                        }`}
                      >
                        <span><UiIcon name={cat.icon} className="w-4 h-4 inline-block shrink-0" /></span>
                        <span>{cat.short}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                {/* Name + Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      Your Full Name <span className="text-[#159B83] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Lee"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[#1E293B] text-xs sm:text-[13px] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      Email Address <span className="text-[#159B83] font-bold">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jordan@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[#1E293B] text-xs sm:text-[13px] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Anti-spam honeypot (hidden from human users) */}
                <div style={{ display: 'none' }} aria-hidden="true">
                  <input
                    type="text"
                    name="contact_verification_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Country + Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      Target Country / Region
                    </label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[#1E293B] text-xs sm:text-[13px] focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="United States">US United States (US)</option>
                      <option value="United Kingdom">GB United Kingdom (UK)</option>
                      <option value="Canada">CA Canada (CA)</option>
                      <option value="Australia">AU Australia (AU)</option>
                      <option value="India">IN India (IN)</option>
                      <option value="Pakistan">PK Pakistan (PK)</option>
                      <option value="Germany">DE Germany (DE)</option>
                      <option value="United Arab Emirates">AE United Arab Emirates (UAE)</option>
                      <option value="Other">Other International</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      Phone / WhatsApp <span className="text-[#64748B] font-normal">(Optional)</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={form.dialCode}
                        onChange={(e) => setForm({ ...form, dialCode: e.target.value })}
                        className="h-11 px-2 sm:px-2.5 max-w-[96px] sm:max-w-none rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[#1E293B] text-xs focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] cursor-pointer shrink-0 transition-all"
                        aria-label="Country calling code"
                      >
                        {DIAL_CODES.map((d) => (
                          <option key={`${d.code}-${d.country}`} value={d.code}>
                            {d.flag} {d.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        placeholder="(555) 000-0000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="flex-1 min-w-0 h-11 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[#1E293B] text-xs sm:text-[13px] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Requirements Textarea */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1.5">
                    <label className="block text-xs font-semibold text-[#172B45]">
                      Project Scope, Requirements &amp; Target Deadlines <span className="text-[#159B83] font-bold">*</span>
                    </label>
                    <span className="text-[11px] text-[#64748B]">Be as specific as possible</span>
                  </div>
                  <textarea
                    required
                    rows={6}
                    placeholder="Describe your technical requirements, methodology guidelines, target completion date, tech stack preferences, or specific deliverables..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[#1E293B] text-xs sm:text-[13px] placeholder:text-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] focus:bg-white transition-all resize-y"
                  />
                </div>
              </div>
            </div>

            {/* Balanced Submit Footer (Zero Excessive Whitespace) */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11.5px] text-[#64748B] flex items-center gap-1.5">
                <span><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>Encrypted transmission. No marketing spam.</span>
              </span>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto h-11 px-7 rounded-xl bg-[#159B83] hover:bg-[#117F6B] active:bg-[#0D6B5A] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#159B83]/20 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2 group"
              >
                <span>{status === 'loading' ? 'Transmitting Requirements...' : 'Submit Project Inquiry'}</span>
                <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
            </div>
          </form>

          {/* ── Enterprise Execution & Onboarding Blueprint Card (Balances Left & Right Columns) ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative flex-1 flex flex-col justify-between bg-white rounded-3xl border border-[#E2E8F0] shadow-md shadow-[#172B45]/[0.04] p-6 sm:p-8 overflow-hidden"
          >
            <div>
            {/* Subtle Brand Top Accent Hairline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#172B45] via-[#286A9B] to-[#159B83]"
            />

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
              <div>
                <h3
                  className="text-base sm:text-lg font-extrabold text-[#172B45] tracking-tight"
                  style={{ color: '#172B45' }}
                >
                  Enterprise Execution &amp; Onboarding Blueprint
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Structured delivery pipeline built for institutions, startups, and global teams.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-[#159B83] border border-[#159B83]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#159B83] animate-pulse" />
                <span>Enterprise Ready</span>
              </span>
            </div>

            {/* 3 Enterprise KPI Metrics */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {ENTERPRISE_METRICS.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -2 }}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#159B83]/40 p-3.5 text-center transition-colors"
                >
                  <p className="text-lg sm:text-xl font-black tracking-tight" style={{ color: m.color }}>
                    {m.value}
                  </p>
                  <p className="text-[10.5px] sm:text-[11px] font-semibold text-[#64748B] mt-0.5 leading-tight">
                    {m.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* 4-Step Animated Enterprise Pipeline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {ENTERPRISE_BLUEPRINT.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  whileHover={{ y: -2 }}
                  className="group p-4 rounded-2xl bg-[#F8FAFC] hover:bg-teal-50/40 border border-[#E2E8F0] hover:border-[#159B83]/45 transition-all"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-6 h-6 rounded-lg bg-[#172B45] group-hover:bg-[#159B83] text-white font-mono font-bold text-[11px] flex items-center justify-center shrink-0 transition-colors">
                      {item.step}
                    </span>
                    <h4 className="text-xs sm:text-[13px] font-bold text-[#172B45] leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#64748B] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Bottom Corporate Procurement & Portfolio Strip */}
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
              <span className="text-[#475569] font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F2A900] shrink-0" />
                <span>Custom POs, GST Invoices &amp; Institutional Escrow Supported</span>
              </span>
              <Link
                href="/portfolio"
                className="font-bold text-[#159B83] hover:text-[#172B45] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Case Studies →
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ── Right Column: Light Theme Support, Directory & Standards (42%) ── */}
        <div className="w-full lg:w-[42%] flex flex-col gap-6">
          {/* Card 1: Premium Light Theme WhatsApp Support Card */}
          <div className="relative rounded-3xl bg-white border border-[#159B83]/35 shadow-md shadow-[#172B45]/[0.05] p-6 sm:p-7 overflow-hidden">
            {/* Subtle Brand Top Accent */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#159B83] via-[#286A9B] to-[#172B45]"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-bold tracking-wider uppercase bg-teal-50 text-[#159B83] border border-[#159B83]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#159B83]" />
                  <span>Fast Track Available</span>
                </span>
                <span className="w-9 h-9 rounded-xl bg-teal-50 border border-[#159B83]/20 text-[#159B83] flex items-center justify-center shrink-0">
                  <WhatsAppOutlineIcon className="w-4 h-4" />
                </span>
              </div>

              <h3
                className="text-lg sm:text-xl font-extrabold text-[#172B45] tracking-tight mb-2 leading-snug"
                style={{ color: '#172B45' }}
              >
                Need an Immediate Answer or Urgent Scope?
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#64748B] leading-relaxed font-normal mb-5">
                Connect directly with our senior project coordinator on WhatsApp for rapid feasibility checks, milestone queries, or urgent Saarthi Xpress delivery.
              </p>

              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#117F6B] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#159B83]/20 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <WhatsAppOutlineIcon className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp Directly</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Card 2: Verified Contact Directory */}
          <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-md shadow-[#172B45]/[0.04] p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
              <h3
                className="text-base font-extrabold text-[#172B45] tracking-tight"
                style={{ color: '#172B45' }}
              >
                Verified Contact Directory
              </h3>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#159B83] bg-teal-50 px-2.5 py-1 rounded-full border border-[#159B83]/25">
                Official
              </span>
            </div>

            <div className="space-y-3.5">
              {CONTACT_CHANNELS.map((ch) => (
                <div
                  key={ch.label}
                  className="group/ch p-3.5 rounded-2xl bg-[#F8FAFC] hover:bg-teal-50/40 border border-[#E2E8F0] hover:border-[#159B83]/40 transition-all duration-200"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#159B83]/25 flex items-center justify-center flex-shrink-0 shadow-2xs text-[#159B83] group-hover/ch:border-[#159B83] transition-colors">
                      <ChannelOutlineIcon type={ch.id} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                        {ch.label}
                      </span>

                      {ch.link ? (
                        <div className="flex flex-wrap items-center justify-between gap-2 mt-0.5">
                          <a
                            href={ch.link}
                            className="text-xs sm:text-sm font-bold text-[#172B45] hover:text-[#159B83] truncate transition-colors"
                            style={{ color: '#172B45' }}
                          >
                            {ch.value}
                          </a>
                          {ch.actionText && (
                            <a
                              href={ch.link}
                              className="text-[10.5px] font-bold text-[#159B83] bg-white border border-[#159B83]/30 px-2.5 py-1 rounded-lg hover:bg-[#159B83] hover:text-white transition-all whitespace-nowrap flex-shrink-0 shadow-2xs"
                            >
                              {ch.actionText} →
                            </a>
                          )}
                        </div>
                      ) : (
                        <p
                          className="text-xs font-semibold text-[#172B45] mt-0.5 leading-snug"
                          style={{ color: '#172B45' }}
                        >
                          {ch.value}
                        </p>
                      )}

                      <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                        {ch.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Enterprise Support Link */}
            <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>Looking for Institutional Retainers?</span>
              <Link
                href="/services#technical"
                className="font-bold text-[#159B83] hover:text-[#172B45] transition-colors whitespace-nowrap"
              >
                Learn More →
              </Link>
            </div>
          </div>

          {/* Card 3: Our Engagement Standards */}
          <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6">
            <span className="text-[11px] uppercase font-bold tracking-wider text-[#172B45] block mb-4">
              Our Engagement Standards
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {TRUST_POINTS.map((tp) => (
                <div
                  key={tp.title}
                  className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]/80 hover:border-[#159B83]/35 transition-colors"
                >
                  <div className="flex items-center gap-2 font-bold text-xs text-[#172B45] mb-1">
                    <span className="w-6 h-6 rounded-lg bg-teal-50 border border-[#159B83]/25 text-[#159B83] flex items-center justify-center shrink-0">
                      <StandardOutlineIcon type={tp.id} />
                    </span>
                    <span className="truncate">{tp.title}</span>
                  </div>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {tp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Enterprise Compliance & Global Billing (Perfectly Aligns Bottom Edge) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="relative flex-1 flex flex-col justify-between bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#159B83] via-[#286A9B] to-[#172B45]"
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="text-[11px] uppercase font-bold tracking-wider text-[#172B45]">
                  Enterprise Compliance &amp; Billing
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#159B83] bg-teal-50 border border-[#159B83]/25 px-2.5 py-0.5 rounded-full">
                  Verified
                </span>
              </div>

              <div className="space-y-2 text-[11.5px] text-[#64748B]">
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100">
                  <span className="font-medium text-[#64748B]">Registered Entity</span>
                  <span className="font-bold text-[#172B45] text-right">Karyanex Private Limited</span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100">
                  <span className="font-medium text-[#64748B]">Tax &amp; Billing</span>
                  <span className="font-semibold text-[#172B45] text-right">GST Invoices • Multi-Currency</span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1.5">
                  <span className="font-medium text-[#64748B]">IP &amp; Contracts</span>
                  <span className="font-semibold text-[#159B83] text-right">Mutual NDA &amp; Full IP Transfer</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
              <span className="text-[#64748B] font-mono">CIN: U85500BR2026PTC085054</span>
              <Link
                href="/privacypolicy"
                className="font-bold text-[#286A9B] hover:text-[#159B83] transition-colors whitespace-nowrap"
              >
                Governance →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen bg-[#F8FAFC] pt-56 sm:pt-48 md:pt-52 lg:pt-56 pb-20 sm:pb-24 relative overflow-hidden"
        style={{
          paddingTop: 'calc(var(--navbar-height, 195px) + 24px)',
          fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
        }}
      >
        {/* Signature Home Dot-Dot Background Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.14,
          }}
        />
        {/* Subtle Top Glow */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-gradient-to-b from-white via-teal-50/30 to-transparent blur-3xl pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="text-center py-24 text-[#64748B] text-sm">
                Loading Contact Experience...
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  )
}
