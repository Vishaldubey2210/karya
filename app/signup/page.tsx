'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

type SignupStep = 'form' | 'otp' | 'complete'

const PW_STRENGTH_COLORS = ['transparent', '#ef4444', '#f59e0b', '#22c55e']
const PW_STRENGTH_WIDTHS = ['0%', '33%', '66%', '100%']

function SignupContent() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const pillar       = searchParams.get('pillar')

  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')
  const [success,   setSuccess]   = useState('')
  const [pwStrength, setPwStrength] = useState(0)
  const [regType,   setRegType]   = useState<string>(pillar || 'customer')
  const [step,      setStep]      = useState<SignupStep>('form')
  const [otp,       setOtp]       = useState(['', '', '', '', '', ''])
  const [countdown, setCountdown] = useState(0)
  const [formData,  setFormData]  = useState<Record<string, string>>({})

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
      const res    = await fetch('/api/auth/send-signup-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.email, fullname: data.fullname }) })
      const result = await res.json()
      if (!res.ok) { setError(result.error || 'Failed to send OTP'); setLoading(false); return }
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
      const res  = await fetch('/api/auth/send-signup-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: formData.email, fullname: formData.fullname }) })
      const data = await res.json()
      if (!res.ok) { setError(data.error); setLoading(false); return }
      setOtp(['', '', '', '', '', '']); setCountdown(60)
    } catch { setError('Something went wrong') }
    setLoading(false)
  }

  /* ── Shared form field style ─────────────────────────────── */
  const inputStyle: React.CSSProperties = {
    display: 'block', width: '100%', boxSizing: 'border-box',
    backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#ffffff',
    fontSize: 'var(--text-body-sm-size)', fontWeight: 'var(--text-body-sm-weight)',
    padding: '11px 14px', borderRadius: 'var(--radius-md)',
    border: '1px solid rgba(255, 255, 255, 0.12)', outline: 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    fontFamily: 'var(--font-body)',
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-canvas)', display: 'flex', alignItems: 'stretch', position: 'relative', overflow: 'hidden' }}>

      {/* Cyber Grid Background */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.45,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          pointerEvents: 'none',
        }}
      />

      {/* Ambient Aurora Mesh Glows */}
      <div
        aria-hidden="true"
        suppressHydrationWarning
        className="aurora-orb-cyan"
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: '550px',
          height: '550px',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        suppressHydrationWarning
        className="aurora-orb-magenta"
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '600px',
          height: '600px',
          pointerEvents: 'none',
        }}
      />

      {/* Left panel */}
      <div className="signup-left" style={{
        flex: 1,
        padding: '64px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        zIndex: 1,
        backdropFilter: 'blur(8px)',
      }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, textDecoration: 'none', marginBottom: 48, width: 'fit-content' }}>
          <div style={{ filter: 'drop-shadow(0 0 14px rgba(6, 182, 212, 0.5))' }}>
            <Image src="/images/karyasaarthi.png" alt="Karya Saarthi" width={32} height={32} style={{ borderRadius: 8 }} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.4px' }}>
            Karya <span className="text-color-changing-cyan">Saarthi</span>
          </span>
        </Link>

        <div className="badge-color-flow" style={{ width: 'fit-content', marginBottom: 24 }}>
          <span>✨</span>
          <span>CREATE LIFETIME ACCESS</span>
        </div>

        <h1 className="text-display-lg" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 16 }}>
          Join <span className="text-gradient-hyperdrive">Karya Saarthi</span>
        </h1>
        <p className="text-body-lg" style={{ color: 'rgba(255, 255, 255, 0.7)', maxWidth: 420, lineHeight: 1.7, marginBottom: 40 }}>
          Over 500+ students and enterprises collaborate seamlessly. Experience next-generation project delivery and specialized consulting.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { label: '500+ Happy Verified Clients', dotColor: '#06b6d4', shadow: 'rgba(6, 182, 212, 0.6)' },
            { label: 'Expert Specialists Available 24/7', dotColor: '#10b981', shadow: 'rgba(16, 185, 129, 0.6)' },
            { label: '100% Encrypted & Confidential', dotColor: '#ec4899', shadow: 'rgba(236, 72, 153, 0.6)' },
            { label: 'Milestone-Based Escrow & Guarantee', dotColor: '#f59e0b', shadow: 'rgba(245, 158, 11, 0.6)' },
          ].map(f => (
            <div
              key={f.label}
              className="glass-card"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 18px',
                borderRadius: 'var(--radius-pill)',
                width: 'fit-content',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: f.dotColor,
                  boxShadow: `0 0 10px ${f.shadow}`,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255, 255, 255, 0.85)' }}>
                {f.label}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 44, padding: '16px 20px', borderRadius: 12, border: '1px dashed rgba(236, 72, 153, 0.3)', backgroundColor: 'rgba(236, 72, 153, 0.04)', maxWidth: 420 }}>
          <p style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.75)', fontStyle: 'italic', margin: 0 }}>
            &ldquo;From ideas to execution — your digital co-pilot for academic, engineering, and enterprise workflows.&rdquo;
          </p>
        </div>
      </div>

      {/* Right panel: forms */}
      <div className="signup-right" style={{
        width: 540,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 44px',
        overflowY: 'auto',
        position: 'relative',
        zIndex: 1,
      }}>

        {step === 'form' && (
          <div className="card-colorful-border" style={{ padding: '36px 32px', borderRadius: 'var(--radius-xl)' }}>
            <div className="mobile-logo">
              <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 24 }}>
                <Image src="/images/karyasaarthi.png" alt="Karya Saarthi" width={28} height={28} style={{ borderRadius: 6 }} />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.4px' }}>
                  Karya <span className="text-color-changing-cyan">Saarthi</span>
                </span>
              </Link>
            </div>
            
            <div style={{ marginBottom: 24 }}>
              <h2 className="text-display-md" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 6 }}>
                Create <span className="text-color-changing-cyan">Account</span>
              </h2>
              <p className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.65)' }}>
                Already have an account?{' '}
                <Link href="/login" style={{ color: '#06b6d4', textDecoration: 'none', fontWeight: 600 }}>
                  Sign in here →
                </Link>
              </p>
            </div>

            {/* Account type toggle */}
            {!pillar && (
              <div style={{ display: 'flex', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-pill)', padding: 4, marginBottom: 20, gap: 4, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                {[{ key: 'customer', label: '👤 Client / Customer' }, { key: 'vendor', label: '⭐ Service Vendor' }].map(tab => (
                  <button
                    key={tab.key} type="button"
                    onClick={() => { setRegType(tab.key); setError('') }}
                    style={{
                      flex: 1, padding: '9px 0', borderRadius: 'var(--radius-pill)', border: 'none', cursor: 'pointer',
                      fontSize: 'var(--text-body-sm-size)', fontWeight: 600,
                      backgroundColor: regType === tab.key ? '#06b6d4' : 'transparent',
                      color: regType === tab.key ? '#000000' : 'rgba(255, 255, 255, 0.7)',
                      boxShadow: regType === tab.key ? '0 0 16px rgba(6, 182, 212, 0.5)' : 'none',
                      transition: 'all var(--dur-normal) var(--ease-out)',
                    }}
                  >{tab.label}</button>
                ))}
              </div>
            )}

            {!pillar && regType === 'vendor' && (
              <div style={{ backgroundColor: 'rgba(56, 189, 248, 0.08)', borderLeft: '3px solid #38bdf8', padding: '12px 14px', borderRadius: 8, marginBottom: 16 }}>
                <p className="text-body-sm" style={{ color: '#38bdf8', margin: 0 }}>
                  ✨ <strong>Vendor Onboarding:</strong> After email verification, you&apos;ll be directed to complete our streamlined 3-step application (Portfolio, Services &amp; Verifications).
                </p>
              </div>
            )}

            {error && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.35)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 16 }}>
                <p className="text-body-sm" style={{ color: '#fca5a5', margin: 0 }}>⚠ {error}</p>
              </div>
            )}

            <form onSubmit={handleSendOTP} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>Full Name</label>
                  <input type="text" name="fullname" placeholder="Jane Doe" required style={inputStyle} />
                </div>
                <div>
                  <label className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>Phone</label>
                  <input type="tel" name="phone" placeholder="10-digit number" pattern="[0-9]{10}" required style={inputStyle} />
                </div>
              </div>

              <div>
                <label className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>Email Address</label>
                <input type="email" name="email" placeholder="name@example.com" required style={inputStyle} />
              </div>

              {!pillar && regType === 'customer' && (
                <div>
                  <label className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>I am a…</label>
                  <select name="user_type" required defaultValue="" style={{ ...inputStyle, color: '#ffffff' }}>
                    <option value="" disabled style={{ backgroundColor: '#111319' }}>Select your category</option>
                    <option value="student" style={{ backgroundColor: '#111319' }}>🎓 Student</option>
                    <option value="business" style={{ backgroundColor: '#111319' }}>🏢 Business Owner</option>
                    <option value="professional" style={{ backgroundColor: '#111319' }}>💼 Professional</option>
                    <option value="freelancer" style={{ backgroundColor: '#111319' }}>🚀 Freelancer / Creator</option>
                  </select>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>Password</label>
                  <input type="password" name="password" placeholder="Min. 6 chars" minLength={6} required onChange={handlePasswordChange} style={inputStyle} />
                  <div style={{ marginTop: 6, height: 4, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      borderRadius: 2,
                      width: PW_STRENGTH_WIDTHS[pwStrength],
                      backgroundColor: PW_STRENGTH_COLORS[pwStrength],
                      boxShadow: pwStrength > 1 ? `0 0 8px ${PW_STRENGTH_COLORS[pwStrength]}` : 'none',
                      transition: 'width 300ms var(--ease-out), background-color 300ms var(--ease-out)',
                    }} />
                  </div>
                </div>
                <div>
                  <label className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>Confirm</label>
                  <input type="password" name="confirm_password" placeholder="Repeat password" minLength={6} required style={inputStyle} />
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginTop: 2 }}>
                <input type="checkbox" required style={{ accentColor: '#06b6d4', width: 14, height: 14 }} />
                <span className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                  I agree to the <Link href="/terms" style={{ color: '#06b6d4', textDecoration: 'none' }}>Terms</Link> &amp; <Link href="/privacy" style={{ color: '#06b6d4', textDecoration: 'none' }}>Privacy Policy</Link>
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="btn-neon-glow"
                style={{
                  justifyContent: 'center',
                  width: '100%',
                  marginTop: 6,
                  opacity: loading ? 0.6 : 1,
                  padding: '13px 24px',
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                {loading ? 'Sending Verification OTP…' : 'Verify Email & Continue →'}
              </button>
            </form>
          </div>
        )}

        {step === 'otp' && (
          <div className="card-colorful-border" style={{ padding: '40px 36px', borderRadius: 'var(--radius-xl)' }}>
            <h2 className="text-display-md" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 8, textAlign: 'center' }}>
              Verify <span className="text-color-changing-cyan">Email</span>
            </h2>
            <p className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: 28, textAlign: 'center' }}>
              Enter the 6-digit verification code sent to <strong style={{ color: '#06b6d4' }}>{formData.email}</strong>
            </p>

            {error && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.35)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 20 }}>
                <p className="text-body-sm" style={{ color: '#fca5a5', margin: 0 }}>⚠ {error}</p>
              </div>
            )}

            <form onSubmit={handleVerifyAndSignup} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }} onPaste={handleOtpPaste}>
                {otp.map((digit, i) => (
                  <input
                    key={i} id={`signup-otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)} onKeyDown={e => handleOtpKeyDown(i, e)} autoFocus={i === 0}
                    style={{
                      width: 48, height: 56, textAlign: 'center',
                      fontSize: 22, fontWeight: 700,
                      backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff',
                      border: `2px solid ${digit ? '#06b6d4' : 'rgba(255, 255, 255, 0.15)'}`,
                      boxShadow: digit ? '0 0 12px rgba(6, 182, 212, 0.4)' : 'none',
                      borderRadius: 'var(--radius-md)', outline: 'none',
                      transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
                    }}
                  />
                ))}
              </div>

              <div style={{ textAlign: 'center' }}>
                {countdown > 0 ? (
                  <span className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.65)' }}>
                    Resend code in <strong style={{ color: '#06b6d4' }}>{countdown}s</strong>
                  </span>
                ) : (
                  <button type="button" onClick={handleResend} disabled={loading} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#06b6d4', fontSize: 'var(--text-body-sm-size)', fontWeight: 600 }}>
                    Resend OTP Code
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || otp.join('').length !== 6}
                className="btn-neon-glow"
                style={{
                  justifyContent: 'center',
                  width: '100%',
                  opacity: (loading || otp.join('').length !== 6) ? 0.5 : 1,
                  padding: '13px 24px',
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                {loading ? 'Creating account…' : 'Verify & Launch Account →'}
              </button>

              <button
                type="button"
                onClick={() => { setStep('form'); setOtp(['', '', '', '', '', '']); setError('') }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255, 255, 255, 0.55)', fontSize: 'var(--text-body-sm-size)', textAlign: 'center' }}
              >
                ← Edit registration details
              </button>
            </form>
          </div>
        )}

        {step === 'complete' && (
          <div className="card-colorful-border" style={{ textAlign: 'center', padding: '48px 36px', borderRadius: 'var(--radius-xl)' }}>
            <p style={{ fontSize: 56, marginBottom: 20 }}>🎉</p>
            <h2 className="text-display-md" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 12 }}>
              You&apos;re <span className="text-color-changing">In!</span>
            </h2>
            {success && <p className="text-body" style={{ color: '#10b981', marginBottom: 24 }}>{success}</p>}
            <Link href="/login" className="btn-neon-glow" style={{ display: 'inline-flex', padding: '12px 32px' }}>
              Proceed to Sign In →
            </Link>
          </div>
        )}

      </div>

      <style>{`
        .mobile-logo { display: none; }
        @media (max-width: 900px) {
          .signup-left { display: none !important; }
          .signup-right { width: 100% !important; max-width: 520px; margin: 0 auto; padding: 40px 20px !important; }
          .mobile-logo { display: block; }
        }
        select option { background-color: #111319; color: #ffffff; }
      `}</style>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-canvas)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="skeleton" style={{ width: 320, height: 400, borderRadius: 'var(--radius-xl)' }} />
      </div>
    }>
      <SignupContent />
    </Suspense>
  )
}

