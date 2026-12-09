'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { getDepartmentRoute } from '@/lib/org'
import { UiIcon } from '@/components/UiIcon'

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

function ArrowRightIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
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

export default function StaffLoginPage() {
  const router = useRouter()

  const [email, setEmail]               = useState('')
  const [password, setPassword]         = useState('')
  const [rememberMe, setRememberMe]     = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading]           = useState(false)
  const [error, setError]               = useState('')
  const [pending, setPending]           = useState(false)

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedEmail = email.trim()
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!password) {
      setError('Please enter your password.')
      return
    }

    setLoading(true)
    setError('')
    setPending(false)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
          remember: rememberMe,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        if (data.pending) {
          setPending(true)
        } else {
          setError(data.error || 'Invalid email address or password. Please try again.')
        }
        setLoading(false)
        return
      }

      // Role-based post-login redirection strictly enforced by backend role
      const role       = data.user?.role
      const dept       = data.user?.department
      const pillarRole = data.user?.pillar_role

      if (role === 'super_admin') {
        router.push('/admin')
      } else if (role === 'board_member') {
        router.push('/admin/board')
      } else if (role === 'pillar_member' && pillarRole) {
        router.push(`/admin/pillars/${pillarRole}`)
      } else if (role === 'admin' && data.user?.is_approved) {
        router.push(dept ? getDepartmentRoute(dept, pillarRole) : '/admin')
      } else if (role === 'admin' && !data.user?.is_approved) {
        setPending(true)
        setLoading(false)
      } else if (role === 'vendor') {
        router.push(data.user?.is_approved ? '/vendor' : '/vendor-apply')
      } else {
        // Ordinary public customer accounts ALWAYS land in the customer workspace, never Admin
        router.push('/dashboard')
      }
    } catch {
      setError('Something went wrong. Please check your connection and try again.')
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col bg-gradient-to-b from-[#F8FAFC] via-white to-[#F4F8FB] text-[#1E293B]"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Existing Global Karya Saarthi Website Header (100% Reused) ── */}
      <Navbar />

      {/* ── Centered Premium Branded Login Section ────────────────────── */}
      <main
        className="flex-1 relative flex flex-col items-center justify-center px-4 sm:px-6 pb-24 sm:pb-28 overflow-x-clip"
        style={{ paddingTop: 'calc(var(--navbar-height, 165px) + 48px)' }}
      >
        {/* Signature Subtle Dotted Brand Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.14,
          }}
        />
        {/* Soft Atmospheric Brand Glows (Blue + Teal + Minimal Gold) */}
        <div
          aria-hidden="true"
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gradient-to-b from-[#286A9B]/12 via-[#159B83]/9 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-12 right-1/4 w-[320px] h-[220px] bg-[#F2A900]/8 rounded-full blur-3xl pointer-events-none"
        />

        {/* Back to Home Page Button (Aligned cleanly above centered Login Card) */}
        <div className="relative z-10 w-full max-w-[450px] mx-auto mb-4 flex items-center justify-start">
          <Link
            href="/"
            className="group/homeback inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#159B83] text-[#172B45] hover:text-white border border-[#159B83]/40 hover:border-[#159B83] text-xs sm:text-[13px] font-bold shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:shadow-[0_6px_18px_rgba(21,155,131,0.25)] transition-all duration-200 hover:-translate-x-0.5"
          >
            <span aria-hidden="true" className="transition-transform duration-200 group-hover/homeback:-translate-x-0.5">←</span>
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Centered White Login Card (Max 450px) */}
        <section
          aria-label="Karya Saarthi Sign In"
          className="relative z-10 w-full max-w-[450px] mx-auto bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_18px_48px_rgba(23,43,69,0.09)] overflow-hidden ks-login-fade-in"
        >
          {/* Crisp 3-Tone Corporate Brand Accent Top Bar */}
          <div className="h-[4px] w-full bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />

          <div className="px-6 py-8 sm:px-9 sm:py-9">
            {/* A. Official Karya Saarthi Logo + Brand Eyebrow Pill */}
            <div className="flex flex-col items-center mb-5 ks-login-logo-in">
              <Link
                href="/"
                aria-label="Karya Saarthi Homepage"
                className="w-16 h-16 rounded-2xl dark:rounded-full bg-white border border-slate-200/90 dark:border-teal-500/40 ring-4 ring-[#159B83]/8 dark:ring-amber-400/30 shadow-[0_6px_20px_rgba(23,43,69,0.08)] p-2 flex items-center justify-center hover:border-[#159B83]/50 hover:ring-[#159B83]/18 hover:scale-[1.04] transition-all duration-200 mb-3.5 overflow-hidden"
              >
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi Official Logo"
                  width={48}
                  height={48}
                  priority
                  className="object-contain rounded-2xl dark:rounded-full"
                />
              </Link>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] text-[10.5px] font-bold uppercase tracking-[0.09em]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#159B83] opacity-70" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#159B83]" />
                </span>
                <span>Karya Saarthi Official Portal</span>
              </span>
            </div>

            {/* B. Styled Two-Tone + Gold "Welcome Back!" Heading & C. Supporting Heading */}
            <div className="text-center mb-7">
              <h1
                className="text-[28px] sm:text-[32px] font-extrabold tracking-tight leading-tight"
                style={{ fontWeight: 800 }}
              >
                <span className="text-[#172B45]" style={{ color: '#172B45' }}>
                  Welcome{' '}
                </span>
                <span className="text-[#159B83]" style={{ color: '#159B83' }}>
                  Back
                </span>
                <span className="text-[#F2A900]" style={{ color: '#F2A900' }}>
                  !
                </span>
              </h1>
              {/* Subtle Signature 3-Color Brand Accent Divider */}
              <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900] mx-auto mt-2.5 mb-2.5" />
              <p className="text-sm text-[#64748B] font-medium" style={{ color: '#64748B' }}>
                Sign in to your Karya Saarthi account
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5"
              >
                <span className="text-rose-600 text-sm font-bold leading-none mt-0.5" aria-hidden="true"><UiIcon name="alert" className="w-4 h-4 inline-block shrink-0" /></span>
                <p className="text-xs font-medium text-rose-700 leading-relaxed">{error}</p>
              </div>
            )}

            {/* Pending Admin Approval Alert */}
            {pending && (
              <div
                role="status"
                className="mb-5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-3 flex items-start gap-2.5"
              >
                <span className="text-amber-600 text-sm font-bold leading-none mt-0.5" aria-hidden="true"><UiIcon name="clock" className="w-4 h-4 inline-block shrink-0" /></span>
                <p className="text-xs font-medium text-amber-800 leading-relaxed">
                  Your account is currently pending administrator approval. You will receive an email once approved.
                </p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} noValidate className="space-y-4">
              {/* D. Email Address Field */}
              <div>
                <label
                  htmlFor="ks-login-email"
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
                    id="ks-login-email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E2E8F0] hover:border-[#286A9B]/45 bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all duration-200"
                  />
                </div>
              </div>

              {/* E. Password Field with Show/Hide Toggle */}
              <div>
                <label
                  htmlFor="ks-login-password"
                  className="block text-xs font-bold text-[#172B45] mb-1.5"
                  style={{ color: '#172B45' }}
                >
                  Password
                </label>
                <div className="relative group">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#159B83] transition-colors pointer-events-none">
                    <LockIcon className="w-4 h-4" />
                  </span>
                  <input
                    id="ks-login-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="w-full h-11 pl-10 pr-11 rounded-xl border border-[#E2E8F0] hover:border-[#286A9B]/45 bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#64748B] hover:text-[#159B83] hover:bg-teal-50/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] cursor-pointer"
                  >
                    {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* F. Remember Me & Forgot Password Row */}
              <div className="flex items-center justify-between gap-3 pt-0.5">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none group">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#159B83] accent-[#159B83] focus:ring-[#159B83] cursor-pointer"
                  />
                  <span className="text-xs font-medium text-[#64748B] group-hover:text-[#172B45] transition-colors">
                    Remember Me
                  </span>
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#159B83] hover:text-[#172B45] hover:underline underline-offset-2 transition-colors duration-200"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* G. Primary Sign In Button (Teal #159B83 → Hover Deep Navy #172B45 + Gold Arrow) */}
              <button
                type="submit"
                disabled={loading}
                className="group/signin w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] active:bg-[#286A9B] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.28)] hover:shadow-[0_10px_24px_rgba(23,43,69,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer inline-flex items-center justify-center gap-2 mt-1"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                    <span>Signing In…</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRightIcon className="w-4 h-4 transition-all duration-200 group-hover/signin:translate-x-1 group-hover/signin:text-[#F2A900]" />
                  </>
                )}
              </button>
            </form>

            {/* H. Account Registration Section (Public Customer Signup ONLY — Rich Fill Color-Change on Hover) */}
            <div className="mt-6 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-medium text-[#64748B] mb-3">
                New to Karya Saarthi?
              </p>
              <Link
                href="/signup"
                className="group/signup w-full h-11 px-4 rounded-xl bg-white hover:bg-[#159B83] active:bg-[#172B45] border-2 border-[#159B83]/50 hover:border-[#159B83] text-[#159B83] hover:text-white font-bold text-xs sm:text-[13px] shadow-[0_2px_8px_rgba(21,155,131,0.06)] hover:shadow-[0_8px_20px_rgba(21,155,131,0.26)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-1.5"
              >
                <span>Create an Account</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover/signup:translate-x-1">→</span>
              </Link>
            </div>

            {/* I. Legal Disclaimer (Links carry ?from=staff-login so Terms/Privacy show a Back to Admin Sign In button) */}
            <p className="mt-6 text-[11px] leading-relaxed text-[#64748B] text-center">
              By signing in, you agree to our{' '}
              <Link
                href="/terms?from=staff-login"
                className="font-semibold text-[#286A9B] hover:text-[#159B83] underline decoration-[#286A9B]/35 hover:decoration-[#159B83] underline-offset-2 transition-colors duration-200"
              >
                Terms of Services
              </Link>{' '}
              and{' '}
              <Link
                href="/privacypolicy?from=staff-login"
                className="font-semibold text-[#286A9B] hover:text-[#159B83] underline decoration-[#286A9B]/35 hover:decoration-[#159B83] underline-offset-2 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Subtle Enterprise Security Trust Strip Below Card */}
        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[#64748B] font-medium px-4 text-center">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheckIcon className="w-3.5 h-3.5 text-[#159B83]" />
            <span>Encrypted Authentication</span>
          </span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span>Role-Based Access Control</span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span className="text-[#172B45] font-semibold">Karyanex Private Limited</span>
        </div>
      </main>

      {/* Lightweight Entrance Animations (Respects prefers-reduced-motion) */}
      <style>{`
        @keyframes ksFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ksLogoPop {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
        .ks-login-fade-in {
          animation: ksFadeUp 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .ks-login-logo-in {
          animation: ksLogoPop 0.42s cubic-bezier(0.16, 1, 0.3, 1) 0.06s both;
        }
        @media (prefers-reduced-motion: reduce) {
          .ks-login-fade-in,
          .ks-login-logo-in {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  )
}
