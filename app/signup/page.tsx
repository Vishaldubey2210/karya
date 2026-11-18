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
  const [regType,    setRegType]    = useState<string>(pillar || 'customer')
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
      const signupRes  = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fullname: formData.fullname, phone: formData.phone, email: formData.email, user_type: formData.user_type || null, password: formData.password, role: regType, department: null, email_verified: true }) })
      const signupData = await signupRes.json()
      if (!signupRes.ok) { setError(signupData.error || 'Signup failed'); setLoading(false); return }
      if (regType === 'vendor') {
        router.push('/vendor-apply')
      } else if (signupData.autoLoggedIn) {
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
    'w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] hover:border-[#286A9B]/45 bg-[#F8FAFC] focus:bg-white text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all duration-200'

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] flex flex-col text-[#1E293B]"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Existing Global Karya Saarthi Website Header (100% Reused) ── */}
      <Navbar />

      <div
        className="flex-1 flex flex-col lg:flex-row items-stretch"
        style={{ paddingTop: 'var(--navbar-height, 148px)' }}
      >
        {/* ── Left Showcase Panel (Premium Corporate Light Theme + Signature Dots) ── */}
        <div className="order-2 lg:order-1 lg:w-[54%] xl:w-[56%] bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0F9F7] relative overflow-hidden flex flex-col justify-between p-6 pb-24 sm:p-10 sm:pb-24 lg:py-10 lg:px-10 xl:px-14 border-t lg:border-t-0 lg:border-r border-slate-200/90">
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
            {/* Back to Admin Portal Button */}
            <div className="mb-5">
              <Link
                href="/staff-login"
                className="group/adminback inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-[#159B83] text-[#172B45] hover:text-white border border-[#159B83]/40 hover:border-[#159B83] text-xs font-bold shadow-[0_2px_8px_rgba(23,43,69,0.06)] hover:shadow-[0_6px_18px_rgba(21,155,131,0.25)] transition-all duration-200 hover:-translate-x-0.5"
              >
                <span aria-hidden="true" className="transition-transform duration-200 group-hover/adminback:-translate-x-0.5">←</span>
                <span>Back to Admin Portal</span>
              </Link>
            </div>

            {/* Pulsing Teal Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#159B83] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83]" />
            </span>
            <span>Start Your Project Journey</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl xl:text-[44px] 2xl:text-5xl font-extrabold tracking-tight text-[#172B45] leading-[1.14] mb-4"
            style={{ color: '#172B45', fontWeight: 800 }}
          >
            Join{' '}
            <span className="text-[#159B83]" style={{ color: '#159B83' }}>
              Karya Saarthi
            </span>
            <span className="text-[#F2A900]" style={{ color: '#F2A900' }}>.</span>
          </h1>

          <p className="text-sm xl:text-[15px] text-[#64748B] leading-relaxed mb-7 font-medium max-w-lg" style={{ color: '#64748B' }}>
            Thousands of students and businesses trust us. Your journey starts here.
          </p>

          {/* Premium White Value & Assurance Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_10px_30px_rgba(23,43,69,0.06)] relative overflow-hidden mb-6">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SIGNUP_BENEFITS.map((item) => (
                <div
                  key={item.title}
                  className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/75 hover:border-[#159B83]/35 transition-colors flex items-start gap-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-[#159B83]/12 text-[#159B83] font-bold flex items-center justify-center text-[11px] shrink-0 mt-0.5">
                    ✓
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#172B45] leading-snug">{item.title}</p>
                    <p className="text-[11px] text-[#64748B] leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Elegant White Brand Statistics Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-[0_2px_8px_rgba(23,43,69,0.04)] hover:border-[#172B45]/25 transition-colors">
              <p className="text-base sm:text-lg xl:text-xl font-extrabold text-[#172B45] tracking-tight" style={{ color: '#172B45' }}>500+</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] mt-0.5">Happy Clients</p>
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

      {/* ── Right Panel: Clean Centered White Signup Form ─────────────────── */}
      <div className="order-1 lg:order-2 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-14 py-8 sm:py-10 lg:py-10 bg-white overflow-y-auto">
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
                  <span className="ks-create-word text-[#172B45] group-hover/acctitle:text-[#159B83] transition-colors duration-300">
                    Create{' '}
                  </span>
                  <span className="ks-account-word relative inline-block text-[#159B83] group-hover/acctitle:text-[#F2A900] hover:!text-[#F2A900] transition-all duration-300 group-hover/acctitle:scale-105 origin-left">
                    Account
                    {/* Multi-color gradient underline that expands on cursor hover and retracts on leave */}
                    <span className="ks-account-underline absolute -bottom-0.5 left-0 w-0 group-hover/acctitle:w-full h-[2.5px] bg-gradient-to-r from-[#159B83] via-[#F2A900] to-[#FF6B35] rounded-full transition-all duration-300 pointer-events-none" />
                  </span>
                </h2>
                <p className="text-xs sm:text-[13px] text-[#64748B]">
                  Fill in your details below to start your Karya Saarthi workspace.
                </p>
              </div>

              {/* Account Type Toggle (Customer / Vendor) */}
              {!pillar && (
                <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] mb-5">
                  {[{ key: 'customer', label: 'Customer' }, { key: 'vendor', label: 'Vendor' }].map(tab => {
                    const active = regType === tab.key
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => { setRegType(tab.key); setError('') }}
                        className={`py-2 rounded-lg text-xs sm:text-[13px] font-bold transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-[#172B45] text-white shadow-xs'
                            : 'text-[#64748B] hover:text-[#172B45] hover:bg-white/70'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Vendor Onboarding Notice */}
              {!pillar && regType === 'vendor' && (
                <div className="mb-5 rounded-xl bg-teal-50/75 border border-[#159B83]/25 border-l-4 border-l-[#159B83] px-3.5 py-3">
                  <p className="text-xs text-[#172B45] leading-relaxed">
                    ✨ <strong className="font-bold text-[#172B45]">Vendor Onboarding:</strong> After creating and verifying your account, you&apos;ll be directed to complete our quick 3-step application (Basic Info, Work Samples &amp; Written Questions).
                  </p>
                </div>
              )}

              {/* Error Alert */}
              {error && (
                <div role="alert" className="mb-5 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5">
                  <span className="text-rose-600 font-bold text-sm leading-none mt-0.5">⚠</span>
                  <p className="text-xs font-medium text-rose-700 leading-relaxed">{error}</p>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSendOTP} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="signup-fullname" className="block text-xs font-bold text-[#172B45] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="signup-fullname"
                      type="text"
                      name="fullname"
                      placeholder="Jane Doe"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="signup-phone" className="block text-xs font-bold text-[#172B45] mb-1.5">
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
                  <label htmlFor="signup-email" className="block text-xs font-bold text-[#172B45] mb-1.5">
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

                {!pillar && regType === 'customer' && (
                  <div>
                    <label htmlFor="signup-user-type" className="block text-xs font-bold text-[#172B45] mb-1.5">
                      I am a…
                    </label>
                    <select
                      id="signup-user-type"
                      name="user_type"
                      required
                      defaultValue=""
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled>Select type</option>
                      <option value="student">Student</option>
                      <option value="business">Business Owner</option>
                      <option value="professional">Professional</option>
                      <option value="freelancer">Freelancer</option>
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="signup-password" className="block text-xs font-bold text-[#172B45] mb-1.5">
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
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#159B83] transition-colors cursor-pointer"
                      >
                        {showPw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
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
                    <label htmlFor="signup-confirm-password" className="block text-xs font-bold text-[#172B45] mb-1.5">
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
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#159B83] transition-colors cursor-pointer"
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
                    className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#159B83] accent-[#159B83] focus:ring-[#159B83] cursor-pointer shrink-0"
                  />
                  <span className="text-xs text-[#64748B] leading-relaxed">
                    I agree to the{' '}
                    <Link href="/terms" className="font-semibold text-[#159B83] hover:text-[#172B45] hover:underline underline-offset-2 transition-colors">
                      Terms
                    </Link>{' '}
                    &amp;{' '}
                    <Link href="/privacy" className="font-semibold text-[#159B83] hover:text-[#172B45] hover:underline underline-offset-2 transition-colors">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {/* Primary CTA: Brand Teal (#159B83) → Hover Deep Navy (#172B45) + Gold Arrow */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group/cta w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] active:bg-[#286A9B] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.28)] hover:shadow-[0_10px_24px_rgba(23,43,69,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer inline-flex items-center justify-center gap-2 mt-1"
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

              {/* Prominent Full-Width "Already have an account? Sign In" Big Button */}
              <div className="mt-5 pt-5 border-t border-slate-100 text-center">
                <p className="text-xs font-semibold text-[#64748B] mb-2.5">
                  Already have an{' '}
                  <span className="ks-account-word-inline font-bold text-[#172B45] hover:text-[#159B83] transition-colors duration-200 cursor-pointer">
                    account
                  </span>
                  ?
                </p>
                <Link
                  href="/login"
                  className="group/signinbig w-full h-11 px-5 rounded-xl bg-white hover:bg-[#172B45] active:bg-[#286A9B] border-2 border-[#172B45]/80 hover:border-[#172B45] text-[#172B45] hover:text-white font-bold text-sm shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:shadow-[0_8px_20px_rgba(23,43,69,0.24)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2"
                >
                  <span>Sign In</span>
                  <span aria-hidden="true" className="transition-all duration-200 group-hover/signinbig:translate-x-1 group-hover/signinbig:text-[#F2A900]">→</span>
                </Link>
              </div>

              {/* Security Footnote */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
                <span>Protected under Karya Saarthi Non-Disclosure &amp; Security Protocols.</span>
              </div>
            </>
          )}

          {step === 'otp' && (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-[#159B83]/25 text-[#159B83] text-[11px] font-bold uppercase tracking-wider mb-4">
                <span>Step 2 of 2 • Email Verification</span>
              </div>
              <h2
                className="ks-otp-title group/otptitle text-2xl sm:text-[28px] font-extrabold tracking-tight mb-2 cursor-pointer inline-block select-none"
                style={{ fontWeight: 800 }}
                title="Karya Saarthi • Verify Email"
              >
                <span className="ks-verify-word text-[#172B45] group-hover/otptitle:text-[#159B83] transition-colors duration-300">
                  Verify{' '}
                </span>
                <span className="ks-email-word relative inline-block text-[#159B83] group-hover/otptitle:text-[#F2A900] hover:!text-[#F2A900] transition-all duration-300 group-hover/otptitle:scale-105 origin-left">
                  Email
                  <span className="ks-email-underline absolute -bottom-0.5 left-0 w-0 group-hover/otptitle:w-full h-[2.5px] bg-gradient-to-r from-[#159B83] via-[#F2A900] to-[#FF6B35] rounded-full transition-all duration-300 pointer-events-none" />
                </span>
              </h2>
              <p className="text-sm text-[#64748B] mb-5 leading-relaxed">
                {otpDelivery.emailSent && otpDelivery.smsSent ? (
                  <>
                    Enter the 6-digit OTP sent to <strong className="text-[#172B45] font-bold">{formData.email}</strong> &amp; <strong className="text-[#172B45] font-bold">{formData.phone}</strong>.
                  </>
                ) : otpDelivery.emailSent ? (
                  <>
                    Enter the 6-digit OTP sent to your email <strong className="text-[#172B45] font-bold">{formData.email}</strong>.
                  </>
                ) : otpDelivery.smsSent ? (
                  <>
                    Enter the 6-digit OTP sent to your mobile <strong className="text-[#172B45] font-bold">{formData.phone}</strong>.
                  </>
                ) : (
                  <>
                    Enter the 6-digit verification code for <strong className="text-[#172B45] font-bold">{formData.email}</strong>
                    {formData.phone ? <> / <strong className="text-[#172B45] font-bold">{formData.phone}</strong></> : null}.
                  </>
                )}
              </p>

              {devOtpHint && (
                <div className="mb-5 rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-3 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-xs font-bold text-amber-950">
                      Localhost Test OTP: <strong className="font-mono text-sm text-[#172B45] tracking-widest bg-white px-2 py-0.5 rounded border border-amber-200">{devOtpHint}</strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => setOtp(devOtpHint.split('').slice(0, 6))}
                      className="text-[11px] font-bold text-white bg-[#159B83] hover:bg-[#172B45] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      Fill Code
                    </button>
                  </div>
                  <p className="text-[11px] text-amber-900/90 leading-snug">
                    SMTP email &amp; SMS keys are not set in local <code className="font-mono">.env.local</code> yet, so real Gmail/SMS isn&apos;t sent on localhost. Add <code className="font-mono">SMTP_USER</code> / <code className="font-mono">SMTP_PASS</code> &amp; SMS key for real inbox &amp; phone OTPs.
                  </p>
                </div>
              )}

              {error && (
                <div role="alert" className="mb-5 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5">
                  <span className="text-rose-600 font-bold text-sm leading-none mt-0.5">⚠</span>
                  <p className="text-xs font-medium text-rose-700 leading-relaxed">{error}</p>
                </div>
              )}

              <form onSubmit={handleVerifyAndSignup} className="space-y-5">
                <div className="flex gap-2 sm:gap-2.5 justify-center" onPaste={handleOtpPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`signup-otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      onKeyDown={e => handleOtpKeyDown(i, e)}
                      autoFocus={i === 0}
                      className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-extrabold rounded-xl bg-[#F8FAFC] focus:bg-white text-[#172B45] border-2 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 transition-all ${
                        digit ? 'border-[#159B83]' : 'border-[#E2E8F0] focus:border-[#159B83]'
                      }`}
                    />
                  ))}
                </div>

                <div className="text-center text-xs text-[#64748B]">
                  {countdown > 0 ? (
                    <span>Resend code in <strong className="text-[#172B45] font-bold">{countdown}s</strong></span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={loading}
                      className="font-bold text-[#159B83] hover:text-[#172B45] hover:underline underline-offset-2 cursor-pointer transition-colors"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || otp.join('').length !== 6}
                  className="group/verify w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] active:bg-[#286A9B] text-white font-bold text-sm shadow-[0_6px_18px_rgba(21,155,131,0.28)] hover:shadow-[0_10px_24px_rgba(23,43,69,0.28)] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none cursor-pointer inline-flex items-center justify-center gap-2"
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
                  className="w-full py-2 text-xs font-semibold text-[#64748B] hover:text-[#172B45] cursor-pointer transition-colors"
                >
                  ← Back to form
                </button>
              </form>
            </div>
          )}

          {step === 'complete' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-50 border border-[#159B83]/25 text-3xl flex items-center justify-center mx-auto mb-5">
                🎉
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B45] mb-2">You&apos;re in!</h2>
              {success && <p className="text-sm font-medium text-[#159B83] mb-6">{success}</p>}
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
