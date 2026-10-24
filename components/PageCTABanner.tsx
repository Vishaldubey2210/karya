import Link from 'next/link'

interface PageCTABannerProps {
  headline?:      string
  subtext?:       string
  primaryLabel?:  string
  primaryHref?:   string
  secondaryLabel?: string
  secondaryHref?:  string
  /** 'magenta' | 'violet' | 'orange' — gradient spotlight card variant */
  variant?: 'magenta' | 'violet' | 'orange'
}

const GRADIENT_BORDER: Record<string, string> = {
  magenta: 'linear-gradient(135deg, #d946ef, #8b5cf6, #06b6d4)',
  violet:  'linear-gradient(135deg, #8b5cf6, #3b82f6, #06b6d4)',
  orange:  'linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)',
}

const GLOW_COLOR: Record<string, string> = {
  magenta: 'rgba(217, 70, 239, 0.25)',
  violet:  'rgba(139, 92, 246, 0.25)',
  orange:  'rgba(249, 115, 22, 0.25)',
}

export default function PageCTABanner({
  headline      = 'Ready to Get Started?',
  subtext       = 'Join 500+ satisfied clients who trust Karya Saarthi. Get your free quote in minutes.',
  primaryLabel  = 'Get Free Quote',
  primaryHref   = '/contact',
  secondaryLabel = 'WhatsApp Us',
  secondaryHref  = 'https://wa.me/918595025753',
  variant        = 'magenta',
}: PageCTABannerProps) {
  const borderGradient = GRADIENT_BORDER[variant] ?? GRADIENT_BORDER.magenta
  const glow = GLOW_COLOR[variant] ?? GLOW_COLOR.magenta
  const isExternalSecondary = secondaryHref.startsWith('http')

  return (
    <section
      style={{
        margin: '48px var(--space-xl)',
        maxWidth: 1199,
        marginLeft: 'auto',
        marginRight: 'auto',
        position: 'relative',
        borderRadius: 'var(--radius-xxl)',
        padding: '2px',
        background: borderGradient,
        boxShadow: `0 0 40px ${glow}`,
      }}
      aria-label="Call to action"
      suppressHydrationWarning
    >
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(16, 18, 27, 0.96) 0%, rgba(9, 10, 15, 0.98) 100%)',
          borderRadius: 'calc(var(--radius-xxl) - 2px)',
          padding: '64px var(--space-xl)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Decorative cyber grid */}
        <div
          className="bg-grid-cyber-dense"
          aria-hidden="true"
          suppressHydrationWarning
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.35,
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 90%)',
            pointerEvents: 'none',
          }}
        />

        {/* Ambient radial highlights */}
        <div
          aria-hidden="true"
          suppressHydrationWarning
          style={{
            position: 'absolute',
            top: '-30%',
            right: '-10%',
            width: '450px',
            height: '450px',
            borderRadius: '50%',
            background: glow,
            filter: 'blur(70px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 20px' }}>
            <span>⚡</span>
            <span>FAST-TRACK YOUR EXECUTION</span>
          </div>

          <h2
            className="text-display-lg"
            style={{
              fontFamily: 'var(--font-display)',
              color: '#ffffff',
              marginBottom: 16,
              letterSpacing: '-1.5px',
            }}
          >
            {headline}
          </h2>
          <p
            className="text-body-lg"
            style={{
              color: 'rgba(255, 255, 255, 0.75)',
              maxWidth: 580,
              margin: '0 auto 36px',
              lineHeight: 1.7,
            }}
          >
            {subtext}
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
            <Link
              href={primaryHref}
              className="btn-neon-glow"
              id="page-cta-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '13px 28px',
                fontSize: 15,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {primaryLabel}
            </Link>

            {isExternalSecondary ? (
              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card"
                id="page-cta-secondary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 26px',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#ffffff',
                  textDecoration: 'none',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.3s ease',
                }}
              >
                {secondaryLabel}
              </a>
            ) : (
              <Link
                href={secondaryHref}
                className="glass-card"
                id="page-cta-secondary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 26px',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#ffffff',
                  textDecoration: 'none',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.3s ease',
                }}
              >
                {secondaryLabel}
              </Link>
            )}
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20 }}>
            {[
              { label: 'Free Consultation', color: '#06b6d4' },
              { label: 'Response in 30 mins', color: '#10b981' },
              { label: '100% Confidential', color: '#ec4899' },
              { label: 'Unlimited Revisions', color: '#f59e0b' },
            ].map(b => (
              <span
                key={b.label}
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.8)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ color: b.color, fontWeight: 800 }}>✓</span> {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
