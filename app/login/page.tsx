'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

const PILLAR_CONFIG: Record<string, { title: string; subtitle: string; icon: string; accentColor: string }> = {
  campus:     { title: 'Campus Saarthi',     subtitle: 'Empowering Students',        icon: '🎓', accentColor: '#818cf8' },
  digital:    { title: 'Digital Saarthi',    subtitle: 'Content & Presence',          icon: '💻', accentColor: '#a78bfa' },
  calling:    { title: 'Calling Saarthi',    subtitle: 'Voice-First Outreach',         icon: '📞', accentColor: '#f97316' },
  government: { title: 'Govt Saarthi',       subtitle: 'Public Sector Excellence',     icon: '🏛️', accentColor: '#22c55e' },
  market:     { title: 'Market Saarthi',     subtitle: 'On-Ground Presence',           icon: '🗺️', accentColor: '#fbbf24' },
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
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row items-stretch">
      {/* ── Left Showcase Panel (Rich, High-Tech & Visual) ───────────────── */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[58%] bg-slate-950 text-white relative overflow-hidden flex-col justify-between p-10 xl:p-14 border-r border-slate-800">
        {/* Ambient atmospheric radial glows */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-gradient-to-br from-teal-600/20 via-sky-600/15 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-32 w-[450px] h-[450px] bg-gradient-to-tl from-amber-500/15 via-teal-600/15 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        {/* Dot pattern background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#6366f1 1.4px, transparent 1.4px)`,
            backgroundSize: '24px 24px',
            opacity: 0.16,
          }}
        />

        {/* Top Bar: Brand & Back to Home */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5 group" aria-label="Karya Saarthi Homepage">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 p-1 flex items-center justify-center backdrop-blur-md group-hover:scale-105 transition-transform shadow-xs">
              <Image
                src="/images/karyasaarthi.png"
                alt="Karya Saarthi"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-white leading-tight">
                Karya Saarthi
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide">
                Global Project Solutions
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 px-3 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition-all hover:-translate-x-0.5"
            >
              <span>←</span>
              <span>Back to Website</span>
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-9 items-center justify-center px-3 rounded-lg text-xs font-semibold text-sky-300 hover:text-white bg-sky-400/10 hover:bg-sky-400/20 border border-sky-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Center Content: Headline & Technical Workspace Showcase Card */}
        <div className="relative z-10 my-auto py-8 max-w-xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-teal-500/40 text-teal-300 text-xs font-semibold mb-6 shadow-xs backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
            </span>
            <span>{cfg ? `${cfg.icon} ${cfg.title} Portal` : 'Client & Specialist Workspace'}</span>
          </div>

          <h1
            className="text-3xl xl:text-4xl 2xl:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mb-4"
            style={{ color: '#ffffff' }}
          >
            {cfg ? (
              cfg.title
            ) : (
              <>
                Manage Your Projects with{' '}
                <span className="bg-gradient-to-r from-teal-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                  Complete Clarity.
                </span>
              </>
            )}
          </h1>

          <p className="text-sm xl:text-base text-slate-300 leading-relaxed mb-8 font-normal" style={{ color: '#cbd5e1' }}>
            {cfg ? (
              `${cfg.subtitle} - sign in to access your Saarthi dashboard.`
            ) : (
              'Sign in to track real-time milestone progress, inspect verified deliverables, and collaborate directly with vetted domain specialists.'
            )}
          </p>

          {/* Interactive Workspace Visual Mockup (Makes the page visually attractive) */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-md p-5 shadow-2xl relative overflow-hidden mb-8">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/80 mb-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[11px] font-mono text-slate-400">workspace.karyasaarthi.com</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE WORKSPACE
              </span>
            </div>

            {/* Simulated Live Milestones */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span className="text-slate-200 font-medium">1. Project Architecture & Scope</span>
                </div>
                <span className="text-[11px] text-emerald-400 font-semibold">Approved</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-teal-950/40 border border-teal-800/60">
                <div className="flex items-center gap-2">
                  <span className="text-teal-400 font-bold animate-pulse">⚡</span>
                  <span className="text-white font-medium">2. Implementation & Code Quality Audit</span>
                </div>
                <span className="text-[11px] text-teal-300 font-semibold">In Sprint</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/50 opacity-80">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">🔒</span>
                  <span className="text-slate-400 font-medium">3. 1-on-1 Guided Walkthrough & Handoff</span>
                </div>
                <span className="text-[11px] text-slate-500">Scheduled</span>
              </div>
            </div>

            {/* Progress meter */}
            <div className="mt-4 pt-3 border-t border-slate-800/70 flex items-center justify-between text-[11px] text-slate-400">
              <span>Overall Deliverable Completion</span>
              <span className="font-bold text-teal-300">75% Complete</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-teal-500 via-teal-400 to-amber-400 rounded-full w-[75%]" />
            </div>
          </div>

          {/* 3 Quick Value Stats */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-lg xl:text-xl font-bold text-white">500+</p>
              <p className="text-[11px] text-slate-400">Projects Delivered</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-lg xl:text-xl font-bold text-amber-400">98.6%</p>
              <p className="text-[11px] text-slate-400">Client Rating</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <p className="text-lg xl:text-xl font-bold text-emerald-400">100%</p>
              <p className="text-[11px] text-slate-400">NDA Protected</p>
            </div>
          </div>
        </div>

        {/* Bottom Corporate Accreditation Ribbon */}
        <div className="relative z-10 pt-4 border-t border-slate-800/80 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
          <span>Entity: <strong>Karyanex Private Limited</strong></span>
          <span className="text-slate-600">•</span>
          <span>CIN: <strong className="font-mono text-slate-300">U85500BR2026PTC085054</strong></span>
          <span className="text-slate-600">•</span>
          <span>GSTIN: <strong className="font-mono text-slate-300">10AAMCK8870B1ZN</strong></span>
        </div>
      </div>

      {/* ── Right Panel: Form (Clean, Modern & Inviting) ─────────────────── */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-12 xl:px-16 py-10 lg:py-14 bg-white">
        <div className="max-w-md w-full mx-auto">
          {/* Mobile Top Brand & Return Link */}
          <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
            <Link href="/" className="inline-flex shrink-0 items-center gap-2">
              <Image src="/images/karyasaarthi.png" alt="Karya Saarthi" width={28} height={28} />
              <span className="font-bold text-sm text-slate-900">Karya Saarthi</span>
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/" className="text-xs font-semibold text-slate-600 hover:text-slate-900">
                ← Home
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-8 items-center justify-center px-2.5 rounded-lg border border-sky-700 text-sky-800 text-xs font-semibold hover:bg-sky-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight mb-2"
              style={{ color: '#0f172a' }}
            >
              Sign in to Karya Saarthi
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-normal" style={{ color: '#475569' }}>
              Don&apos;t have an account?{' '}
              <Link
                href={`/signup${pillar ? `?pillar=${pillar}` : ''}`}
                className="text-[#0369A1] hover:text-[#075985] font-semibold hover:underline underline-offset-2 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
              >
                Create one for free →
              </Link>
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Applying as a Specialist?{' '}
              <Link href="/vendor-apply" className="text-[#0E9E83] hover:underline font-semibold">
                Complete Expert Application →
              </Link>
            </p>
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

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
                style={{ color: '#334155' }}
              >
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  ✉️
                </span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoFocus
                  placeholder="name@example.com"
                  autoComplete="email"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-[#0E9E83] transition-all bg-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-slate-700"
                  style={{ color: '#334155' }}
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-[#0E9E83] hover:text-[#0B856E] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  🔒
                </span>
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full pl-9 pr-11 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-[#0E9E83] transition-all bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 text-sm focus:outline-none"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="remember"
                  className="w-4 h-4 rounded text-[#0E9E83] border-slate-300 focus:ring-[#0E9E83]"
                />
                <span className="text-xs text-slate-600 font-medium">Remember me on this device</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white font-bold text-sm shadow-md hover:shadow-slate-900/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing in…</span>
                </>
              ) : (
                <>
                  <span>Sign in to Workspace</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Need Direct Assistance?
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Quick Help Channels */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20need%20help%20logging%20in."
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <span className="text-[#25D366]">💬</span>
              <span>WhatsApp Desk</span>
            </a>
            <a
              href="tel:+918595025753"
              className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <span>📞</span>
              <span>Call Solutions</span>
            </a>
          </div>

          {/* Legal Footnote */}
          <p className="text-[11px] text-slate-400 text-center mt-8">
            Protected under Karya Saarthi Non-Disclosure &amp; Security Protocols.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-teal-200 border-t-[#0E9E83] rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
