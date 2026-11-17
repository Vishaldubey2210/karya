'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

const PILLAR_CONFIG: Record<string, { title: string; subtitle: string; icon: string; accentColor: string }> = {
  campus:     { title: 'Campus Saarthi',     subtitle: 'Empowering Students',        icon: '🎓', accentColor: '#286A9B' },
  digital:    { title: 'Digital Saarthi',    subtitle: 'Content & Presence',          icon: '💻', accentColor: '#159B83' },
  calling:    { title: 'Calling Saarthi',    subtitle: 'Voice-First Outreach',         icon: '📞', accentColor: '#F2A900' },
  government: { title: 'Govt Saarthi',       subtitle: 'Public Sector Excellence',     icon: '🏛️', accentColor: '#159B83' },
  market:     { title: 'Market Saarthi',     subtitle: 'On-Ground Presence',           icon: '🗺️', accentColor: '#F2A900' },
}

/* ── Minimal Crisp Outline Icons ─────────────────────────────── */
function MailIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function LockIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function EyeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  )
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

function PhoneIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function ShieldCheckIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function LoginContent() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const pillar       = searchParams.get('pillar')

  const [showPw,  setShowPw]  = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [pending, setPending] = useState(false)

  const cfg = pillar ? PILLAR_CONFIG[pillar] : null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setPending(false)
    const fd = new FormData(e.currentTarget)
    try {
      const res  = await fetch('/api/auth/login', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email:    fd.get('email'),
          password: fd.get('password'),
          remember: fd.get('remember') === 'on',
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        if (data.pending) { setPending(true) }
        else              { setError(data.error || 'Login failed') }
        setLoading(false)
        return
      }
      const role = data.user?.role
      if (['super_admin', 'board_member', 'admin', 'pillar_member'].includes(role)) {
        setError('Internal staff must use the Staff Portal.')
        await fetch('/api/auth/logout', { method: 'POST' })
        setLoading(false)
        return
      }
      if (['customer', 'vendor'].includes(role) && pillar) {
        setError('This portal is for Saarthi members. Use the main login.')
        await fetch('/api/auth/logout', { method: 'POST' })
        setLoading(false)
        return
      }
      if (['campus', 'digital', 'calling', 'government', 'market'].includes(role) && role !== pillar) {
        setError(`Please log in through the ${role.charAt(0).toUpperCase() + role.slice(1)} Saarthi portal.`)
        await fetch('/api/auth/logout', { method: 'POST' })
        setLoading(false)
        return
      }
      if (role === 'vendor') {
        router.push(data.user?.is_approved ? '/vendor' : '/vendor-apply')
      } else {
        router.push('/dashboard')
      }
    } catch {
      setError('Something went wrong.')
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row items-stretch text-[#1E293B]"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Left Showcase Panel (Premium Corporate Light Theme + Signature Dots) ── */}
      <div className="order-2 lg:order-1 lg:w-[55%] xl:w-[57%] bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0F9F7] relative overflow-hidden flex flex-col justify-between p-6 pb-24 sm:p-10 sm:pb-24 lg:pb-10 xl:p-14 border-t lg:border-t-0 lg:border-r border-slate-200/90">
        {/* Signature Subtle Brand Dot-Dot Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.14,
          }}
        />
        {/* Soft Atmospheric Brand Glows (Subtle Blue & Teal) */}
        <div
          aria-hidden="true"
          className="absolute -top-28 -left-28 w-[460px] h-[460px] bg-gradient-to-br from-[#286A9B]/10 via-[#159B83]/8 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -right-24 w-[420px] h-[420px] bg-gradient-to-tl from-[#159B83]/10 via-[#F2A900]/8 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        {/* Top Bar: Brand Identity & Refined Outline Actions (Desktop) */}
        <div className="relative z-10 hidden lg:flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-3 group" aria-label="Karya Saarthi Homepage">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 p-1.5 flex items-center justify-center shadow-[0_2px_8px_rgba(23,43,69,0.06)] group-hover:border-[#159B83]/40 group-hover:scale-105 transition-all">
              <Image
                src="/images/karyasaarthi.png"
                alt="Karya Saarthi"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-[#172B45] leading-tight">
                Karya Saarthi
              </span>
              <span className="text-[11px] text-[#64748B] font-medium tracking-wide">
                Global Project Solutions
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 px-3.5 rounded-xl text-xs font-semibold text-[#172B45] hover:text-[#159B83] bg-white hover:bg-teal-50/50 border border-slate-200/90 hover:border-[#159B83]/40 shadow-[0_1px_2px_rgba(23,43,69,0.04)] transition-all hover:-translate-x-0.5"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Website</span>
            </Link>
            <Link
              href={`/signup${pillar ? `?pillar=${pillar}` : ''}`}
              className="inline-flex h-9 items-center justify-center px-3.5 rounded-xl text-xs font-bold text-[#159B83] hover:text-white bg-white hover:bg-[#159B83] border border-[#159B83]/45 hover:border-[#159B83] shadow-[0_1px_2px_rgba(21,155,131,0.08)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] focus-visible:ring-offset-2"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Center Content: Headline, White Workspace Preview Card & 3 Brand Stats */}
        <div className="relative z-10 my-auto py-6 lg:py-8 max-w-xl mx-auto lg:mx-0 w-full">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#159B83] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83]" />
            </span>
            <span>{cfg ? `${cfg.icon} ${cfg.title} Portal` : 'Client & Specialist Workspace'}</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl xl:text-[42px] 2xl:text-5xl font-extrabold tracking-tight text-[#172B45] leading-[1.14] mb-4"
            style={{ color: '#172B45', fontWeight: 800 }}
          >
            {cfg ? (
              cfg.title
            ) : (
              <>
                Manage Your Projects with{' '}
                <span className="text-[#159B83]" style={{ color: '#159B83' }}>
                  Complete Clarity
                </span>
                <span className="text-[#F2A900]" style={{ color: '#F2A900' }}>.</span>
              </>
            )}
          </h1>

          <p className="text-sm xl:text-[15px] text-[#64748B] leading-relaxed mb-7 font-medium max-w-lg" style={{ color: '#64748B' }}>
            {cfg ? (
              `${cfg.subtitle} - sign in to access your Saarthi dashboard.`
            ) : (
              'Sign in to track real-time milestone progress, inspect verified deliverables, and collaborate directly with vetted domain specialists.'
            )}
          </p>

          {/* Premium White Project Workspace Preview Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_10px_30px_rgba(23,43,69,0.06)] relative overflow-hidden mb-6">
            {/* Subtle Top Brand Accent Hairline */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />

            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F2A900]/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#159B83]/80" />
                <span className="ml-1.5 text-[11px] font-mono font-medium text-[#64748B]">workspace.karyasaarthi.com</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#159B83] bg-teal-50 border border-[#159B83]/25 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#159B83] animate-pulse" />
                LIVE WORKSPACE
              </span>
            </div>

            {/* Preserved Milestone Items */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2 p-2.5 sm:px-3 rounded-xl bg-[#F8FAFC] border border-slate-200/75">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-full bg-[#159B83]/12 text-[#159B83] font-bold flex items-center justify-center text-[11px] shrink-0">✓</span>
                  <span className="text-[#172B45] font-semibold truncate">1. Project Architecture &amp; Scope</span>
                </div>
                <span className="text-[11px] text-[#159B83] bg-teal-50 border border-[#159B83]/20 px-2 py-0.5 rounded-md font-bold shrink-0">Approved</span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 sm:px-3 rounded-xl bg-teal-50/55 border border-[#159B83]/30 shadow-[0_2px_8px_rgba(21,155,131,0.06)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-full bg-[#F2A900]/18 text-[#C88800] font-bold flex items-center justify-center text-[11px] shrink-0">⚡</span>
                  <span className="text-[#172B45] font-bold truncate">2. Implementation &amp; Code Quality Audit</span>
                </div>
                <span className="text-[11px] text-[#286A9B] bg-sky-50 border border-[#286A9B]/25 px-2 py-0.5 rounded-md font-bold shrink-0">In Sprint</span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 sm:px-3 rounded-xl bg-[#F8FAFC]/70 border border-slate-200/60">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-[#64748B] flex items-center justify-center shrink-0">
                    <LockIcon className="w-3 h-3" />
                  </span>
                  <span className="text-[#64748B] font-medium truncate">3. 1-on-1 Guided Walkthrough &amp; Handoff</span>
                </div>
                <span className="text-[11px] text-[#64748B] bg-slate-100 px-2 py-0.5 rounded-md font-semibold shrink-0">Scheduled</span>
              </div>
            </div>

            {/* Preserved Progress Meter */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#64748B]">Overall Deliverable Completion</span>
              <span className="font-extrabold text-[#159B83]">75% Complete</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900] rounded-full w-[75%]" />
            </div>
          </div>

          {/* 3 Elegant White Brand Statistics Cards (Navy / Gold / Teal) */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#172B45]/25 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#172B45] tracking-tight" style={{ color: '#172B45' }}>500+</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] mt-0.5">Projects Delivered</p>
            </div>
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#F2A900]/40 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#D99400] tracking-tight" style={{ color: '#D99400' }}>98.6%</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] mt-0.5">Client Rating</p>
            </div>
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#159B83]/35 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#159B83] tracking-tight" style={{ color: '#159B83' }}>100%</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] mt-0.5">NDA Protected</p>
            </div>
          </div>
        </div>

        {/* Bottom Corporate Accreditation Ribbon (Clear of bottom-left floating WhatsApp icon) */}
        <div className="relative z-10 pt-4 mt-4 lg:mt-0 lg:pl-14 border-t border-slate-200/80 text-[11px] text-[#64748B] flex flex-wrap items-center justify-between gap-2">
          <span>Entity: <strong className="text-[#172B45] font-semibold">Karyanex Private Limited</strong></span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span>CIN: <strong className="font-mono text-[#172B45] font-semibold">U85500BR2026PTC085054</strong></span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span>GSTIN: <strong className="font-mono text-[#172B45] font-semibold">10AAMCK8870B1ZN</strong></span>
        </div>
      </div>

      {/* ── Right Panel: Clean Centered White Login Form ─────────────────── */}
      <div className="order-1 lg:order-2 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-16 py-8 sm:py-12 lg:py-14 bg-white">
        <div className="max-w-[450px] w-full mx-auto">
          {/* Mobile Top Brand & Return Link */}
          <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-slate-200/90">
            <Link href="/" className="inline-flex shrink-0 items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center shadow-2xs">
                <Image src="/images/karyasaarthi.png" alt="Karya Saarthi" width={24} height={24} className="object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm text-[#172B45] leading-tight">Karya Saarthi</span>
                <span className="text-[10px] text-[#64748B] font-medium">Global Project Solutions</span>
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="inline-flex h-8 items-center px-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#172B45] hover:border-[#159B83]/40 hover:text-[#159B83] transition-colors"
              >
                ← Home
              </Link>
              <Link
                href={`/signup${pillar ? `?pillar=${pillar}` : ''}`}
                className="inline-flex h-8 items-center justify-center px-3 rounded-lg border border-[#159B83] text-[#159B83] hover:bg-[#159B83] hover:text-white text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] focus-visible:ring-offset-2"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Form Header */}
          <div className="mb-7">
            <h2
              className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#172B45] leading-tight mb-2"
              style={{ color: '#172B45', fontWeight: 800 }}
            >
              Sign in to Karya Saarthi
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed font-normal mb-4" style={{ color: '#64748B' }}>
              Welcome back! Access your projects, track progress, and collaborate with our expert team.
            </p>
            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <p className="text-xs sm:text-[13px] text-[#64748B]">
                Don&apos;t have an account?{' '}
                <Link
                  href={`/signup${pillar ? `?pillar=${pillar}` : ''}`}
                  className="text-[#159B83] hover:text-[#11826D] font-bold hover:underline underline-offset-2 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] focus-visible:ring-offset-2"
                >
                  Create one for free →
                </Link>
              </p>
              <p className="text-xs text-[#64748B]">
                Applying as a Specialist?{' '}
                <Link
                  href="/vendor-apply"
                  className="text-[#159B83] hover:text-[#11826D] hover:underline underline-offset-2 font-bold"
                >
                  Complete Expert Application →
                </Link>
              </p>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
              <span className="text-rose-600 font-bold text-sm">⚠</span>
              <p className="text-xs font-medium text-rose-700">{error}</p>
            </div>
          )}

          {/* Pending Approval Banner */}
          {pending && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
              <span className="text-amber-600 font-bold text-sm">⏳</span>
              <p className="text-xs font-medium text-amber-800">
                Your registration is pending administrator approval. You will receive an email once approved.
              </p>
            </div>
          )}

          {/* Login Form (100% Preserved Submission, Field Names & Controls) */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-[#172B45] mb-1.5"
                style={{ color: '#172B45' }}
              >
                Email Address
              </label>
              <div className="relative group">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#159B83] transition-colors pointer-events-none">
                  <MailIcon className="w-4 h-4" />
                </span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoFocus
                  placeholder="name@example.com"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-bold text-[#172B45]"
                  style={{ color: '#172B45' }}
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#159B83] hover:text-[#11826D] hover:underline underline-offset-2 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#159B83] transition-colors pointer-events-none">
                  <LockIcon className="w-4 h-4" />
                </span>
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#159B83] p-1.5 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] cursor-pointer"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  name="remember"
                  className="w-4 h-4 rounded border-slate-300 text-[#159B83] accent-[#159B83] focus:ring-[#159B83] cursor-pointer"
                />
                <span className="text-xs text-[#64748B] group-hover:text-[#172B45] font-medium transition-colors">
                  Remember me on this device
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group/submit w-full py-3.5 px-4 rounded-xl bg-[#159B83] hover:bg-[#11826D] active:bg-[#172B45] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.25)] hover:shadow-[0_8px_22px_rgba(21,155,131,0.32)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing in…</span>
                </>
              ) : (
                <>
                  <span>Sign in to Workspace</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover/submit:translate-x-0.5">→</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
              Need Direct Assistance?
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Direct Assistance Channels (Refined White + Teal Outline Buttons) */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20need%20help%20logging%20in."
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#159B83]/5 border border-[#E2E8F0] hover:border-[#159B83] text-[#172B45] text-xs font-bold flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(23,43,69,0.03)] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#159B83] shrink-0" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href="tel:+918595025753"
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#159B83]/5 border border-[#E2E8F0] hover:border-[#159B83] text-[#172B45] text-xs font-bold flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(23,43,69,0.03)] transition-all"
            >
              <PhoneIcon className="w-4 h-4 text-[#159B83] shrink-0" />
              <span>Call Solutions</span>
            </a>
          </div>

          {/* Security Footnote */}
          <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
            <ShieldCheckIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
            <span>Protected under Karya Saarthi Non-Disclosure &amp; Security Protocols.</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-teal-200 border-t-[#159B83] rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
