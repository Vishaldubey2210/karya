'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import {
  FileText,
  Building2,
  GraduationCap,
  ShieldCheck,
  Printer,
  CheckCircle2,
  Send,
  Sparkles,
  Scale,
  ArrowRight,
} from 'lucide-react'
import { UiIcon } from '@/components/UiIcon'

type MouTrack = 'institutional' | 'enterprise' | 'client'

const MOU_TRACKS: {
  key: MouTrack
  title: string
  badge: string
  subtitle: string
  icon: typeof GraduationCap
  highlights: string[]
  scopeText: string
}[] = [
  {
    key: 'institutional',
    title: 'Academic & College MOU',
    badge: 'Universities & Institutes',
    subtitle: 'For colleges, departments, student clubs, and training academies',
    icon: GraduationCap,
    highlights: [
      'Technical workshops, hackathons & career mentorship sessions',
      'Research methodology & Turnitin-verified guidance support',
      'Bulk Saarthi Craft lab models, TLM kits & B.Ed/Medical files',
      'Dedicated institutional account manager & special bulk pricing',
    ],
    scopeText:
      'Academic research workshops, student innovation mentorship, hackathon facilitation, technical skill-building bootcamps, and bulk Saarthi Craft educational models/files under transparent institutional pricing.',
  },
  {
    key: 'enterprise',
    title: 'Enterprise & Startup MOU',
    badge: 'Companies & Founders',
    subtitle: 'For dedicated software engineering, AI automation, and digital retainers',
    icon: Building2,
    highlights: [
      'Full-stack web, mobile, AI/ML & cloud engineering retainers',
      'Milestone-protected delivery with 3–5 revision rounds',
      '100% client IP & source code transfer upon full payment',
      '6 months post-delivery technical support & strict mutual NDA',
    ],
    scopeText:
      'Custom software architecture, AI/ML deployment, web/mobile application engineering, cybersecurity audits, and ongoing digital retainers governed by strict mutual NDA and full IP handover upon payment completion.',
  },
  {
    key: 'client',
    title: 'Client Project & NDA MOU',
    badge: 'Individual Clients & Scholars',
    subtitle: 'For formalizing project scope, timelines, confidentiality & support terms',
    icon: ShieldCheck,
    highlights: [
      'Locked project scope document & clear milestone timeline',
      'Standard 50% advance / 50% pre-delivery payment protection',
      'Unlimited academic revisions & Turnitin originality report',
      'Zero data sharing under binding Non-Disclosure Agreement',
    ],
    scopeText:
      'Bespoke digital, research, or craft project execution governed by a locked Requirements Scope, 50/50 milestone payment schedule, Turnitin originality assurance, and strict client confidentiality.',
  },
]

export default function MouPage() {
  const [selectedTrack, setSelectedTrack] = useState<MouTrack>('institutional')
  const [orgName, setOrgName] = useState('')
  const [repName, setRepName] = useState('')
  const [designation, setDesignation] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [customScope, setCustomScope] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [fromDashboard, setFromDashboard] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('from') === 'dashboard') {
        setFromDashboard(true)
      }
    }
  }, [])

  const activeTrack = MOU_TRACKS.find((t) => t.key === selectedTrack) || MOU_TRACKS[0]
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const handleSubmitMou = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!repName.trim() || !email.trim()) {
      setErrorMsg('Please enter Representative Name and Official Email.')
      return
    }
    setSubmitting(true)
    setErrorMsg('')
    try {
      const res = await fetch('/api/leads/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${repName.trim()}${orgName.trim() ? ` (${orgName.trim()})` : ''}`,
          email: email.trim(),
          phone: phone.trim(),
          service_interest: `Official MOU Request — ${activeTrack.title}`,
          message: `MOU Track: ${activeTrack.title} | Organization: ${orgName || 'Individual'} | Designation: ${designation || 'Authorized Signatory'} | Scope: ${customScope || activeTrack.scopeText}`,
        }),
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Could not submit MOU request')
      }
      setSubmitted(true)
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col text-[#172B45]">
      <Navbar />

      <main
        className="flex-1 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ paddingTop: 'calc(var(--navbar-height, 148px) + 28px)' }}
      >
        {/* Subtle Brand Dot Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.12,
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Back to Dashboard Navigation Banner when opened from Dashboard */}
          {fromDashboard && (
            <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-[#172B45] bg-white border border-[#CBD5E1] shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:bg-[#159B83] hover:text-white hover:border-[#159B83] hover:shadow-[0_4px_16px_rgba(21,155,131,0.28)] transition-all duration-200 group cursor-pointer"
              >
                <span className="text-base font-bold transition-transform duration-200 group-hover:-translate-x-1">←</span>
                <span>Back to Dashboard</span>
              </Link>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#159B83] bg-teal-50 border border-teal-200/80 px-3.5 py-1.5 rounded-full">
                <UiIcon name="folder" className="w-4 h-4 inline-block shrink-0" /> Client Workspace Active
              </span>
            </div>
          )}

          {/* Hero */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-[#159B83]/25 text-[#159B83] text-xs font-bold uppercase tracking-wider mb-4">
              <Scale className="w-3.5 h-3.5" />
              <span>Karyanex Private Limited • Official Partnership Framework</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#172B45] leading-tight">
              Official <span className="text-[#159B83]">Memorandum of Understanding</span>{' '}
              <span className="text-[#F2A900]">(MOU)</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Formalize institutional partnerships, enterprise retainers, or milestone-protected client
              agreements with <strong className="text-[#172B45]">Karya Saarthi</strong>. Preview your
              official MOU draft instantly or submit a countersignature request to our legal desk.
            </p>
          </div>

          {/* 3 MOU Track Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {MOU_TRACKS.map((track) => {
              const Icon = track.icon
              const isSelected = selectedTrack === track.key
              return (
                <button
                  key={track.key}
                  type="button"
                  onClick={() => setSelectedTrack(track.key)}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-[#172B45] text-white border-[#172B45] shadow-lg shadow-[#172B45]/15 ring-2 ring-[#F2A900]/60'
                      : 'bg-white text-[#172B45] border-slate-200/90 hover:border-[#159B83]/60 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? 'bg-[#159B83] text-white'
                          : 'bg-teal-50 text-[#159B83] border border-teal-200/70'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isSelected
                          ? 'bg-white/15 text-[#F2A900]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {track.badge}
                    </span>
                  </div>
                  <h2
                    className={`text-base font-extrabold mb-1 ${
                      isSelected ? 'text-white' : 'text-[#172B45]'
                    }`}
                  >
                    {track.title}
                  </h2>
                  <p
                    className={`text-xs mb-3 leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {track.subtitle}
                  </p>
                  <ul className="space-y-1.5 text-[11.5px]">
                    {track.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isSelected ? 'text-[#5EEAD4]' : 'text-[#159B83]'
                          }`}
                        />
                        <span className={isSelected ? 'text-slate-200' : 'text-slate-600'}>
                          {h}
                        </span>
                      </li>
                    ))}
                  </ul>
                </button>
              )
            })}
          </div>

          {/* Two-Column Builder + Live Official MOU Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: MOU Request & Customizer Form */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-6 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200/70 text-[#159B83] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#172B45]">
                    Request Signed Official MOU
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fill details to customize the live preview &amp; request countersignature
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-emerald-950">
                    Official MOU Request Submitted!
                  </h4>
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    Our legal &amp; partnership team at <strong>Karyanex Private Limited</strong>{' '}
                    will review and share the countersigned MOU copy to{' '}
                    <strong>{email}</strong> within 24 working hours.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172B45] text-white text-xs font-bold cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print / Save Draft PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Create Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitMou} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Institution / Company / Client Name
                    </label>
                    <input
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. ABC Institute of Technology or Your Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#172B45] focus:outline-none focus:ring-2 focus:ring-[#159B83]/25 focus:border-[#159B83]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Authorized Representative *
                      </label>
                      <input
                        type="text"
                        required
                        value={repName}
                        onChange={(e) => setRepName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#172B45] focus:outline-none focus:ring-2 focus:ring-[#159B83]/25 focus:border-[#159B83]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Designation
                      </label>
                      <input
                        type="text"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        placeholder="Principal / Founder / Client"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#172B45] focus:outline-none focus:ring-2 focus:ring-[#159B83]/25 focus:border-[#159B83]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#172B45] focus:outline-none focus:ring-2 focus:ring-[#159B83]/25 focus:border-[#159B83]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#172B45] focus:outline-none focus:ring-2 focus:ring-[#159B83]/25 focus:border-[#159B83]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Specific Collaboration / Project Scope (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={customScope}
                      onChange={(e) => setCustomScope(e.target.value)}
                      placeholder="Describe deliverables, student batch size, or retainer scope..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#172B45] focus:outline-none focus:ring-2 focus:ring-[#159B83]/25 focus:border-[#159B83] resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] text-white font-extrabold text-sm shadow-md transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting MOU Request...' : 'Submit Official MOU Request'}</span>
                  </button>

                  <p className="text-[11px] text-slate-500 text-center">
                    All MOUs are governed by{' '}
                    <Link href="/guidelines" className="text-[#159B83] font-semibold hover:underline">
                      Karya Saarthi Official Policies &amp; Guidelines
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>

            {/* Right: Live Printable Official MOU Document Preview */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl border border-slate-200 bg-white p-1 flex items-center justify-center">
                    <Image
                      src="/images/karya-saarthi-official-logo.png"
                      alt="Karya Saarthi Official Emblem"
                      width={38}
                      height={38}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#172B45]">
                      Karyanex Private Limited (Karya Saarthi)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      CIN: U85500BR2026PTC085054 • Delhi, India
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172B45] hover:bg-[#159B83] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                <div className="text-center pb-3 border-b border-dashed border-slate-200">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#159B83]">
                    DRAFT MEMORANDUM OF UNDERSTANDING
                  </p>
                  <h4 className="text-lg font-extrabold text-[#172B45] mt-1">
                    {activeTrack.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Date: {todayLabel}</p>
                </div>

                <p>
                  This Memorandum of Understanding (&ldquo;MOU&rdquo;) is entered into between{' '}
                  <strong className="text-[#172B45]">
                    Karyanex Private Limited (Operating Brand: Karya Saarthi)
                  </strong>
                  , having its registered office at Gali No. 1, Uttarakhand Enclave, Burari, Delhi
                  110084, India (hereinafter referred to as <em>&ldquo;First Party&rdquo;</em>), and{' '}
                  <strong className="text-[#172B45]">
                    {orgName.trim() || '[Partner Organization / Client Name]'}
                  </strong>
                  , represented by{' '}
                  <strong className="text-[#172B45]">
                    {repName.trim() || '[Authorized Signatory]'}
                  </strong>
                  {designation.trim() ? ` (${designation.trim()})` : ''} (hereinafter referred to as{' '}
                  <em>&ldquo;Second Party&rdquo;</em>).
                </p>

                <div className="space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-[#172B45] mb-1">1. Purpose &amp; Scope of Collaboration</p>
                    <p>{customScope.trim() || activeTrack.scopeText}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-[#172B45] mb-1">
                      2. Confidentiality, NDA &amp; Intellectual Property
                    </p>
                    <p>
                      Both parties agree to maintain strict confidentiality over all shared project
                      files, datasets, student/client records, and proprietary code under mutual
                      Non-Disclosure obligations. Upon 100% payment clearance, full deliverable
                      copyright &amp; IP vests with the Second Party.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-[#172B45] mb-1">
                      3. Commercial Terms, Revisions &amp; Support
                    </p>
                    <p>
                      Standard engagements follow a 50% advance / 50% pre-delivery milestone schedule
                      with defined revisions and 6 months of post-delivery support. Physical Saarthi
                      Craft orders carry separate courier charges and 3–7 working day crafting
                      timelines.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="font-bold text-[#172B45] mb-1">
                      4. Independent Status, Validity &amp; Governing Law
                    </p>
                    <p>
                      Karya Saarthi acts as an independent service provider and is not affiliated with
                      any University or Government body. This MOU remains valid for 12 months unless
                      terminated with 15 days&apos; written notice and is governed by the laws of
                      India (Delhi jurisdiction).
                    </p>
                  </div>
                </div>

                {/* Signature Blocks */}
                <div className="grid grid-cols-2 gap-4 pt-4 mt-4 border-t border-slate-200 text-[11px]">
                  <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/70">
                    <p className="font-bold text-[#172B45]">For Karyanex Private Limited</p>
                    <p className="text-slate-500 mt-4">Authorized Signatory (Karya Saarthi)</p>
                    <p className="text-slate-400">support@karyasaarthi.com • +91 85950 25753</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/70">
                    <p className="font-bold text-[#172B45]">
                      For {orgName.trim() || 'Partner / Client'}
                    </p>
                    <p className="text-slate-500 mt-4">
                      {repName.trim() || 'Authorized Signatory'}
                      {designation.trim() ? ` — ${designation.trim()}` : ''}
                    </p>
                    <p className="text-slate-400">{email.trim() || 'Official Email & Stamp'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Quick Navigation Banner */}
          <div className="mt-10 rounded-2xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#159B83] shrink-0" />
              <p className="text-xs sm:text-sm text-slate-700">
                Already have an account? Track active projects, Client ID &amp; ₹500 Wallet inside
                your Client Dashboard.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#172B45] hover:bg-[#159B83] text-white text-xs font-bold transition-colors shrink-0"
            >
              <span>Open Client Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
