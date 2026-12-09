'use client'

// Feature: 5-Second Automatic Create Account Popup Modal with Session-Only Storage Parity
import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import FestiveLogo from './FestiveLogo'
import { UiIcon } from '@/components/UiIcon'

type SignupStep = 'form' | 'otp'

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

export default function AutoSignupPopup() {
  const router = useRouter()
  const pathname = usePathname()

  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<SignupStep>('form')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [showCpw, setShowCpw] = useState(false)
  const [pwStrength, setPwStrength] = useState(0)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [countdown, setCountdown] = useState(0)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [otpDelivery, setOtpDelivery] = useState<{ emailSent?: boolean; smsSent?: boolean }>({})

  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // 1. Check whether to display popup after 5 seconds
  useEffect(() => {
    // Only in browser environment
    if (typeof window === 'undefined') return

    // Do not show on auth and portal pages
    const isExcludedRoute =
      pathname === '/signup' ||
      pathname === '/login' ||
      pathname === '/staff-login' ||
      pathname === '/forgot-password' ||
      pathname === '/saarthi-2' ||
      pathname.startsWith('/admin') ||
      pathname.startsWith('/dashboard') ||
      pathname.startsWith('/vendor') ||
      pathname.startsWith('/career')

    if (isExcludedRoute) return

    // Check if dismissed in this session
    const hasSeenInSession = sessionStorage.getItem('ks_signup_modal_seen')
    if (hasSeenInSession === '1') {
      window.dispatchEvent(new CustomEvent('ks:signup-popup-skipped'))
      return
    }

    // Verify if user is already authenticated
    let isCancelled = false
    const verifyAuthAndSchedule = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const user = await res.json()
          if (user && user.id) {
            // User is already logged in, do not show popup
            sessionStorage.setItem('ks_signup_modal_seen', '1')
            window.dispatchEvent(new CustomEvent('ks:signup-popup-skipped'))
            return
          }
        }
      } catch {
        // Fallback: continue to schedule if network error
      }

      if (isCancelled) return

      // Schedule popup after 5 seconds
      timerRef.current = setTimeout(() => {
        // Double check session before opening
        const alreadyDismissed = sessionStorage.getItem('ks_signup_modal_seen')
        if (alreadyDismissed !== '1') {
          setIsOpen(true)
        }
      }, 5000)
    }

    verifyAuthAndSchedule()

    return () => {
      isCancelled = true
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [pathname])

  // 2. Handle scroll lock when modal opens / closes
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // 3. Escape key listener to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // 4. Countdown timer for OTP
  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000)
      return () => clearTimeout(t)
    }
  }, [countdown])

  // Dismiss handler (remembers dismissal for current browser session only)
  const handleClose = () => {
    setIsOpen(false)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('ks_signup_modal_seen', '1')
      sessionStorage.setItem('ks_signup_closed_at', String(Date.now()))
      window.dispatchEvent(new CustomEvent('ks:signup-popup-closed'))
    }
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const len = e.target.value.length
    setPwStrength(len === 0 ? 0 : len < 6 ? 1 : len < 10 ? 2 : 3)
  }

  // Send OTP
  const handleSendOTP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const fd = new FormData(e.currentTarget)
    if (fd.get('password') !== fd.get('confirm_password')) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    const data: Record<string, string> = {
      fullname: fd.get('fullname') as string,
      phone: fd.get('phone') as string,
      email: fd.get('email') as string,
      password: fd.get('password') as string,
      user_type: (fd.get('user_type') as string) || 'student',
    }
    setFormData(data)

    try {
      const res = await fetch('/api/auth/send-signup-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, phone: data.phone, fullname: data.fullname }),
      })
      const result = await res.json()
      if (!res.ok) {
        setError(result.error || 'Failed to send OTP')
        setLoading(false)
        return
      }
      setOtp(['', '', '', '', '', ''])
      setOtpDelivery({ emailSent: result.emailSent, smsSent: result.smsSent })
      setStep('otp')
      setCountdown(60)
    } catch {
      setError('Something went wrong. Please try again.')
    }
    setLoading(false)
  }

  const handleOtpChange = useCallback((index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1)
    if (value && !/^\d$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 5) {
      document.getElementById(`popup-signup-otp-${index + 1}`)?.focus()
    }
  }, [otp])

  const handleOtpKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`popup-signup-otp-${index - 1}`)?.focus()
    }
  }, [otp])

  const handleOtpPaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) setOtp(pasted.split(''))
  }, [])

  // Verify OTP & Signup
  const handleVerifyAndSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpStr = otp.join('')
    if (otpStr.length !== 6) {
      setError('Please enter the complete 6-digit OTP')
      return
    }
    setLoading(true)
    setError('')
    try {
      const verifyRes = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otp: otpStr, purpose: 'signup_verification' }),
      })
      const verifyData = await verifyRes.json()
      if (!verifyRes.ok) {
        setError(verifyData.error || 'OTP verification failed')
        setLoading(false)
        return
      }

      const signupRes = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullname: formData.fullname,
          phone: formData.phone,
          email: formData.email,
          user_type: formData.user_type || 'student',
          password: formData.password,
          role: 'customer',
          department: null,
          email_verified: true,
        }),
      })
      const signupData = await signupRes.json()
      if (!signupRes.ok) {
        setError(signupData.error || 'Signup failed')
        setLoading(false)
        return
      }

      handleClose()
      if (signupData.autoLoggedIn) {
        router.push('/dashboard?welcome=1')
      } else {
        router.push('/login?registered=1')
      }
    } catch {
      setError('Something went wrong during account creation.')
    }
    setLoading(false)
  }

  // Resend OTP
  const handleResend = async () => {
    if (countdown > 0) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/send-signup-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, phone: formData.phone, fullname: formData.fullname }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error)
        setLoading(false)
        return
      }
      setOtp(['', '', '', '', '', ''])
      setOtpDelivery({ emailSent: data.emailSent, smsSent: data.smsSent })
      setCountdown(60)
    } catch {
      setError('Something went wrong')
    }
    setLoading(false)
  }

  if (!isOpen) return null

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] hover:border-[#286A9B]/45 bg-[#F8FAFC] focus:bg-white text-base sm:text-sm font-medium text-[#172B45] placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/20 transition-all duration-200'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auto-signup-title"
      className="fixed inset-0 z-[99999] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-300"
      onClick={(e) => {
        // Close on clicking backdrop
        if (e.target === e.currentTarget) {
          handleClose()
        }
      }}
    >
      <div
        className="relative w-full max-w-lg lg:max-w-5xl bg-white rounded-2xl sm:rounded-3xl shadow-[0_25px_60px_-15px_rgba(15,23,42,0.35)] border border-slate-200/90 overflow-hidden flex flex-col my-auto max-h-[90dvh] animate-in zoom-in-95 duration-200"
        style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Sticky Modal Header with Brand Logo & Close Button (Never Overlaps Form Fields) ── */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 bg-white/95 backdrop-blur-md border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2">
            <FestiveLogo size={28} showBadge={false} />
            <span className="text-[10.5px] font-bold text-[#159B83] bg-teal-50 px-2.5 py-0.5 rounded-full border border-[#159B83]/20">
              Official Portal
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Create Account popup"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#172B45] text-slate-700 hover:text-white border border-slate-200 hover:border-[#172B45] shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center cursor-pointer active:scale-95 shrink-0"
            title="Close (Esc)"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Modal Content: Clean Responsive Layout with Internal Scrolling ── */}
        <div className="flex-1 flex flex-col lg:flex-row items-stretch overflow-y-auto overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* ── Left Showcase Panel: Hidden on compact mobile to prevent cut-off, visible on lg+ ── */}
          <div className="hidden lg:flex lg:w-[48%] xl:w-[50%] bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0F9F7] relative overflow-hidden flex-col justify-between p-6 lg:p-8 xl:p-9 border-r border-slate-200/90 shrink-0">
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

            {/* Atmospheric Brand Glows */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -left-24 w-[360px] h-[360px] bg-gradient-to-br from-[#286A9B]/10 via-[#159B83]/8 to-transparent rounded-full blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-20 w-[340px] h-[340px] bg-gradient-to-tl from-[#159B83]/10 via-[#F2A900]/8 to-transparent rounded-full blur-3xl pointer-events-none"
            />

            <div className="relative z-10 max-w-lg mx-auto lg:mx-0 w-full">
              {/* Brand Logo & Name */}
              <div className="mb-4 sm:mb-5 flex items-center gap-2">
                <FestiveLogo size={36} showBadge={true} />
              </div>

              {/* Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] text-[11px] font-bold uppercase tracking-wider mb-3 sm:mb-4 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#159B83] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83]" />
                </span>
                <span>Start Your Project Journey</span>
              </div>

              <h2
                className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-[#172B45] leading-[1.15] mb-2 sm:mb-3"
                style={{ color: '#172B45', fontWeight: 800 }}
              >
                Join{' '}
                <span className="text-[#159B83]" style={{ color: '#159B83' }}>
                  Karya Saarthi
                </span>
                <span className="text-[#F2A900]" style={{ color: '#F2A900' }}>.</span>
              </h2>

              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-4 sm:mb-6 font-medium" style={{ color: '#64748B' }}>
                Thousands of students and businesses trust us. Your journey starts here.
              </p>

              {/* 4 Value & Assurance Cards */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-5 shadow-[0_8px_24px_rgba(23,43,69,0.05)] relative overflow-hidden mb-4 sm:mb-5">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {SIGNUP_BENEFITS.map((item) => (
                    <div
                      key={item.title}
                      className="p-2 sm:p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/75 flex items-start gap-2 sm:gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#159B83]/12 text-[#159B83] font-bold flex items-center justify-center text-[11px] shrink-0 mt-0.5">
                        <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#172B45] leading-snug">{item.title}</p>
                        <p className="text-[10.5px] text-[#64748B] leading-relaxed mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Metric Cards */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-3 text-center">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                  <p className="text-xs sm:text-base font-extrabold text-[#172B45] tracking-tight">500+</p>
                  <p className="text-[9.5px] sm:text-[10px] font-medium text-[#64748B] mt-0.5">Happy Clients</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                  <p className="text-xs sm:text-base font-extrabold text-[#D99400] tracking-tight">98.6%</p>
                  <p className="text-[9.5px] sm:text-[10px] font-medium text-[#64748B] mt-0.5">Client Rating</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                  <p className="text-xs sm:text-base font-extrabold text-[#159B83] tracking-tight">100%</p>
                  <p className="text-[9.5px] sm:text-[10px] font-medium text-[#64748B] mt-0.5">NDA Protected</p>
                </div>
              </div>
            </div>

            {/* Accreditation Footer */}
            <div className="relative z-10 pt-3 sm:pt-4 mt-4 sm:mt-5 border-t border-slate-200/80 text-[10px] sm:text-[10.5px] text-[#64748B] flex flex-wrap items-center justify-between gap-1 sm:gap-2">
              <span>Entity: <strong className="text-[#172B45] font-semibold">Karyanex Private Limited</strong></span>
              <span>CIN: <strong className="font-mono text-[#172B45] font-semibold">U85500BR2026PTC085054</strong></span>
            </div>
          </div>

          {/* ── Right Panel: Form Body with Clean Top Alignment (No Safe-Centering Cutoff) ── */}
          <div className="flex-1 flex flex-col justify-start px-4 sm:px-7 md:px-8 lg:px-9 py-5 sm:py-7 lg:py-8 bg-white overflow-y-auto pb-8">
            <div className="max-w-[440px] w-full mx-auto">
              {step === 'form' && (
                <>
                  {/* Form Header */}
                  <div className="mb-3.5 sm:mb-4">
                    <h3
                      id="auto-signup-title"
                      className="group/acctitle text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight leading-tight mb-1 select-none cursor-pointer"
                      style={{ fontWeight: 800 }}
                    >
                      <span className="text-[#172B45] group-hover/acctitle:text-[#159B83] transition-colors duration-300">
                        Create{' '}
                      </span>
                      <span className="relative inline-block text-[#159B83] group-hover/acctitle:text-[#F2A900] transition-all duration-300">
                        Account
                        <span className="absolute -bottom-0.5 left-0 w-0 group-hover/acctitle:w-full h-[2.5px] bg-gradient-to-r from-[#159B83] via-[#F2A900] to-[#FF6B35] rounded-full transition-all duration-300 pointer-events-none" />
                      </span>
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Fill in your details below to start your Karya Saarthi workspace.
                    </p>
                  </div>

                  {/* Error Alert */}
                  {error && (
                    <div role="alert" className="mb-3 sm:mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 sm:py-2.5 flex items-start gap-2">
                      <span className="text-rose-600 font-bold text-xs mt-0.5"><UiIcon name="alert" className="w-4 h-4 inline-block shrink-0" /></span>
                      <p className="text-xs font-medium text-rose-700 leading-relaxed">{error}</p>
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
                    className="w-full h-10 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-[#172B45] font-bold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2.5 cursor-pointer mb-2.5"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  <div className="flex items-center my-2 text-center">
                    <div className="flex-grow border-t border-slate-200" />
                    <span className="shrink-0 px-2.5 text-[10.5px] font-semibold text-[#64748B] uppercase tracking-wider">or register with details</span>
                    <div className="flex-grow border-t border-slate-200" />
                  </div>

                  {/* Form Elements */}
                  <form onSubmit={handleSendOTP} className="space-y-2.5 sm:space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                      <div>
                        <label htmlFor="popup-fullname" className="block text-xs font-bold text-[#172B45] mb-1">
                          Full Name
                        </label>
                        <input
                          id="popup-fullname"
                          type="text"
                          name="fullname"
                          placeholder="Jane Doe"
                          required
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="popup-phone" className="block text-xs font-bold text-[#172B45] mb-1">
                          Phone
                        </label>
                        <input
                          id="popup-phone"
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
                      <label htmlFor="popup-email" className="block text-xs font-bold text-[#172B45] mb-1">
                        Email
                      </label>
                      <input
                        id="popup-email"
                        type="email"
                        name="email"
                        placeholder="name@example.com"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="popup-user-type" className="block text-xs font-bold text-[#172B45] mb-1">
                        I am a…
                      </label>
                      <select
                        id="popup-user-type"
                        name="user_type"
                        required
                        defaultValue=""
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>Select type</option>
                        <option value="student_researcher">Student/Researcher</option>
                        <option value="business_owner">Business Owner</option>
                        <option value="working_professional">Working Professional</option>
                        <option value="educator">Educator</option>
                        <option value="freelancer">Freelancer</option>
                        <option value="government">Government</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                      <div>
                        <label htmlFor="popup-password" className="block text-xs font-bold text-[#172B45] mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            id="popup-password"
                            type={showPw ? 'text' : 'password'}
                            name="password"
                            placeholder="Min. 6 chars"
                            minLength={6}
                            required
                            onChange={handlePasswordChange}
                            className={`${inputClass} pr-9`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPw(v => !v)}
                            aria-label={showPw ? 'Hide password' : 'Show password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#159B83] transition-colors cursor-pointer"
                          >
                            {showPw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                          </button>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5">
                          <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: PW_STRENGTH_WIDTHS[pwStrength], backgroundColor: PW_STRENGTH_COLORS[pwStrength] }}
                            />
                          </div>
                          {pwStrength > 0 && (
                            <span className="text-[9px] font-bold" style={{ color: PW_STRENGTH_COLORS[pwStrength] }}>
                              {PW_STRENGTH_LABELS[pwStrength]}
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="popup-confirm-password" className="block text-xs font-bold text-[#172B45] mb-1">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <input
                            id="popup-confirm-password"
                            type={showCpw ? 'text' : 'password'}
                            name="confirm_password"
                            placeholder="Repeat password"
                            minLength={6}
                            required
                            className={`${inputClass} pr-9`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowCpw(v => !v)}
                            aria-label={showCpw ? 'Hide confirm password' : 'Show confirm password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#159B83] transition-colors cursor-pointer"
                          >
                            {showCpw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <label className="flex items-start gap-2 cursor-pointer pt-0.5 select-none">
                      <input
                        type="checkbox"
                        required
                        className="w-3.5 h-3.5 mt-0.5 rounded border-slate-300 text-[#159B83] accent-[#159B83] focus:ring-[#159B83] cursor-pointer shrink-0"
                      />
                      <span className="text-[11px] text-[#64748B] leading-relaxed">
                        I agree to the{' '}
                        <Link href="/terms" onClick={handleClose} className="font-semibold text-[#159B83] hover:underline">
                          Terms
                        </Link>{' '}
                        &amp;{' '}
                        <Link href="/privacypolicy" onClick={handleClose} className="font-semibold text-[#159B83] hover:underline">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="group/cta w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] active:bg-[#286A9B] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer inline-flex items-center justify-center gap-2 mt-1"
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

                  {/* Sign In Alternative */}
                  <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                    <p className="text-xs font-semibold text-[#64748B] mb-2">
                      Already have an account?
                    </p>
                    <Link
                      href="/login"
                      onClick={handleClose}
                      className="group/signin w-full h-10 px-4 rounded-xl bg-white hover:bg-[#172B45] border-2 border-[#172B45]/80 hover:border-[#172B45] text-[#172B45] hover:text-white font-bold text-xs sm:text-sm shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
                    >
                      <span>Sign In</span>
                      <span aria-hidden="true" className="transition-all duration-200 group-hover/signin:translate-x-1 group-hover/signin:text-[#F2A900]">→</span>
                    </Link>
                  </div>

                  {/* Security Footnote */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[10.5px] text-[#64748B]">
                    <ShieldCheckIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
                    <span>Protected under Karya Saarthi Non-Disclosure &amp; Security Protocols.</span>
                  </div>

                  {/* Clean Bottom Brand & Entity Attribution with ample padding */}
                  <div className="mt-3 pt-2 pb-4 text-center text-[10px] text-[#64748B] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                    <span>Entity: <strong className="text-[#172B45] font-semibold">Karyanex Private Limited</strong></span>
                    <span>•</span>
                    <span>CIN: <strong className="font-mono text-[#172B45] font-semibold">U85500BR2026PTC085054</strong></span>
                  </div>
                </>
              )}

              {step === 'otp' && (
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-[#159B83]/25 text-[#159B83] text-[11px] font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
                    <span>Step 2 of 2 • Email Verification</span>
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1 text-[#172B45]"
                    style={{ fontWeight: 800 }}
                  >
                    Verify{' '}
                    <span className="text-[#159B83]">Email</span>
                  </h3>
                  <p className="text-xs text-[#64748B] mb-3.5 sm:mb-4 leading-relaxed">
                    Enter the 6-digit verification code sent to <strong className="text-[#172B45] font-bold break-all">{formData.email}</strong>.
                  </p>

                  {error && (
                    <div role="alert" className="mb-3 sm:mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 flex items-start gap-2">
                      <span className="text-rose-600 font-bold text-xs mt-0.5"><UiIcon name="alert" className="w-4 h-4 inline-block shrink-0" /></span>
                      <p className="text-xs font-medium text-rose-700 leading-relaxed">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleVerifyAndSignup} className="space-y-3.5 sm:space-y-4">
                    <div className="flex gap-1.5 sm:gap-2.5 justify-center max-w-xs mx-auto" onPaste={handleOtpPaste}>
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          id={`popup-signup-otp-${i}`}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={1}
                          value={digit}
                          onChange={e => handleOtpChange(i, e.target.value)}
                          onKeyDown={e => handleOtpKeyDown(i, e)}
                          autoFocus={i === 0}
                          className={`w-9 sm:w-11 md:w-12 h-11 sm:h-13 text-center text-lg sm:text-xl font-extrabold rounded-xl bg-[#F8FAFC] focus:bg-white text-[#172B45] border-2 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 transition-all ${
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
                          className="font-bold text-[#159B83] hover:text-[#172B45] hover:underline cursor-pointer"
                        >
                          Resend OTP
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading || otp.join('').length !== 6}
                      className="group/verify w-full h-11 px-5 rounded-xl bg-[#159B83] hover:bg-[#172B45] active:bg-[#286A9B] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                          <span>Creating account…</span>
                        </>
                      ) : (
                        <>
                          <span>Verify &amp; Create Account</span>
                          <span aria-hidden="true" className="transition-all duration-200 group-hover/verify:translate-x-1 group-hover/verify:text-[#F2A900]">→</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => { setStep('form'); setOtp(['', '', '', '', '', '']); setError('') }}
                      className="w-full py-1 text-xs font-semibold text-[#64748B] hover:text-[#172B45] cursor-pointer"
                    >
                      ← Back to form
                    </button>
                  </form>

                  {/* Clean Bottom Brand & Entity Attribution */}
                  <div className="mt-6 pt-3 text-center text-[10px] text-[#64748B] flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-slate-100">
                    <span>Entity: <strong className="text-[#172B45] font-semibold">Karyanex Private Limited</strong></span>
                    <span>•</span>
                    <span>CIN: <strong className="font-mono text-[#172B45] font-semibold">U85500BR2026PTC085054</strong></span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
