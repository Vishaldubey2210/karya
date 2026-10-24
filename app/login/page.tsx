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

      {/* Ambient Aurora Glows */}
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

      {/* ── Left panel: brand / headline ───────────────────── */}
      <div className="login-left" style={{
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
          <span>⚡</span>
          <span>SECURE ACCESS PORTAL</span>
        </div>

        {cfg ? (
          <>
            <p style={{ fontSize: 44, marginBottom: 20 }}>{cfg.icon}</p>
            <h1 className="text-display-lg" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 16 }}>
              <span className="text-color-changing">{cfg.title}</span>
            </h1>
            <p className="text-body-lg" style={{ color: 'rgba(255, 255, 255, 0.7)', maxWidth: 420, lineHeight: 1.7 }}>
              {cfg.subtitle} — sign in to access your specialized Saarthi dashboard.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-display-lg" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 16 }}>
              Welcome <span className="text-gradient-hyperdrive">Back</span>
            </h1>
            <p className="text-body-lg" style={{ color: 'rgba(255, 255, 255, 0.7)', maxWidth: 420, lineHeight: 1.7 }}>
              Sign in to monitor live project milestones, collaborate with verified specialists, and manage your tasks.
            </p>
          </>
        )}

        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { label: '500+ Active Client Projects', dotColor: '#06b6d4', shadow: 'rgba(6, 182, 212, 0.6)' },
            { label: '98% On-Time Delivery Rate', dotColor: '#10b981', shadow: 'rgba(16, 185, 129, 0.6)' },
            { label: '24/7 Verified Support Specialists', dotColor: '#ec4899', shadow: 'rgba(236, 72, 153, 0.6)' },
          ].map(item => (
            <div
              key={item.label}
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
                  backgroundColor: item.dotColor,
                  boxShadow: `0 0 10px ${item.shadow}`,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255, 255, 255, 0.85)' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 44, padding: '16px 20px', borderRadius: 12, border: '1px dashed rgba(6, 182, 212, 0.3)', backgroundColor: 'rgba(6, 182, 212, 0.04)', maxWidth: 420 }}>
          <p style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.75)', fontStyle: 'italic', margin: 0 }}>
            &ldquo;Where Education Meets Execution — From Academic Writing to Enterprise Digital Transformations.&rdquo;
          </p>
        </div>
      </div>

      {/* ── Right panel: form ───────────────────────────────── */}
      <div className="login-right" style={{
        width: 500,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 48px',
        position: 'relative',
        zIndex: 1,
      }}>
        <div className="mobile-logo">
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 28 }}>
            <Image src="/images/karyasaarthi.png" alt="Karya Saarthi" width={28} height={28} style={{ borderRadius: 6 }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.4px' }}>
              Karya <span className="text-color-changing-cyan">Saarthi</span>
            </span>
          </Link>
        </div>

        <div className="card-colorful-border" style={{ padding: '36px 32px', borderRadius: 'var(--radius-xl)' }}>
          <div style={{ marginBottom: 28 }}>
            <h2 className="text-display-md" style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 6 }}>
              Sign <span className="text-color-changing-cyan">In</span>
            </h2>
            <p className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.65)' }}>
              Don&apos;t have an account?{' '}
              <Link href={`/signup${pillar ? `?pillar=${pillar}` : ''}`} style={{ color: '#06b6d4', textDecoration: 'none', fontWeight: 600 }}>
                Create one now →
              </Link>
            </p>
            <p className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.55)', marginTop: 4 }}>
              Applying as a Vendor?{' '}
              <Link href="/vendor-apply" style={{ color: '#ec4899', textDecoration: 'none', fontWeight: 600 }}>
                Complete Application →
              </Link>
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.35)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 20 }}>
              <p className="text-body-sm" style={{ color: '#fca5a5', margin: 0 }}>⚠ {error}</p>
            </div>
          )}
          {pending && (
            <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.35)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 20 }}>
              <p className="text-body-sm" style={{ color: '#fde68a', margin: 0 }}>⏳ Your registration is pending approval. You&apos;ll be notified by email.</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label htmlFor="email" className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
                Email Address
              </label>
              <input
                id="email" type="email" name="email" required autoFocus
                placeholder="name@example.com"
                className="ks-input"
                autoComplete="email"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderColor: 'rgba(255, 255, 255, 0.12)',
                  color: '#ffffff',
                }}
              />
            </div>

            <div>
              <label htmlFor="password" className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password" type={showPw ? 'text' : 'password'} name="password" required
                  placeholder="Enter your password"
                  className="ks-input"
                  style={{
                    paddingRight: 48,
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderColor: 'rgba(255, 255, 255, 0.12)',
                    color: '#ffffff',
                  }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  style={{
                    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: 16, lineHeight: 1,
                  }}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" name="remember" style={{ accentColor: '#06b6d4', width: 14, height: 14 }} />
                <span className="text-body-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-body-sm" style={{ color: '#06b6d4', textDecoration: 'none', fontWeight: 500 }}>
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-neon-glow"
              style={{
                justifyContent: 'center',
                marginTop: 6,
                width: '100%',
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
                padding: '14px 24px',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {loading ? 'Authenticating…' : 'Sign in to Dashboard →'}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />
            <span className="text-micro" style={{ color: 'rgba(255, 255, 255, 0.45)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>or quick reach</span>
            <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <a href="https://wa.me/918595025753" target="_blank" rel="noopener noreferrer"
              className="glass-card" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#10b981', padding: '10px 14px', borderRadius: 10, textDecoration: 'none', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              💬 WhatsApp
            </a>
            <a href="tel:+918595025753"
              className="glass-card" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#06b6d4', padding: '10px 14px', borderRadius: 10, textDecoration: 'none', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
              📞 Call Us
            </a>
          </div>
        </div>

      </div>

      <style>{`
        .mobile-logo { display: none; }
        @media (max-width: 860px) {
          .login-left { display: none !important; }
          .login-right { width: 100% !important; max-width: 480px; margin: 0 auto; padding: 40px 20px !important; }
          .mobile-logo { display: block; }
        }
      `}</style>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-canvas)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="skeleton" style={{ width: 320, height: 400, borderRadius: 'var(--radius-xl)' }} />
      </div>
    }>
      <LoginContent />
    </Suspense>
  )
}

