'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { getDepartmentRoute } from '@/lib/org'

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
      className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Existing Global Karya Saarthi Website Header (100% Reused) ── */}
      <Navbar />

      {/* ── Centered Premium Branded Login Section ────────────────────── */}
      <main
        className="flex-1 relative flex items-center justify-center px-4 sm:px-6 pb-24 sm:pb-28 overflow-x-clip"
        style={{ paddingTop: 'calc(var(--navbar-height, 152px) + 32px)' }}
      >
        {/* Signature Subtle Dotted Brand Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#159B83 1.45px, transparent 1.45px)',
            backgroundSize: '24px 24px',
            opacity: 0.12,
          }}
        />
        {/* Soft Atmospheric Brand Glows */}
        <div
          aria-hidden="true"
          className="absolute top-12 left-1/2 -translate-x-1/2 w-[680px] h-[360px] bg-gradient-to-b from-[#286A9B]/10 via-[#159B83]/8 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        {/* Centered White Login Card (Max 450px) */}
        <section
          aria-label="Karya Saarthi Sign In"
          className="relative z-10 w-full max-w-[450px] mx-auto bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_14px_40px_rgba(23,43,69,0.08)] overflow-hidden ks-login-fade-in"
        >
          {/* Subtle Brand Accent Top Hairline */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />

          <div className="px-6 py-8 sm:px-9 sm:py-9">
            {/* A. Official Karya Saarthi Logo */}
            <div className="flex justify-center mb-5 ks-login-logo-in">
              <Link
                href="/"
                aria-label="Karya Saarthi Homepage"
                className="w-16 h-16 rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_14px_rgba(23,43,69,0.07)] p-2 flex items-center justify-center hover:border-[#159B83]/40 hover:scale-[1.03] transition-all duration-200"
              >
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi Official Logo"
                  width={48}
                  height={48}
                  priority
                  className="object-contain"
                />
              </Link>
            </div>

            {/* B. Main Heading & C. Supporting Heading */}
            <div className="text-center mb-7">
              <h1
                className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#172B45] leading-tight mb-1.5"
                style={{ color: '#172B45', fontWeight: 800 }}
              >
                Welcome Back!
              </h1>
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
                <span className="text-rose-600 text-sm font-bold leading-none mt-0.5" aria-hidden="true">⚠</span>
                <p className="text-xs font-medium text-rose-700 leading-relaxed">{error}</p>
              </div>
            )}

            {/* Pending Admin Approval Alert */}
            {pending && (
              <div
                role="status"
                className="mb-5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-3 flex items-start gap-2.5"
              >
                <span className="text-amber-600 text-sm font-bold leading-none mt-0.5" aria-hidden="true">⏳</span>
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
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all"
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
                    className="w-full h-11 pl-10 pr-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#64748B] hover:text-[#159B83] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] cursor-pointer"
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
                  className="text-xs font-semibold text-[#159B83] hover:text-[#11826D] hover:underline underline-offset-2 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* G. Primary Sign In Button (Teal Green #159B83) */}
              <button
                type="submit"
                disabled={loading}
                className="group/signin w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#11826D] active:bg-[#172B45] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.25)] hover:shadow-[0_10px_24px_rgba(21,155,131,0.32)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer inline-flex items-center justify-center gap-2 mt-1"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                    <span>Signing In…</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover/signin:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            {/* H. Account Registration Section (Public Customer Signup ONLY) */}
            <div className="mt-6 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-medium text-[#64748B] mb-3">
                New to Karya Saarthi?
              </p>
              <Link
                href="/signup"
                className="group/signup w-full h-10 px-4 rounded-xl bg-white hover:bg-[#159B83]/6 border border-[#159B83]/40 hover:border-[#159B83] text-[#159B83] hover:text-[#11826D] font-bold text-xs sm:text-[13px] transition-all duration-200 inline-flex items-center justify-center gap-1.5"
              >
                <span>Create an Account</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover/signup:translate-x-0.5">→</span>
              </Link>
            </div>

            {/* I. Legal Disclaimer (Exact Existing Footer Routes) */}
            <p className="mt-6 text-[11px] leading-relaxed text-[#64748B] text-center">
              By signing in, you agree to our{' '}
              <Link
                href="/terms"
                className="font-semibold text-[#286A9B] hover:text-[#159B83] underline decoration-[#286A9B]/35 hover:decoration-[#159B83] underline-offset-2 transition-colors"
              >
                Terms of Services
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy"
                className="font-semibold text-[#286A9B] hover:text-[#159B83] underline decoration-[#286A9B]/35 hover:decoration-[#159B83] underline-offset-2 transition-colors"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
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
