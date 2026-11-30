'use client'

import Link from 'next/link'
import { useState, useEffect, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'

type SignupStep = 'form' | 'otp' | 'complete'

const PW_STRENGTH_COLORS = ['transparent', '#EF4444', '#F2A900', '#159B83']
const PW_STRENGTH_LABELS = ['', 'Weak', 'Medium', 'Strong']
const PW_STRENGTH_WIDTHS = ['0%', '33%', '66%', '100%']

const SIGNUP_BENEFITS = [
  {
    title: '500+ Happy Clients',
    desc: 'Trusted by students, founders, and enterprise teams worldwide.',
  },
  {
    title: 'Expert Assistance 24/7',
    desc: 'Direct coordination with domain specialists and project leads.',
  },
  {
    title: '100% Secure & Confidential',
    desc: 'Protected by strict NDA commitments and client-owned IP rights.',
  },
  {
    title: 'Money Back Guarantee',
    desc: 'Transparent milestone-protected delivery with zero hidden fees.',
  },
]

/* ── Minimal Crisp Outline Icons ─────────────────────────────── */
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

function ShieldCheckIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function SignupContent() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const pillar       = searchParams.get('pillar')

  const [loading,    setLoading]    = useState(false)
  const [error,      setError]      = useState('')
  const [success,    setSuccess]    = useState('')
  const [pwStrength, setPwStrength] = useState(0)
  const [showPw,     setShowPw]     = useState(false)
  const [showCpw,    setShowCpw]    = useState(false)
  const regType                     = 'customer' // Official website is strictly for customers
  const [step,       setStep]       = useState<SignupStep>('form')
  const [otp,        setOtp]        = useState(['', '', '', '', '', ''])
  const [devOtpHint, setDevOtpHint] = useState('')
  const [otpDelivery, setOtpDelivery] = useState<{ emailSent?: boolean; smsSent?: boolean }>({})
  const [countdown,  setCountdown]  = useState(0)
  const [formData,   setFormData]   = useState<Record<string, string>>({})

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000)
      return () => clearTimeout(t)
    }
  }, [countdown])

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const len = e.target.value.length
    setPwStrength(len === 0 ? 0 : len < 6 ? 1 : len < 10 ? 2 : 3)
  }

  const handleSendOTP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true); setError(''); setSuccess('')
    const fd = new FormData(e.currentTarget)
    if (fd.get('password') !== fd.get('confirm_password')) { setError('Passwords do not match'); setLoading(false); return }
    const data: Record<string, string> = {
      fullname: fd.get('fullname') as string,
      phone:    fd.get('phone')    as string,
      email:    fd.get('email')    as string,
      password: fd.get('password') as string,
      user_type:  (fd.get('user_type')  as string) || '',
      department: (fd.get('department') as string) || '',
    }
    setFormData(data)
    try {
      const res    = await fetch('/api/auth/send-signup-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.email, phone: data.phone, fullname: data.fullname }) })
      const result = await res.json()
      if (!res.ok) { setError(result.error || 'Failed to send OTP'); setLoading(false); return }
      setOtp(['', '', '', '', '', ''])
      setOtpDelivery({ emailSent: result.emailSent, smsSent: result.smsSent })
      setDevOtpHint(result.devOtp ? String(result.devOtp) : '')
      setStep('otp'); setCountdown(60)
    } catch { setError('Something went wrong.') }
    setLoading(false)
  }

  const handleOtpChange = useCallback((index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1)
    if (value && !/^\d$/.test(value)) return
    const newOtp = [...otp]; newOtp[index] = value; setOtp(newOtp)
    if (value && index < 5) { document.getElementById(`signup-otp-${index + 1}`)?.focus() }
  }, [otp])

  const handleOtpKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) document.getElementById(`signup-otp-${index - 1}`)?.focus()
  }, [otp])

  const handleOtpPaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) setOtp(pasted.split(''))
  }, [])

  const handleVerifyAndSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpStr = otp.join('')
    if (otpStr.length !== 6) { setError('Please enter the complete 6-digit OTP'); return }
    setLoading(true); setError('')
    try {
      const verifyRes  = await fetch('/api/auth/verify-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: formData.email, otp: otpStr, purpose: 'signup_verification' }) })
      const verifyData = await verifyRes.json()
      if (!verifyRes.ok) { setError(verifyData.error || 'OTP verification failed'); setLoading(false); return }
      const signupRes  = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fullname: formData.fullname, phone: formData.phone, email: formData.email, user_type: formData.user_type || null, password: formData.password, role: 'customer', department: null, email_verified: true }) })
      const signupData = await signupRes.json()
      if (!signupRes.ok) { setError(signupData.error || 'Signup failed'); setLoading(false); return }
      if (signupData.autoLoggedIn) {
        router.push('/dashboard?welcome=1')
      } else {
        router.push('/login?registered=1')
      }
    } catch { setError('Something went wrong.') }
    setLoading(false)
  }

  const handleResend = async () => {
    if (countdown > 0) return
    setLoading(true); setError('')
    try {
      const res  = await fetch('/api/auth/send-signup-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: formData.email, phone: formData.phone, fullname: formData.fullname }) })
      const data = await res.json()
      if (!res.ok) { setError(data.error); setLoading(false); return }
      setOtp(['', '', '', '', '', ''])
      setOtpDelivery({ emailSent: data.emailSent, smsSent: data.smsSent })
      setDevOtpHint(data.devOtp ? String(data.devOtp) : '')
      setCountdown(60)
    } catch { setError('Something went wrong') }
    setLoading(false)
  }

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 hover:border-[#286A9B]/45 bg-[#F8FAFC] dark:bg-slate-800/90 focus:bg-white dark:focus:bg-slate-800 text-base sm:text-sm font-medium text-[#172B45] dark:text-white placeholder:text-[#64748B]/75 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all duration-200'

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B2545] flex flex-col text-[#1E293B] dark:text-[#E2E8F0]"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Existing Global Karya Saarthi Website Header (100% Reused) ── */}
      <Navbar />

      <div
        className="flex-1 flex flex-col lg:flex-row items-stretch"
        style={{ paddingTop: 'var(--navbar-height, 148px)' }}
      >
        {/* ── Left Showcase Panel (Premium Corporate Light/Dark Theme + Signature Dots) ── */}
        <div className="ks-left-panel order-2 lg:order-1 lg:w-[54%] xl:w-[56%] bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0F9F7] dark:from-[#0b1120] dark:via-[#0b1120] dark:to-[#0b1120] dark:bg-none dark:bg-[#0b1120] dark:border-r dark:border-slate-800 relative overflow-hidden flex flex-col justify-between p-6 pb-24 sm:p-10 sm:pb-24 lg:py-10 lg:px-10 xl:px-14 border-t lg:border-t-0 lg:border-r border-slate-200/90 dark:border-slate-800">
          {/* Signature Subtle Brand Dot-Dot Pattern */}
          <div
            aria-hidden="true"
            className="ks-dot-pattern absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
              opacity: 0.14,
            }}
          />
          {/* Soft Atmospheric Brand Glows (Blue + Teal + Minimal Gold) */}
          <div
            aria-hidden="true"
            className="absolute -top-28 -left-28 w-[460px] h-[460px] bg-gradient-to-br from-[#286A9B]/10 via-[#159B83]/8 to-transparent rounded-full blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -right-24 w-[420px] h-[420px] bg-gradient-to-tl from-[#159B83]/10 via-[#F2A900]/8 to-transparent rounded-full blur-3xl pointer-events-none"
          />

          {/* Center Content: Two-Tone Heading, Benefits Card & 3 Brand Metric Cards */}
          <div className="relative z-10 my-auto py-4 lg:py-6 max-w-xl mx-auto lg:mx-0 w-full">
            {/* Back to Home Button */}
            <div className="mb-5">
              <Link
                href="/"
                className="group/homeback inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800/90 hover:bg-[#159B83] dark:hover:bg-[#159B83] text-[#172B45] dark:text-slate-100 hover:text-white border border-[#159B83]/40 dark:border-slate-700 hover:border-[#159B83] text-xs font-bold shadow-[0_2px_8px_rgba(23,43,69,0.06)] hover:shadow-[0_6px_18px_rgba(21,155,131,0.25)] transition-all duration-200 hover:-translate-x-0.5"
              >
                <span aria-hidden="true" className="transition-transform duration-200 group-hover/homeback:-translate-x-0.5">←</span>
                <span>Back to Home</span>
              </Link>
            </div>

            {/* Pulsing Teal Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50/90 dark:bg-emerald-950/70 border border-[#159B83]/25 dark:border-emerald-700/60 text-[#159B83] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#159B83] dark:bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83] dark:bg-emerald-400" />
            </span>
            <span>Start Your Project Journey</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl xl:text-[44px] 2xl:text-5xl font-extrabold tracking-tight text-[#172B45] dark:text-white leading-[1.14] mb-4"
            style={{ fontWeight: 800 }}
          >
            Build Your Vision with{' '}
            <span className="text-[#159B83] dark:text-emerald-400">
              Karya Saarthi
            </span>
            <span className="text-[#F2A900]">.</span>
          </h1>

          <p className="text-sm xl:text-[15px] text-[#64748B] dark:text-slate-300 leading-relaxed mb-7 font-medium max-w-lg">
            Thousands of students and businesses trust us. Your journey starts here.
          </p>

          {/* Premium White Value & Assurance Card */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 shadow-[0_10px_30px_rgba(23,43,69,0.06)] relative overflow-hidden mb-6">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SIGNUP_BENEFITS.map((item) => (
                <div
                  key={item.title}
                  className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/80 border border-slate-200/75 dark:border-slate-700/80 hover:border-[#159B83]/35 transition-colors flex items-start gap-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-[#159B83]/12 dark:bg-[#159B83]/25 text-[#159B83] dark:text-emerald-400 font-bold flex items-center justify-center text-[11px] shrink-0 mt-0.5">
                    ✓
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#172B45] dark:text-slate-100 leading-snug">{item.title}</p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Elegant Brand Statistics Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#172B45]/25 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#172B45] dark:text-white tracking-tight">500+</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">Happy Clients</p>
            </div>
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#F2A900]/40 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#D99400] dark:text-amber-400 tracking-tight">98.6%</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">Client Rating</p>
            </div>
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#159B83]/35 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#159B83] dark:text-emerald-400 tracking-tight">100%</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">NDA Protected</p>
            </div>
          </div>
        </div>

        {/* Bottom Corporate Accreditation Ribbon (Clear of bottom-left floating WhatsApp icon) */}
        <div className="relative z-10 pt-4 mt-4 lg:mt-0 lg:pl-14 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-[#64748B] dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
          <span>Entity: <strong className="text-[#172B45] dark:text-slate-200 font-semibold">Karyanex Private Limited</strong></span>
          <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
          <span>CIN: <strong className="font-mono text-[#172B45] dark:text-slate-200 font-semibold">U85500BR2026PTC085054</strong></span>
          <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
          <span>GSTIN: <strong className="font-mono text-[#172B45] dark:text-slate-200 font-semibold">10AAMCK8870B1ZN</strong></span>
        </div>
      </div>

      {/* ── Right Panel: Clean Centered White Signup Form ─────────────────── */}
      <div className="order-1 lg:order-2 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-14 py-8 sm:py-10 lg:py-10 bg-white dark:bg-[#0B2545] overflow-y-auto">
        <div className="max-w-[460px] w-full mx-auto">
          {step === 'form' && (
            <>
              {/* Form Header */}
              <div className="mb-5">
                <h2
                  className="ks-account-title group/acctitle text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight mb-1.5 cursor-pointer inline-block select-none"
                  style={{ fontWeight: 800 }}
                  title="Karya Saarthi • Create Account"
                >
                  <span className="ks-create-word text-[#172B45] dark:text-white group-hover/acctitle:text-[#159B83] transition-colors duration-300">
                    Create{' '}
                  </span>
                  <span className="ks-account-word relative inline-block text-[#159B83] group-hover/acctitle:text-[#F2A900] hover:!text-[#F2A900] transition-all duration-300 group-hover/acctitle:scale-105 origin-left">
                    Account
                    {/* Multi-color gradient underline that expands on cursor hover and retracts on leave */}
                    <span className="ks-account-underline absolute -bottom-0.5 left-0 w-0 group-hover/acctitle:w-full h-[2.5px] bg-gradient-to-r from-[#159B83] via-[#F2A900] to-[#FF6B35] rounded-full transition-all duration-300 pointer-events-none" />
                  </span>
                </h2>
                <p className="text-xs sm:text-[13px] text-[#64748B] dark:text-slate-400">
                  Fill in your details below to start your Karya Saarthi workspace.
                </p>
              </div>

              {/* Error Alert */}
              {error && (
                <div role="alert" className="mb-5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 px-3.5 py-3 flex items-start gap-2.5">
                  <span className="text-rose-600 dark:text-rose-400 font-bold text-sm leading-none mt-0.5">⚠</span>
                  <p className="text-xs font-medium text-rose-700 dark:text-rose-300 leading-relaxed">{error}</p>
                </div>
              )}

              {/* Continue with Google */}
              <button
                type="button"
                onClick={async () => {
                  try {
                    const { createClient } = await import('@/lib/supabase/client')
                    const supabase = createClient()
                    await supabase.auth.signInWithOAuth({
                      provider: 'google',
                      options: {
                        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
                      },
                    })
                  } catch {
                    window.location.href = '/login'
                  }
                }}
                className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-[#112D4E] hover:bg-slate-50 dark:hover:bg-[#183B6B] text-[#172B45] dark:text-[#E2E8F0] font-bold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2.5 cursor-pointer mb-3.5"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center my-3 text-center">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                <span className="shrink-0 px-3 text-[10.5px] font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">or register with details</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSendOTP} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="signup-fullname" className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="signup-fullname"
                      type="text"
                      name="fullname"
                      placeholder="e.g. Aarav Sharma"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="signup-phone" className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                      Phone
                    </label>
                    <input
                      id="signup-phone"
                      type="tel"
                      name="phone"
                      placeholder="10-digit number"
                      pattern="[0-9]{10}"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="signup-email" className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                    Email
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    required
                    className={inputClass}
                  />
                </div>

                {!pillar && (
                  <div>
                    <label htmlFor="signup-user-type" className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                      I am a…
                    </label>
                    <select
                      id="signup-user-type"
                      name="user_type"
                      required
                      defaultValue=""
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Select type</option>
                      <option value="student_researcher" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Student/Researcher</option>
                      <option value="business_owner" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Business Owner</option>
                      <option value="working_professional" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Working Professional</option>
                      <option value="educator" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Educator</option>
                      <option value="freelancer" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Freelancer</option>
                      <option value="government" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Government</option>
                      <option value="other" className="bg-white dark:bg-slate-800 text-[#172B45] dark:text-white">Other</option>
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="signup-password" className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="signup-password"
                        type={showPw ? 'text' : 'password'}
                        name="password"
                        placeholder="Min. 6 chars"
                        minLength={6}
                        required
                        onChange={handlePasswordChange}
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                        aria-label={showPw ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] dark:text-slate-400 hover:text-[#159B83] dark:hover:text-emerald-400 transition-colors cursor-pointer"
                      >
                        {showPw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: PW_STRENGTH_WIDTHS[pwStrength], backgroundColor: PW_STRENGTH_COLORS[pwStrength] }}
                        />
                      </div>
                      {pwStrength > 0 && (
                        <span className="text-[10px] font-bold" style={{ color: PW_STRENGTH_COLORS[pwStrength] }}>
                          {PW_STRENGTH_LABELS[pwStrength]}
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="signup-confirm-password" className="block text-xs font-bold text-[#172B45] dark:text-slate-200 mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="signup-confirm-password"
                        type={showCpw ? 'text' : 'password'}
                        name="confirm_password"
                        placeholder="Repeat password"
                        minLength={6}
                        required
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowCpw((v) => !v)}
                        aria-label={showCpw ? 'Hide confirm password' : 'Show confirm password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] dark:text-slate-400 hover:text-[#159B83] dark:hover:text-emerald-400 transition-colors cursor-pointer"
                      >
                        {showCpw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer pt-1 select-none">
                  <input
                    type="checkbox"
                    required
                    className="w-4 h-4 mt-0.5 rounded border-slate-300 dark:border-slate-700 text-[#159B83] accent-[#159B83] focus:ring-[#159B83] cursor-pointer shrink-0"
                  />
                  <span className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    I agree to the{' '}
                    <Link href="/terms" className="font-semibold text-[#159B83] dark:text-emerald-400 hover:text-[#172B45] dark:hover:text-white hover:underline underline-offset-2 transition-colors">
                      Terms
                    </Link>{' '}
                    &amp;{' '}
                    <Link href="/privacypolicy" className="font-semibold text-[#159B83] dark:text-emerald-400 hover:text-[#172B45] dark:hover:text-white hover:underline underline-offset-2 transition-colors">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {/* Primary CTA: Brand Teal (#159B83) → Hover Deep Navy (#172B45) + Gold Arrow */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group/cta w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] dark:hover:bg-emerald-600 active:bg-[#286A9B] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.28)] hover:shadow-[0_10px_24px_rgba(23,43,69,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer inline-flex items-center justify-center gap-2 mt-1"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                      <span>Sending OTP…</span>
                    </>
                  ) : (
                    <>
                      <span>Verify Email &amp; Continue</span>
                      <span aria-hidden="true" className="transition-all duration-200 group-hover/cta:translate-x-1 group-hover/cta:text-[#F2A900]">→</span>
                    </>
                  )}
                </button>
              </form>

              {/* ── Google Sign-Up ──────────────────────────────────────── */}
              <div className="flex items-center gap-3 mt-5 mb-4">
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
                <span className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">or</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
              </div>
              <a
                href="/api/auth/google?redirect=/dashboard"
                className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-sm font-semibold text-[#172B45] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-[#4285F4]/50 transition-all duration-200 shadow-xs cursor-pointer mb-4"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Sign up with Google (Instant)</span>
              </a>

              {/* Prominent Full-Width "Already have an account? Sign In" Big Button */}
              <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
                <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-2.5">
                  Already have an{' '}
                  <span className="ks-account-word-inline font-bold text-[#172B45] dark:text-white hover:text-[#159B83] dark:hover:text-emerald-400 transition-colors duration-200 cursor-pointer">
                    account
                  </span>
                  ?
                </p>
                <Link
                  href="/login"
                  className="group/signinbig w-full h-11 px-5 rounded-xl bg-white dark:bg-slate-800/90 hover:bg-[#172B45] dark:hover:bg-slate-700 active:bg-[#286A9B] border-2 border-[#172B45]/80 dark:border-slate-700 hover:border-[#172B45] dark:hover:border-slate-600 text-[#172B45] dark:text-slate-100 hover:text-white font-bold text-sm shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:shadow-[0_8px_20px_rgba(23,43,69,0.24)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2"
                >
                  <span>Sign In</span>
                  <span aria-hidden="true" className="transition-all duration-200 group-hover/signinbig:translate-x-1 group-hover/signinbig:text-[#F2A900]">→</span>
                </Link>
              </div>

              {/* Security Footnote */}
              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] dark:text-slate-400">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
                <span>Protected under Karya Saarthi Non-Disclosure &amp; Security Protocols.</span>
              </div>
            </>
          )}

          {step === 'otp' && (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border dark:border-emerald-700/60 border border-[#159B83]/25 text-[#159B83] text-[11px] font-bold uppercase tracking-wider mb-4 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#159B83] dark:bg-emerald-400" />
                <span>Step 2 of 2 • Email Verification</span>
              </div>
              <h2
                className="ks-otp-title group/otptitle text-2xl sm:text-[28px] font-extrabold tracking-tight mb-2 cursor-pointer inline-block select-none"
                style={{ fontWeight: 800 }}
                title="Karya Saarthi • Verify Email"
              >
                <span className="ks-verify-word text-[#172B45] dark:text-white group-hover/otptitle:text-[#159B83] transition-colors duration-300">
                  Verify{' '}
                </span>
                <span className="ks-email-word relative inline-block text-[#159B83] group-hover/otptitle:text-[#F2A900] hover:!text-[#F2A900] transition-all duration-300 group-hover/otptitle:scale-105 origin-left">
                  Email
                  <span className="ks-email-underline absolute -bottom-0.5 left-0 w-0 group-hover/otptitle:w-full h-[2.5px] bg-gradient-to-r from-[#159B83] via-[#F2A900] to-[#FF6B35] rounded-full transition-all duration-300 pointer-events-none" />
                </span>
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-300 mb-5 leading-relaxed">
                {otpDelivery.emailSent && otpDelivery.smsSent ? (
                  <>
                    Enter the 6-digit OTP sent to <strong className="text-[#172B45] dark:text-white font-bold">{formData.email}</strong> &amp; <strong className="text-[#172B45] dark:text-white font-bold">{formData.phone}</strong>.
                  </>
                ) : otpDelivery.emailSent ? (
                  <>
                    Enter the 6-digit OTP sent to your email <strong className="text-[#172B45] dark:text-white font-bold">{formData.email}</strong>.
                  </>
                ) : otpDelivery.smsSent ? (
                  <>
                    Enter the 6-digit OTP sent to your mobile <strong className="text-[#172B45] dark:text-white font-bold">{formData.phone}</strong>.
                  </>
                ) : (
                  <>
                    Enter the 6-digit verification code for <strong className="text-[#172B45] dark:text-white font-bold">{formData.email}</strong>
                    {formData.phone ? <> / <strong className="text-[#172B45] dark:text-white font-bold">{formData.phone}</strong></> : null}.
                  </>
                )}
              </p>

              <div className="mb-5 rounded-xl bg-teal-50/90 dark:bg-slate-900/90 dark:border dark:border-slate-700/80 dark:text-slate-200 border border-[#159B83]/30 p-3.5 text-xs leading-relaxed whitespace-normal flex items-start gap-2.5 shadow-2xs">
                <span className="text-[#159B83] dark:text-emerald-400 text-base font-bold shrink-0 mt-0.5">📩</span>
                <div className="min-w-0 flex-1 whitespace-normal break-words">
                  <p className="font-bold text-[#172B45] dark:text-white leading-snug mb-1">
                    Real OTP sent to your registered email
                  </p>
                  <p className="text-[11.5px] text-[#64748B] dark:text-slate-200 leading-relaxed whitespace-normal">
                    Please check the Gmail app or inbox on your phone for the 6-digit code sent to <strong className="text-[#172B45] dark:text-emerald-300 font-semibold">{formData.email}</strong>.
                  </p>
                  <p className="text-[11px] text-[#0D9488] dark:text-emerald-400/90 leading-relaxed mt-2 pt-2 border-t border-teal-200/60 dark:border-slate-800 whitespace-normal">
                    💡 <strong>Quick Step:</strong> Enter the 6-digit OTP code directly in the 6 boxes below. (If checking on your mobile phone, enter the code here on your computer rather than clicking the local link).
                  </p>
                </div>
              </div>

              {error && (
                <div role="alert" className="mb-5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 px-3.5 py-3 flex items-start gap-2.5">
                  <span className="text-rose-600 dark:text-rose-400 font-bold text-sm leading-none mt-0.5">⚠</span>
                  <p className="text-xs font-medium text-rose-700 dark:text-rose-300 leading-relaxed">{error}</p>
                </div>
              )}

              <form onSubmit={handleVerifyAndSignup} className="space-y-5">
                <div className="flex items-center justify-center gap-2.5 sm:gap-3 max-w-sm mx-auto" onPaste={handleOtpPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`signup-otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      onKeyDown={e => handleOtpKeyDown(i, e)}
                      autoFocus={i === 0}
                      className={`w-11 h-12 sm:w-12 sm:h-14 rounded-xl text-center text-xl font-bold border transition-all duration-200 outline-none select-all ${
                        digit
                          ? 'border-[#159B83] dark:border-emerald-500 bg-teal-50/50 dark:bg-emerald-950/30 text-[#172B45] dark:text-white shadow-xs'
                          : 'border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-[#172B45] dark:text-white hover:border-slate-400 dark:hover:border-slate-600 focus:border-[#159B83] dark:focus:border-emerald-500 focus:ring-2 focus:ring-[#159B83]/20 dark:focus:ring-emerald-500/20'
                      }`}
                    />
                  ))}
                </div>

                <div className="text-center text-xs text-[#64748B] dark:text-slate-400">
                  {countdown > 0 ? (
                    <span>Resend code in <strong className="text-[#172B45] dark:text-white font-bold">{countdown}s</strong></span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={loading}
                      className="font-bold text-[#159B83] dark:text-emerald-400 hover:text-[#172B45] dark:hover:text-white hover:underline underline-offset-2 cursor-pointer transition-colors"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || otp.join('').length !== 6}
                  className="group/verify w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] dark:hover:bg-emerald-600 active:bg-[#286A9B] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.28)] hover:shadow-[0_10px_24px_rgba(23,43,69,0.28)] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                      <span>Creating account…</span>
                    </>
                  ) : (
                    <>
                      <span>Verify &amp; Create </span>
                      <span className="transition-colors duration-200 group-hover/verify:text-[#F2A900]">Account</span>
                      <span aria-hidden="true" className="transition-all duration-200 group-hover/verify:translate-x-1 group-hover/verify:text-[#F2A900]">→</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => { setStep('form'); setOtp(['', '', '', '', '', '']); setError('') }}
                  className="w-full py-2 text-xs font-semibold text-[#64748B] dark:text-slate-400 hover:text-[#172B45] dark:hover:text-white cursor-pointer transition-colors"
                >
                  ← Back to form
                </button>
              </form>
            </div>
          )}

          {step === 'complete' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-50 dark:bg-emerald-950/70 border border-[#159B83]/25 dark:border-emerald-700/60 text-3xl flex items-center justify-center mx-auto mb-5">
                🎉
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B45] dark:text-white mb-2">You&apos;re in!</h2>
              {success && <p className="text-sm font-medium text-[#159B83] dark:text-emerald-400 mb-6">{success}</p>}
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#159B83] hover:bg-[#172B45] text-white font-bold text-sm shadow-md transition-all"
              >
                <span>Go to Sign in</span>
                <span>→</span>
              </Link>
            </div>
          )}
        </div>
      </div>
      </div>
      {/* ── Interactive Cursor Hover Color-Change Styles ─────────────────── */}
      <style>{`
        .ks-account-title {
          cursor: pointer;
          transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-create-word {
          color: #172B45;
          transition: color 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-account-word {
          color: #159B83;
          transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        /* When cursor moves over "Create Account" (कर्सर ले जाने पर) */
        .ks-account-title:hover .ks-create-word {
          color: #159B83 !important;
        }
        .ks-account-title:hover .ks-account-word,
        .ks-account-word:hover {
          color: #F2A900 !important;
          text-shadow: 0 0 16px rgba(242, 169, 0, 0.35);
          transform: translateY(-1px) scale(1.03);
        }
        .ks-account-title:hover .ks-account-underline,
        .ks-account-word:hover .ks-account-underline {
          width: 100% !important;
        }

        /* OTP Title Hover */
        .ks-otp-title:hover .ks-verify-word {
          color: #159B83 !important;
        }
        .ks-otp-title:hover .ks-email-word,
        .ks-email-word:hover {
          color: #F2A900 !important;
          text-shadow: 0 0 16px rgba(242, 169, 0, 0.35);
          transform: translateY(-1px) scale(1.03);
        }
        .ks-otp-title:hover .ks-email-underline,
        .ks-email-word:hover .ks-email-underline {
          width: 100% !important;
        }
        /* Dark Mode Overrides */
        :global(html.dark) .ks-create-word,
        :global([data-theme="dark"]) .ks-create-word,
        :global(html.dark) .ks-verify-word,
        :global([data-theme="dark"]) .ks-verify-word {
          color: #f8fafc !important;
        }
        :global(html.dark) .ks-account-title:hover .ks-create-word,
        :global([data-theme="dark"]) .ks-account-title:hover .ks-create-word,
        :global(html.dark) .ks-otp-title:hover .ks-verify-word,
        :global([data-theme="dark"]) .ks-otp-title:hover .ks-verify-word {
          color: #34d399 !important;
        }
        :global(html.dark) .ks-account-word-inline,
        :global([data-theme="dark"]) .ks-account-word-inline {
          color: #f8fafc !important;
        }
        :global(html.dark) .ks-account-word-inline:hover,
        :global([data-theme="dark"]) .ks-account-word-inline:hover {
          color: #34d399 !important;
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
      `}</style>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-teal-200 border-t-[#159B83] rounded-full animate-spin" />
        </div>
      }
    >
      <SignupContent />
    </Suspense>
  )
}
