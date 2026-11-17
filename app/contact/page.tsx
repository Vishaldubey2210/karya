'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const SERVICE_CATEGORIES = [
  { id: 'academic', name: 'Academic & Research Support', short: 'Academic & Research', icon: '🎓' },
  { id: 'technical', name: 'Software & Full-Stack Web Development', short: 'Software & Web', icon: '💻' },
  { id: 'marketing', name: 'Digital Growth & International SEO', short: 'Digital Growth', icon: '📈' },
  { id: 'xpress', name: 'Saarthi Xpress (Fast-Track Technical Support)', short: 'Saarthi Xpress ⚡', icon: '⚡' },
  { id: 'enterprise', name: 'Enterprise & Institutional Consulting', short: 'Enterprise', icon: '🏢' },
  { id: 'custom', name: 'Other Custom Project Requirements', short: 'Custom Scope', icon: '✨' },
]

const CONTACT_CHANNELS = [
  {
    icon: '📞',
    label: 'Verified Phone',
    value: '+91-8595025753',
    link: 'tel:+918595025753',
    actionText: 'Direct Call',
    desc: 'Mon – Sat: 9:00 AM – 7:00 PM IST (WhatsApp inquiries active)',
  },
  {
    icon: '✉️',
    label: 'Official Support Email',
    value: 'support@karyasaarthi.com',
    link: 'mailto:support@karyasaarthi.com',
    actionText: 'Send Email',
    desc: 'Average response time: within 1 business day',
  },
  {
    icon: '📍',
    label: 'Registered Office',
    value: 'Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, North Delhi - 110084, IN',
    link: null,
    actionText: null,
    desc: 'Corporate operations and technical coordination center',
  },
]

const TRUST_POINTS = [
  { icon: '🔒', title: '100% Strict NDA', desc: 'Your project brief, datasets, and codebase remain strictly confidential.' },
  { icon: '⚡', title: 'Rapid Scoping', desc: 'Direct technical evaluation and milestone roadmap within 24 hours.' },
  { icon: '🎯', title: 'Domain-Matched Team', desc: 'Assigned to qualified computer scientists, researchers, or marketers.' },
  { icon: '🛡️', title: 'Revision Support', desc: 'Structured post-delivery walkthroughs and agreed revision policies.' },
]

const DIAL_CODES = [
  { code: '+1', country: 'US / Canada', flag: '🇺🇸' },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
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
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 pt-2 sm:pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-teal-50 border border-teal-200 text-teal-800 shadow-xs mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600" />
          </span>
          Global Scoping & Technical Inquiries
        </div>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-4"
          style={{ color: '#0f172a' }}
        >
          Let’s Build Something Exceptional Together
        </h1>

        <p
          className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto"
          style={{ color: '#475569' }}
        >
          Have a complex technical project, postgraduate research inquiry, or institutional requirement? Share your brief to receive an honest technical assessment and milestone roadmap.
        </p>

        {/* Quick Micro-Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 pt-6 border-t border-slate-200/70 text-xs text-slate-500 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-emerald-500 font-bold">✓</span>
            Strict NDA Confidentiality
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#0E9E83] font-bold">✓</span>
            Guaranteed Response &lt; 24h
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-amber-500 font-bold">✓</span>
            Direct Specialist Collaboration
          </span>
        </div>
      </div>

      {/* ── Main Two-Column Centered Container ─────────────────────── */}
      <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch justify-center">
        {/* ── Left Column: Interactive Form (58%) ─────────────────── */}
        <div className="w-full lg:w-[58%] flex flex-col">
          <form
            onSubmit={handleSubmit}
            className="group relative h-full bg-white rounded-3xl border border-slate-200/90 hover:border-teal-300 shadow-xl shadow-slate-200/40 p-7 sm:p-10 flex flex-col justify-between transition-all duration-300 overflow-hidden"
          >
            {/* Top accent light bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0B2545] via-[#0E9E83] to-[#0B2545]"
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
                    style={{ color: '#0f172a' }}
                  >
                    Send Project Requirements
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Fill in your details below for a structured scope & timeline estimate.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-slate-400 bg-slate-50 border border-slate-200/70 px-2.5 py-1 rounded-lg hidden sm:inline-block">
                  Step 1 of 1
                </span>
              </div>

              {/* Status Alerts */}
              {status === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3">
                  <span className="text-emerald-600 text-base font-bold flex-shrink-0">✓</span>
                  <div>
                    <span className="font-bold block">Inquiry Submitted Successfully!</span>
                    <p className="mt-0.5 text-emerald-700 leading-relaxed">{msg}</p>
                  </div>
                </div>
              )}
              {status === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-3">
                  <span className="text-rose-600 text-base font-bold flex-shrink-0">✕</span>
                  <div>
                    <span className="font-bold block">Submission Problem</span>
                    <p className="mt-0.5 text-rose-700 leading-relaxed">{msg}</p>
                  </div>
                </div>
              )}

              {/* Category Quick Pills */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Select Service Domain *
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const isSelected = form.service === cat.name
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => setForm({ ...form, service: cat.name })}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer border ${
                          isSelected
                            ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-sm shadow-[#0B2545]/25 scale-[1.02]'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80 hover:border-slate-300'
                        }`}
                      >
                        <span>{cat.icon}</span>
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
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Full Name <span className="text-[#0E9E83] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Lee"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]/20 focus:border-[#0E9E83] focus:bg-white transition-all shadow-2xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address <span className="text-[#0E9E83] font-bold">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jordan@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]/20 focus:border-[#0E9E83] focus:bg-white transition-all shadow-2xs"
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
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Target Country / Region
                    </label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9E83]/20 focus:border-[#0E9E83] focus:bg-white transition-all shadow-2xs cursor-pointer"
                    >
                      <option value="United States">🇺🇸 United States (US)</option>
                      <option value="United Kingdom">🇬🇧 United Kingdom (UK)</option>
                      <option value="Canada">🇨🇦 Canada (CA)</option>
                      <option value="Australia">🇦🇺 Australia (AU)</option>
                      <option value="India">🇮🇳 India (IN)</option>
                      <option value="Pakistan">🇵🇰 Pakistan (PK)</option>
                      <option value="Germany">🇩🇪 Germany (DE)</option>
                      <option value="United Arab Emirates">🇦🇪 United Arab Emirates (UAE)</option>
                      <option value="Other">🌍 Other International</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone / WhatsApp <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={form.dialCode}
                        onChange={(e) => setForm({ ...form, dialCode: e.target.value })}
                        className="px-2.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9E83]/20 focus:border-[#0E9E83] cursor-pointer shrink-0"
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
                        className="flex-1 px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]/20 focus:border-[#0E9E83] focus:bg-white transition-all shadow-2xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Requirements Textarea */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Project Scope, Requirements &amp; Target Deadlines <span className="text-[#0E9E83] font-bold">*</span>
                    </label>
                    <span className="text-[10px] text-slate-400">Be as specific as possible</span>
                  </div>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your technical requirements, methodology guidelines, target completion date, tech stack preferences, or specific deliverables..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]/20 focus:border-[#0E9E83] focus:bg-white transition-all shadow-2xs resize-y"
                  />
                </div>
              </div>
            </div>

            {/* Submit Row */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <span>🔒</span>
                <span>Encrypted transmission. No marketing spam.</span>
              </span>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] active:bg-[#081B33] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#0B2545]/20 hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span>{status === 'loading' ? 'Transmitting Requirements...' : 'Submit Project Inquiry'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        </div>

        {/* ── Right Column: Verified Info & WhatsApp Fast-Track (42%) ── */}
        <div className="w-full lg:w-[42%] flex flex-col gap-6">
          {/* Card 1: Instant WhatsApp Scoping (High Conversion) */}
          <div className="group relative rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950 text-white p-7 sm:p-8 border border-emerald-800/60 shadow-xl overflow-hidden">
            {/* Ambient emerald blur */}
            <div
              aria-hidden="true"
              className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Fast Track Available
                </span>
                <span className="text-xl">💬</span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2">
                Need an Immediate Answer or Urgent Scope?
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-normal mb-6">
                Connect directly with our senior project coordinator on WhatsApp for rapid feasibility checks, milestone queries, or urgent Saarthi Xpress delivery.
              </p>

              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 hover:scale-[1.02]"
              >
                <span>Chat on WhatsApp Directly</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Card 2: Verified Direct Contact Channels */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/40 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <h3
                  className="text-base font-bold text-slate-900 tracking-tight"
                  style={{ color: '#0f172a' }}
                >
                  Verified Contact Directory
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                  Official
                </span>
              </div>

              <div className="space-y-5">
                {CONTACT_CHANNELS.map((ch) => (
                  <div
                    key={ch.label}
                    className="group/ch p-3.5 rounded-2xl bg-slate-50/70 hover:bg-teal-50/40 border border-slate-200/70 hover:border-teal-200 transition-all duration-200"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-teal-50/80 border border-teal-200/90 flex items-center justify-center text-lg flex-shrink-0 shadow-2xs text-[#0E9E83] group-hover/ch:scale-105 transition-transform">
                        {ch.icon}
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                          {ch.label}
                        </span>

                        {ch.link ? (
                          <div className="flex items-center justify-between gap-2 mt-0.5">
                            <a
                              href={ch.link}
                              className="text-xs sm:text-sm font-bold text-slate-900 hover:text-[#0E9E83] truncate transition-colors"
                              style={{ color: '#0f172a' }}
                            >
                              {ch.value}
                            </a>
                            {ch.actionText && (
                              <a
                                href={ch.link}
                                className="text-[10px] font-bold text-[#0E9E83] bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md hover:bg-[#0E9E83] hover:text-white transition-all whitespace-nowrap flex-shrink-0"
                              >
                                {ch.actionText} →
                              </a>
                            )}
                          </div>
                        ) : (
                          <p
                            className="text-xs font-semibold text-slate-800 mt-0.5 leading-snug"
                            style={{ color: '#0f172a' }}
                          >
                            {ch.value}
                          </p>
                        )}

                        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                          {ch.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enterprise Support Link */}
            <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>Looking for Institutional Retainers?</span>
              <Link
                href="/services#technical"
                className="font-semibold text-[#0E9E83] hover:text-[#0B826B]"
              >
                Learn More →
              </Link>
            </div>
          </div>

          {/* Card 3: Four Core Assurances */}
          <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-3">
              Our Engagement Standards
            </span>
            <div className="grid grid-cols-2 gap-3 text-left">
              {TRUST_POINTS.map((tp) => (
                <div key={tp.title} className="text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-0.5">
                    <span className="w-5 h-5 rounded-md bg-teal-50 border border-teal-200/80 text-[#0E9E83] flex items-center justify-center shrink-0 text-xs shadow-2xs">{tp.icon}</span>
                    <span className="truncate">{tp.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    {tp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-56 sm:pt-48 md:pt-52 lg:pt-56 pb-24 relative overflow-hidden" style={{ paddingTop: 'calc(var(--navbar-height, 195px) + 24px)' }}>
        {/* Signature Home Dot-Dot Background Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
            backgroundSize: '24px 24px',
            opacity: 0.16,
          }}
        />
        {/* Ambient Top Glow matching Home Hero */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-teal-100/40 via-sky-50/20 to-transparent blur-3xl pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1280px] xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="text-center py-24 text-slate-500 text-sm">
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
