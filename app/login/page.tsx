'use client'

// Karya Saarthi Official Portal — Enhanced Interactive & Color-Changing Responsive Login Release

import Link from 'next/link'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { UiIcon } from '@/components/UiIcon'

const PILLAR_CONFIG: Record<string, { title: string; subtitle: string; icon: string; accentColor: string }> = {
  campus:     { title: 'Campus Saarthi',     subtitle: 'Empowering Students',        icon: 'graduation', accentColor: '#286A9B' },
  digital:    { title: 'Digital Saarthi',    subtitle: 'Content & Presence',          icon: 'code', accentColor: '#159B83' },
  calling:    { title: 'Calling Saarthi',    subtitle: 'Voice-First Outreach',         icon: 'phone', accentColor: '#F2A900' },
  government: { title: 'Govt Saarthi',       subtitle: 'Public Sector Excellence',     icon: 'building', accentColor: '#159B83' },
  market:     { title: 'Market Saarthi',     subtitle: 'On-Ground Presence',           icon: 'pin', accentColor: '#F2A900' },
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

function GoogleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

function LoginContent() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const pillar       = searchParams.get('pillar')

  const [showPw,     setShowPw]     = useState(false)
  const [loading,    setLoading]    = useState(false)
  const [error,      setError]      = useState('')
  const [pending,    setPending]    = useState(false)
  const [loginMode,  setLoginMode]  = useState<'password' | 'whatsapp'>('password')

  // WhatsApp OTP state
  const [waPhone,    setWaPhone]    = useState('')
  const [waOtp,      setWaOtp]      = useState(['', '', '', '', '', ''])
  const [waStep,     setWaStep]     = useState<'phone' | 'otp'>('phone')
  const [waLoading,  setWaLoading]  = useState(false)
  const [waError,    setWaError]    = useState('')
  const [waCountdown, setWaCountdown] = useState(0)
  const [waChannel,  setWaChannel]  = useState<'whatsapp' | 'sms' | ''>('')

  // WhatsApp OTP countdown timer
  if (typeof window !== 'undefined') {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    // (Timer effect handled below)
  }

  const cfg = pillar ? PILLAR_CONFIG[pillar] : null
  const urlError = searchParams.get('error')
  const sessionExpired = searchParams.get('reason') === 'session_expired'

  const handleWaPhoneSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setWaLoading(true); setWaError('')
    try {
      const res = await fetch('/api/auth/send-whatsapp-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: waPhone, purpose: 'login_whatsapp_otp' }),
      })
      const data = await res.json()
      if (!res.ok) { setWaError(data.error || 'Failed to send OTP'); setWaLoading(false); return }
      setWaChannel(data.channel || 'whatsapp')
      setWaStep('otp')
      setWaCountdown(60)
    } catch { setWaError('Something went wrong. Please try again.') }
    setWaLoading(false)
  }

  const handleWaOtpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setWaLoading(true); setWaError('')
    const otp = waOtp.join('')
    try {
      const res = await fetch('/api/auth/verify-whatsapp-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: waPhone, otp, purpose: 'login_whatsapp_otp' }),
      })
      const data = await res.json()
      if (!res.ok) { setWaError(data.error || 'Invalid OTP'); setWaLoading(false); return }
      if (data.verified) {
        // OTP verified — now log in by phone lookup
        const loginRes = await fetch('/api/auth/login-by-phone', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone: waPhone }),
        })
        const loginData = await loginRes.json()
        if (!loginRes.ok) { setWaError(loginData.error || 'Login failed'); setWaLoading(false); return }
        router.push('/dashboard')
        return
      }
    } catch { setWaError('Something went wrong. Please try again.') }
    setWaLoading(false)
  }

  const handleResendWaOtp = async () => {
    if (waCountdown > 0) return
    setWaLoading(true); setWaError('')
    try {
      const res = await fetch('/api/auth/send-whatsapp-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: waPhone, purpose: 'login_whatsapp_otp' }),
      })
      const data = await res.json()
      if (!res.ok) { setWaError(data.error || 'Failed to resend'); setWaLoading(false); return }
      setWaCountdown(60)
      setWaOtp(['', '', '', '', '', ''])
    } catch { setWaError('Resend failed.') }
    setWaLoading(false)
  }

  const handleOtpInput = (idx: number, val: string) => {
    if (!/^\d*$/.test(val)) return
    const next = [...waOtp]
    next[idx] = val.slice(-1)
    setWaOtp(next)
    if (val && idx < 5) {
      const el = document.getElementById(`wa-otp-${idx + 1}`)
      el?.focus()
    }
  }

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !waOtp[idx] && idx > 0) {
      document.getElementById(`wa-otp-${idx - 1}`)?.focus()
    }
  }

  // Countdown timer effect
  if (waCountdown > 0) {
    setTimeout(() => setWaCountdown(c => c > 0 ? c - 1 : 0), 1000)
  }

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
      if (['super_admin', 'board_member', 'admin', 'pillar_member', 'vendor'].includes(role)) {
        setError('This portal is strictly for customers. Internal staff and specialists must use the Staff Portal.')
        await fetch('/api/auth/logout', { method: 'POST' })
        setLoading(false)
        return
      }
      if (role === 'customer' && pillar) {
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
      router.push('/dashboard')
    } catch {
      setError('Something went wrong.')
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B2545] flex flex-col text-[#1E293B] dark:text-[#E2E8F0] relative overflow-hidden"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Global Karya Saarthi Website Header ── */}
      <Navbar />

      <div
        className="flex-1 flex flex-col lg:flex-row items-stretch relative z-10"
        style={{ paddingTop: 'var(--navbar-height, 148px)' }}
      >
        {/* ── Left Showcase Panel (Interactive Color-Changing Ambient Background) ── */}
        <div className="ks-left-panel order-2 lg:order-1 lg:w-[55%] xl:w-[57%] bg-gradient-to-br from-[#F8FAFC] via-[#F1F6FB] to-[#EDFAF7] dark:from-[#0b1120] dark:via-[#0b1120] dark:to-[#0b1120] dark:bg-none dark:bg-[#0b1120] dark:border-r dark:border-slate-800 relative overflow-hidden flex flex-col justify-between p-6 pb-24 sm:p-10 sm:pb-24 lg:py-10 lg:px-10 xl:px-14 border-t lg:border-t-0 lg:border-r border-slate-200/90 dark:border-slate-800">
          {/* Signature Dot-Dot Pattern */}
          <div
            aria-hidden="true"
            className="ks-dot-pattern absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
              opacity: 0.16,
            }}
          />

          {/* Color-Shifting Ambient Glowing Orbs */}
          <div
            aria-hidden="true"
            className="ks-color-orb ks-orb-top"
          />
          <div
            aria-hidden="true"
            className="ks-color-orb ks-orb-bottom"
          />
          <div
            aria-hidden="true"
            className="ks-color-orb ks-orb-center"
          />

          {/* Center Content: Headline, Color-Changing Workspace Card & 3 Brand Stats */}
          <div className="relative z-10 my-auto py-4 lg:py-6 max-w-xl mx-auto lg:mx-0 w-full">
            {/* Eyebrow Pill with Pulsing Dual-Color Beacon */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-emerald-950/70 border border-[#159B83]/30 dark:border-emerald-700/60 text-[#159B83] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5 shadow-xs backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#159B83] dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83] dark:bg-emerald-400" />
              </span>
              <span>{cfg ? `${cfg.title} Portal` : 'Client & Specialist Workspace'}</span>
            </div>

            {/* Headline with Color-Changing Word Shimmer */}
            <h1
              className="text-3xl sm:text-4xl xl:text-[42px] 2xl:text-5xl font-extrabold tracking-tight text-[#172B45] dark:text-white leading-[1.14] mb-4"
              style={{ fontWeight: 800 }}
            >
              {cfg ? (
                cfg.title
              ) : (
                <>
                  Manage Your Projects with{' '}
                  <span className="ks-text-color-shift dark:text-emerald-400">
                    Complete Clarity
                  </span>
                  <span className="text-[#F2A900]">.</span>
                </>
              )}
            </h1>

            <p className="text-sm xl:text-[15px] text-[#64748B] dark:text-slate-300 leading-relaxed mb-7 font-medium max-w-lg">
              {cfg ? (
                `${cfg.subtitle} - sign in to access your Saarthi dashboard.`
              ) : (
                'Sign in to track real-time milestone progress, inspect verified deliverables, and collaborate directly with vetted domain specialists.'
              )}
            </p>

            {/* Premium Interactive Workspace Preview Card with Color Shift on Hover */}
            <div className="ks-workspace-card rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 dark:text-slate-200 backdrop-blur-md p-5 shadow-[0_10px_30px_rgba(23,43,69,0.06)] relative overflow-hidden mb-6 transition-all duration-300">
              {/* Dynamic Color-Shifting Accent Hairline */}
              <div className="ks-hairline-glow absolute top-0 left-0 right-0 h-[3.5px]" />

              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800 mb-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#172B45] dark:bg-slate-400 opacity-80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F2A900]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#159B83]" />
                  <span className="ml-1.5 text-[11px] font-mono font-medium text-[#64748B] dark:text-slate-400">workspace.karyasaarthi.com</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#159B83] dark:text-emerald-300 bg-teal-50 dark:bg-teal-950/70 border border-[#159B83]/25 dark:border-teal-800 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#159B83] dark:bg-emerald-400 animate-pulse" />
                  LIVE WORKSPACE
                </span>
              </div>

              {/* Interactive Milestone Items with Hover Color Morphing */}
              <div className="space-y-2.5 text-xs">
                <div className="ks-milestone-item flex items-center justify-between gap-2 p-2.5 sm:px-3 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/80 border border-slate-200/75 dark:border-slate-700 transition-all duration-200">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-[#159B83]/15 dark:bg-emerald-950/80 text-[#159B83] dark:text-emerald-400 font-bold flex items-center justify-center text-[11px] shrink-0"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span className="text-[#172B45] dark:text-slate-100 font-semibold truncate">1. Project Architecture &amp; Scope</span>
                  </div>
                  <span className="text-[11px] text-[#159B83] dark:text-emerald-300 bg-teal-50 dark:bg-teal-950/70 border border-[#159B83]/25 dark:border-teal-800 px-2 py-0.5 rounded-md font-bold shrink-0">Approved</span>
                </div>

                <div className="ks-milestone-item flex items-center justify-between gap-2 p-2.5 sm:px-3 rounded-xl bg-teal-50/60 dark:bg-teal-950/40 border border-[#159B83]/35 dark:border-teal-700/60 shadow-[0_2px_8px_rgba(21,155,131,0.06)] transition-all duration-200">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-[#F2A900]/20 text-[#C88800] dark:text-amber-400 font-bold flex items-center justify-center text-[11px] shrink-0"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span className="text-[#172B45] dark:text-slate-100 font-bold truncate">2. Implementation &amp; Code Quality Audit</span>
                  </div>
                  <span className="text-[11px] text-[#286A9B] dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border border-[#286A9B]/25 dark:border-sky-800 px-2 py-0.5 rounded-md font-bold shrink-0">In Sprint</span>
                </div>

                <div className="ks-milestone-item flex items-center justify-between gap-2 p-2.5 sm:px-3 rounded-xl bg-[#F8FAFC]/70 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 transition-all duration-200">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-700 text-[#64748B] dark:text-slate-400 flex items-center justify-center shrink-0">
                      <LockIcon className="w-3 h-3" />
                    </span>
                    <span className="text-[#64748B] dark:text-slate-400 font-medium truncate">3. 1-on-1 Guided Walkthrough &amp; Handoff</span>
                  </div>
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md font-semibold shrink-0">Scheduled</span>
                </div>
              </div>

              {/* Shimmering Animated Deliverable Progress Meter */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#64748B] dark:text-slate-400">Overall Deliverable Completion</span>
                <span className="font-extrabold text-[#159B83] dark:text-emerald-400">75% Complete</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-2 overflow-hidden relative">
                <div className="ks-progress-bar h-full rounded-full w-[75%]" />
              </div>
            </div>

            {/* 3 Interactive Brand Statistics Cards with Hover Color Changing */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
              <div className="ks-stat-card p-2.5 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_8px_rgba(23,43,69,0.04)] cursor-pointer">
                <p className="ks-stat-val text-base sm:text-lg xl:text-xl font-extrabold text-[#172B45] dark:text-white tracking-tight">500+</p>
                <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">Projects Delivered</p>
              </div>
              <div className="ks-stat-card p-2.5 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_8px_rgba(23,43,69,0.04)] cursor-pointer">
                <p className="ks-stat-val text-base sm:text-lg xl:text-xl font-extrabold text-[#D99400] dark:text-amber-400 tracking-tight">98.6%</p>
                <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">Client Rating</p>
              </div>
              <div className="ks-stat-card p-2.5 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_8px_rgba(23,43,69,0.04)] cursor-pointer">
                <p className="ks-stat-val text-base sm:text-lg xl:text-xl font-extrabold text-[#159B83] dark:text-emerald-400 tracking-tight">100%</p>
                <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">NDA Protected</p>
              </div>
            </div>
          </div>

          {/* Bottom Accreditation Ribbon */}
          <div className="relative z-10 pt-4 mt-4 lg:mt-0 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-[#64748B] dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
            <span>Entity: <strong className="text-[#172B45] dark:text-slate-200 font-semibold">Karyanex Private Limited</strong></span>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
            <span>CIN: <strong className="font-mono text-[#172B45] dark:text-slate-200 font-semibold">U85500BR2026PTC085054</strong></span>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
            <span>GSTIN: <strong className="font-mono text-[#172B45] dark:text-slate-200 font-semibold">10AAMCK8870B1ZN</strong></span>
          </div>
        </div>

        {/* ── Right Panel: Centered Enhanced Login Form Card with Color Changing Effects ── */}
        <div className="order-1 lg:order-2 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-16 py-8 sm:py-10 lg:py-10 bg-white dark:bg-[#0B2545] relative">
          <div className="max-w-[460px] w-full mx-auto">
            {/* Quick Back to Create Account Button (Smooth Color Changing on Hover) */}
            <div className="mb-5">
              <Link
                href={`/signup${pillar ? `?pillar=${pillar}` : ''}`}
                className="ks-back-button group/back inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-250 cursor-pointer"
              >
                <span aria-hidden="true" className="transition-transform duration-250 group-hover/back:-translate-x-1">←</span>
                <span>Back to Create Account</span>
              </Link>
            </div>

            {/* Form Header with Visual Hierarchy */}
            <div className="mb-7">
              <h2
                className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#172B45] dark:text-white leading-tight mb-2"
                style={{ fontWeight: 800 }}
              >
                Sign in to <span className="ks-text-color-shift">Karya Saarthi</span>
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed font-normal mb-4">
                Welcome back! Access your projects, track progress, and collaborate with our expert team.
              </p>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs sm:text-[13px] text-[#64748B] dark:text-slate-400">
                  Don&apos;t have an account?{' '}
                  <Link
                    href={`/signup${pillar ? `?pillar=${pillar}` : ''}`}
                    className="ks-link-hover font-bold text-[#159B83] dark:text-teal-400 underline-offset-2"
                  >
                    Create one for free (₹500 Bonus) →
                  </Link>
                </p>
              </div>
            </div>

            {/* Error Banner */}
            {(error || urlError) && (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 mb-5 flex items-start gap-2.5 animate-shake">
                <span className="text-rose-600 font-bold text-sm"><UiIcon name="alert" className="w-4 h-4 inline-block shrink-0" /></span>
                <p className="text-xs font-medium text-rose-700">{error || urlError}</p>
              </div>
            )}

            {sessionExpired && (
              <div role="status" aria-live="polite" className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 mb-5">
                <p className="text-xs font-medium text-amber-900">
                  Your session expired after 1 hour of inactivity. Please sign in again.
                </p>
              </div>
            )}

            {/* Logged Out Success Confirmation Banner */}
            {searchParams.get('logged_out') === '1' && (
              <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-4 mb-5 flex items-start gap-3 shadow-md shadow-emerald-500/10 animate-in fade-in duration-300">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center shrink-0 text-sm shadow-sm">
                  <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-emerald-950">
                    Logged Out Successfully
                  </h4>
                  <p className="text-[11px] sm:text-xs font-semibold text-emerald-800 mt-0.5">
                    You have been signed out securely. Please enter your credentials to log in again.
                  </p>
                </div>
              </div>
            )}

            {/* Pending Approval Banner */}
            {pending && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
                <span className="text-amber-600 font-bold text-sm"><UiIcon name="clock" className="w-4 h-4 inline-block shrink-0" /></span>
                <p className="text-xs font-medium text-amber-800">
                  Your registration is pending administrator approval. You will receive an email once approved.
                </p>
              </div>
            )}

            {/* Login Form with Interactive Focus & Color Transitions */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <span className="ks-input-icon absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-slate-400 transition-colors pointer-events-none">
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
                    className="ks-input-field w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/90 text-sm font-medium text-[#172B45] dark:text-white placeholder:text-[#64748B]/75 dark:placeholder:text-slate-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-xs font-bold text-[#172B45] dark:text-slate-200"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-[#159B83] dark:text-teal-400 hover:text-[#0B2545] dark:hover:text-teal-300 hover:underline underline-offset-2 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative group">
                  <span className="ks-input-icon absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-slate-400 transition-colors pointer-events-none">
                    <LockIcon className="w-4 h-4" />
                  </span>
                  <input
                    id="password"
                    type={showPw ? 'text' : 'password'}
                    name="password"
                    required
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="ks-input-field w-full pl-10 pr-11 py-3 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/90 text-sm font-medium text-[#172B45] dark:text-white placeholder:text-[#64748B]/75 dark:placeholder:text-slate-500 focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-slate-400 hover:text-[#159B83] dark:hover:text-teal-400 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none cursor-pointer"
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
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-[#159B83] accent-[#159B83] focus:ring-[#159B83] cursor-pointer"
                  />
                  <span className="text-xs text-[#64748B] dark:text-slate-400 group-hover:text-[#172B45] dark:group-hover:text-slate-200 font-medium transition-colors">
                    Remember me on this device
                  </span>
                </label>
              </div>

              {/* Dynamic Color-Changing Primary Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="ks-btn-color-shift w-full py-3.5 px-4 rounded-xl text-white font-bold text-sm shadow-md transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:pointer-events-none group/submit"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  <>
                    <span>Sign in to Workspace</span>
                    <span aria-hidden="true" className="transition-all duration-200 group-hover/submit:translate-x-1 group-hover/submit:text-[#F2A900]">→</span>
                  </>
                )}
              </button>
            </form>

            {/* ── Google Sign-In ─────────────────────────────────────────── */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
              <span className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">or</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            </div>

            <button
              type="button"
              onClick={async () => {
                // Use our pure server-side OAuth route — no Supabase PKCE needed
                window.location.href = '/api/auth/google?redirect=/dashboard'
              }}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-sm font-semibold text-[#172B45] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-[#4285F4]/50 transition-all duration-200 shadow-xs cursor-pointer"
            >
              <GoogleIcon className="w-5 h-5 shrink-0" />
              <span>Continue with Google</span>
            </button>

            {/* ── WhatsApp OTP Login Tab ─────────────────────────────────── */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
              <span className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">or login with WhatsApp OTP</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            </div>

            {loginMode === 'password' ? (
              <button
                type="button"
                onClick={() => { setLoginMode('whatsapp'); setWaStep('phone'); setWaError(''); setWaOtp(['','','','','','']); setWaPhone('') }}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-[#25D366]/60 bg-[#25D366]/5 dark:bg-[#25D366]/10 text-[#1a9450] dark:text-[#4ade80] font-bold text-sm hover:bg-[#25D366]/15 transition-all duration-200 cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Login with WhatsApp OTP</span>
              </button>
            ) : (
              <div className="rounded-2xl border border-[#25D366]/40 bg-white dark:bg-slate-800/90 p-5 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-sm font-bold text-[#172B45] dark:text-slate-100">WhatsApp OTP Login</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setLoginMode('password'); setWaStep('phone'); setWaError('') }}
                    className="text-xs text-slate-500 dark:text-slate-400 hover:text-[#159B83] font-medium cursor-pointer"
                  >
                    ← Password instead
                  </button>
                </div>

                {waError && (
                  <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-700 rounded-xl p-3 mb-4 flex items-start gap-2">
                    <span className="text-rose-600 font-bold text-sm"><UiIcon name="alert" className="w-4 h-4 inline-block shrink-0" /></span>
                    <p className="text-xs font-medium text-rose-700 dark:text-rose-300">{waError}</p>
                  </div>
                )}

                {waStep === 'phone' ? (
                  <form onSubmit={handleWaPhoneSubmit} className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                        WhatsApp Mobile Number
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 dark:text-slate-400 select-none">IN +91</span>
                        <input
                          type="tel"
                          value={waPhone}
                          onChange={e => setWaPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="10-digit mobile number"
                          required
                          pattern="\d{10}"
                          className="ks-input-field w-full pl-16 pr-4 py-3 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/90 text-sm font-medium text-[#172B45] dark:text-white placeholder:text-[#64748B]/75 dark:placeholder:text-slate-500 focus:outline-none transition-all"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={waLoading || waPhone.length !== 10}
                      className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {waLoading ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Sending OTP…</span></>
                      ) : (
                        <><WhatsAppIcon className="w-4 h-4" /><span>Send OTP on WhatsApp</span></>
                      )}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleWaOtpSubmit} className="space-y-4">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      OTP sent to your {waChannel === 'whatsapp' ? 'WhatsApp' : 'SMS'} (+91 {waPhone.slice(0,5)}XXXXX). Enter the 6-digit code below:
                    </p>
                    <div className="flex gap-2 justify-center">
                      {waOtp.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`wa-otp-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={e => handleOtpInput(idx, e.target.value)}
                          onKeyDown={e => handleOtpKeyDown(idx, e)}
                          className="w-10 h-12 text-center text-lg font-bold rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-[#F8FAFC] dark:bg-slate-700 text-[#172B45] dark:text-white focus:border-[#25D366] focus:outline-none transition-all"
                        />
                      ))}
                    </div>
                    <button
                      type="submit"
                      disabled={waLoading || waOtp.join('').length !== 6}
                      className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {waLoading ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Verifying…</span></>
                      ) : (
                        'Verify & Sign In'
                      )}
                    </button>
                    <div className="text-center">
                      <button
                        type="button"
                        onClick={handleResendWaOtp}
                        disabled={waCountdown > 0 || waLoading}
                        className="text-xs font-semibold text-[#159B83] dark:text-teal-400 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer hover:underline"
                      >
                        {waCountdown > 0 ? `Resend OTP in ${waCountdown}s` : 'Resend OTP'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Divider */}
            <div className="flex items-center gap-3 my-5 mt-7">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
              <span className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                Need Direct Assistance?
              </span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            </div>

            {/* Direct Assistance Channels with Smooth Color Changing Hover */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20need%20help%20logging%20in."
                target="_blank"
                rel="noopener noreferrer"
                className="ks-btn-whatsapp py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
              >
                <WhatsAppIcon className="ks-icon-wa w-4 h-4 shrink-0 transition-colors" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href="tel:+918595025753"
                className="ks-btn-call py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
              >
                <PhoneIcon className="ks-icon-call w-4 h-4 shrink-0 transition-colors" />
                <span>Call Support</span>
              </a>
            </div>

            {/* Security Footnote */}
            <div className="mt-7 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] dark:text-slate-400">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
              <span>Protected under Karya Saarthi Non-Disclosure &amp; Security Protocols.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Enhanced Color Changing Animations & Scoped CSS ─────────────────────── */}
      <style jsx global>{`
        /* 1. Animated Color-Changing Text Gradient */
        .ks-text-color-shift {
          background: linear-gradient(135deg, #159B83 0%, #172B45 35%, #286A9B 70%, #F2A900 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: ksColorFlow 8s ease infinite;
          display: inline-block;
        }

        /* 2. Color-Changing Primary Submit Button */
        .ks-btn-color-shift {
          background: linear-gradient(135deg, #172B45 0%, #159B83 45%, #286A9B 80%, #172B45 100%);
          background-size: 250% 250%;
          animation: ksColorFlow 6s ease infinite;
          box-shadow: 0 4px 14px rgba(23, 43, 69, 0.22);
          position: relative;
          overflow: hidden;
        }
        .ks-btn-color-shift:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(21, 155, 131, 0.35);
          filter: brightness(1.04);
        }
        .ks-btn-color-shift:active {
          transform: translateY(0);
        }

        /* 3. Floating Color Glow Orbs */
        .ks-color-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(65px);
          animation: ksOrbFloat 10s ease-in-out infinite alternate;
        }
        .ks-orb-top {
          top: -80px;
          left: -80px;
          width: 480px;
          height: 480px;
          background: radial-gradient(circle, rgba(21, 155, 131, 0.22) 0%, rgba(40, 106, 155, 0.12) 60%, transparent 80%);
        }
        .ks-orb-bottom {
          bottom: -100px;
          right: -80px;
          width: 460px;
          height: 460px;
          background: radial-gradient(circle, rgba(242, 169, 0, 0.16) 0%, rgba(21, 155, 131, 0.12) 50%, transparent 80%);
          animation-delay: -4s;
        }
        .ks-orb-center {
          top: 35%;
          left: 45%;
          width: 320px;
          height: 320px;
          background: radial-gradient(circle, rgba(23, 43, 69, 0.10) 0%, transparent 70%);
          animation-delay: -2s;
        }

        /* 4. Color Hairline Glow for Workspace Card */
        .ks-hairline-glow {
          background: linear-gradient(90deg, #172B45, #159B83, #F2A900, #286A9B, #172B45);
          background-size: 300% 100%;
          animation: ksHairlineScroll 5s linear infinite;
        }

        /* 5. Progress Bar Shimmer */
        .ks-progress-bar {
          background: linear-gradient(90deg, #172B45 0%, #159B83 50%, #F2A900 100%);
          background-size: 200% 100%;
          animation: ksHairlineScroll 3s linear infinite;
        }

        /* 6. Workspace Card Hover Effect */
        .ks-workspace-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(23, 43, 69, 0.09);
          border-color: #A7F3D0;
        }

        /* 7. Milestone Items Hover Effect */
        .ks-milestone-item:hover {
          transform: translateX(3px);
          border-color: #159B83;
          background-color: #FFFFFF;
        }

        /* 8. Stat Cards Hover Color Shift */
        .ks-stat-card {
          transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(23, 43, 69, 0.08);
          border-color: #159B83;
          background: linear-gradient(180deg, #FFFFFF 0%, #F0FDF9 100%);
        }
        .ks-stat-card:hover .ks-stat-val {
          transform: scale(1.05);
          transition: transform 200ms ease;
        }

        /* 9. Back Button Color Shift */
        .ks-back-button {
          background-color: #F8FAFC;
          color: #172B45;
          border: 1px solid #E2E8F0;
        }
        .ks-back-button:hover {
          background: linear-gradient(135deg, #172B45 0%, #159B83 100%);
          color: #FFFFFF;
          border-color: #159B83;
          box-shadow: 0 6px 16px rgba(21, 155, 131, 0.28);
        }

        /* 10. Input Fields Focus Effect */
        .ks-input-field:hover {
          border-color: #94A3B8;
        }
        .ks-input-field:focus {
          border-color: #159B83;
          background-color: #FFFFFF;
          box-shadow: 0 0 0 4px rgba(21, 155, 131, 0.12);
        }
        .group:focus-within .ks-input-icon {
          color: #159B83;
        }

        /* 11. WhatsApp Desk Button Color Shift */
        .ks-btn-whatsapp {
          background-color: #FFFFFF;
          color: #172B45;
          border-color: #E2E8F0;
        }
        .ks-btn-whatsapp:hover {
          background-color: #25D366;
          color: #FFFFFF;
          border-color: #25D366;
          box-shadow: 0 6px 16px rgba(37, 211, 102, 0.35);
          transform: translateY(-2px);
        }
        .ks-btn-whatsapp:hover .ks-icon-wa {
          color: #FFFFFF;
        }

        /* 12. Call Solutions Button Color Shift */
        .ks-btn-call {
          background-color: #FFFFFF;
          color: #172B45;
          border-color: #E2E8F0;
        }
        .ks-btn-call:hover {
          background-color: #172B45;
          color: #FFFFFF;
          border-color: #172B45;
          box-shadow: 0 6px 16px rgba(23, 43, 69, 0.35);
          transform: translateY(-2px);
        }
        .ks-btn-call:hover .ks-icon-call {
          color: #F2A900;
        }

        /* 13. Smooth Link Hover */
        .ks-link-hover {
          transition: all 200ms ease;
        }
        .ks-link-hover:hover {
          color: #172B45;
          text-decoration: underline;
        }

        /* Dark Mode Overrides */
        :global(html.dark) .ks-text-color-shift,
        :global([data-theme="dark"]) .ks-text-color-shift {
          background: linear-gradient(135deg, #34d399 0%, #38bdf8 50%, #fbbf24 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        :global(html.dark) .ks-workspace-card,
        :global([data-theme="dark"]) .ks-workspace-card {
          background-color: rgba(15, 23, 42, 0.95);
          border-color: #334155;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        :global(html.dark) .ks-workspace-card:hover,
        :global([data-theme="dark"]) .ks-workspace-card:hover {
          border-color: #10b981;
        }
        :global(html.dark) .ks-milestone-item:hover,
        :global([data-theme="dark"]) .ks-milestone-item:hover {
          background-color: #1e293b;
          border-color: #10b981;
        }
        :global(html.dark) .ks-stat-card,
        :global([data-theme="dark"]) .ks-stat-card {
          background-color: rgba(15, 23, 42, 0.9);
          border-color: #334155;
        }
        :global(html.dark) .ks-stat-card:hover,
        :global([data-theme="dark"]) .ks-stat-card:hover {
          background: #1e293b;
          border-color: #10b981;
        }
        :global(html.dark) .ks-back-button,
        :global([data-theme="dark"]) .ks-back-button {
          background-color: #1e293b;
          color: #f1f5f9;
          border-color: #334155;
        }
        :global(html.dark) .ks-input-field,
        :global([data-theme="dark"]) .ks-input-field {
          background-color: rgba(30, 41, 59, 0.9);
          color: #f8fafc;
          border-color: #334155;
        }
        :global(html.dark) .ks-input-field:focus,
        :global([data-theme="dark"]) .ks-input-field:focus {
          background-color: #1e293b;
          border-color: #10b981;
        }
        :global(html.dark) .ks-btn-whatsapp,
        :global([data-theme="dark"]) .ks-btn-whatsapp {
          background-color: rgba(30, 41, 59, 0.9) !important;
          color: #f1f5f9 !important;
          border-color: #334155 !important;
        }
        :global(html.dark) .ks-btn-whatsapp:hover,
        :global([data-theme="dark"]) .ks-btn-whatsapp:hover {
          background-color: #25D366 !important;
          color: #ffffff !important;
          border-color: #25D366 !important;
        }
        :global(html.dark) .ks-btn-call,
        :global([data-theme="dark"]) .ks-btn-call {
          background-color: rgba(30, 41, 59, 0.9) !important;
          color: #f1f5f9 !important;
          border-color: #334155 !important;
        }
        :global(html.dark) .ks-btn-call:hover,
        :global([data-theme="dark"]) .ks-btn-call:hover {
          background-color: #0f172a !important;
          color: #ffffff !important;
          border-color: #334155 !important;
        }
        :global(html.dark) .ks-link-hover:hover,
        :global([data-theme="dark"]) .ks-link-hover:hover {
          color: #34d399;
        }

        /* Left Showcase Panel Dark Mode (Ensures deep dark background with zero white leakage) */
        :global(html.dark) .ks-left-panel,
        :global([data-theme="dark"]) .ks-left-panel {
          background: #0b1120 !important;
          background-image: none !important;
          border-color: #1e293b !important;
        }
        :global(html.dark) .ks-dot-pattern,
        :global([data-theme="dark"]) .ks-dot-pattern {
          opacity: 0.08 !important;
        }

        /* Direct Assistance Buttons Dark Mode */
        :global(html.dark) .ks-btn-whatsapp,
        :global([data-theme="dark"]) .ks-btn-whatsapp {
          background-color: #1e293b !important;
          color: #f1f5f9 !important;
          border-color: #334155 !important;
        }
        :global(html.dark) .ks-btn-call,
        :global([data-theme="dark"]) .ks-btn-call {
          background-color: #1e293b !important;
          color: #f1f5f9 !important;
          border-color: #334155 !important;
        }

        /* Keyframe Animations */
        @keyframes ksColorFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes ksHairlineScroll {
          0% { background-position: 0% 0%; }
          100% { background-position: 300% 0%; }
        }

        @keyframes ksOrbFloat {
          0% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.08); }
          100% { transform: translateY(15px) scale(0.96); }
        }
      `}</style>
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
