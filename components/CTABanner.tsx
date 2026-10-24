'use client'

import Link from 'next/link'

export default function CTABanner() {
  return (
    <section style={{
      padding: 'var(--space-section) var(--space-xl)',
      backgroundColor: 'var(--color-surface-1)',
      borderTop: '1px solid var(--color-hairline-soft)',
      borderBottom: '1px solid var(--color-hairline-soft)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background multi-color ambient aurora mesh orbs */}
      <div aria-hidden="true" suppressHydrationWarning style={{
        position: 'absolute', top: '-30%', left: '15%', width: 500, height: 350,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 0, 128, 0.18) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div aria-hidden="true" suppressHydrationWarning style={{
        position: 'absolute', bottom: '-30%', right: '15%', width: 480, height: 350,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 240, 255, 0.18) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div aria-hidden="true" suppressHydrationWarning style={{
        position: 'absolute', top: '20%', right: '35%', width: 320, height: 260,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 183, 3, 0.14) 0%, transparent 70%)',
        filter: 'blur(50px)', pointerEvents: 'none',
      }} />

      {/* Background Cyber Dense Grid */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute', inset: 0, opacity: 0.5,
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

        {/* Badge */}
        <span className="glass-pill" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontSize: 11, fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          padding: '6px 16px',
          color: '#00f0ff',
          marginBottom: 24,
          border: '1px solid rgba(0, 240, 255, 0.35)',
          boxShadow: '0 2px 14px rgba(0, 240, 255, 0.25)',
        }}>
          <span className="radar-live-dot" style={{ backgroundColor: '#00f0ff', boxShadow: '0 0 0 0 rgba(0,240,255,0.7)' }} />
          Get Started Today
        </span>

        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(30px, 4.5vw, 54px)',
          fontWeight: 800,
          letterSpacing: '-2px',
          marginBottom: 16,
          lineHeight: 1.08,
          color: '#ffffff',
        }}>
          Ready to <span className="text-gradient-hyperdrive">Transform Your Work?</span>
        </h2>

        <p style={{
          fontSize: 16, color: 'var(--color-ink-muted)',
          maxWidth: 480, margin: '0 auto 40px',
          lineHeight: 1.65,
        }}>
          Join 500+ satisfied clients who trust Karya Saarthi for their academic and professional needs. Get your free quote today.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/contact" className="btn-cyber-laser shimmer-sweep" style={{ minWidth: 220, justifyContent: 'center', padding: '16px 38px', fontSize: 16, borderRadius: 'var(--radius-pill)', textDecoration: 'none' }}>
            Get Free Quote Now &rarr;
          </Link>
          <a
            href="https://wa.me/918595025753"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-wa-btn glass-card"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '13px 28px', minWidth: 180, justifyContent: 'center',
              borderRadius: 'var(--radius-pill)',
              color: 'var(--color-ink)',
              fontSize: 15, fontWeight: 600, textDecoration: 'none',
              transition: 'border-color 0.2s, background-color 0.2s, transform 0.2s',
            }}
          >
            💬 WhatsApp Us
          </a>
        </div>

        {/* Colorful Trust Strip */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 14, marginTop: 44, flexWrap: 'wrap',
        }}>
          {[
            { text: '⚡ 2-hr response', color: '#ffb703' },
            { text: '🔒 100% secure', color: '#00f0ff' },
            { text: '✅ 2000+ clients', color: '#00ff88' },
            { text: '⭐ 98% satisfaction', color: '#ff007f' },
          ].map(t => (
            <span key={t.text} className="glass-pill" style={{
              fontSize: 12,
              color: t.color,
              fontWeight: 600,
              padding: '6px 14px',
              border: `1px solid color-mix(in srgb, ${t.color} 35%, transparent)`,
              boxShadow: `0 2px 10px color-mix(in srgb, ${t.color} 15%, transparent)`,
            }}>{t.text}</span>
          ))}
        </div>
      </div>

      <style>{`.cta-wa-btn:hover { border-color: rgba(34,197,94,0.4) !important; background-color: rgba(34,197,94,0.06) !important; }`}</style>
    </section>
  )
}
