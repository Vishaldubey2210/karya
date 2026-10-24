'use client'

import { useReveal } from '@/hooks/useReveal'

const steps = [
  {
    number: '01',
    title: 'Submit Your Requirement',
    desc: 'Fill out our simple form with your project details, deadline, and budget. Takes less than 2 minutes.',
    icon: '📋',
  },
  {
    number: '02',
    title: 'Get Matched to an Expert',
    desc: 'We assign a vetted specialist with proven experience in your exact service category.',
    icon: '🎯',
  },
  {
    number: '03',
    title: 'Track Progress Live',
    desc: 'Monitor real-time progress in your dashboard, communicate directly, and approve milestones.',
    icon: '📊',
  },
  {
    number: '04',
    title: 'Receive & Review',
    desc: 'Get your deliverable, request revisions if needed, and rate your experience.',
    icon: '✅',
  },
]

export default function HowItWorks() {
  const ref = useReveal()
  return (
    <section
      id="how-it-works"
      ref={ref as React.RefObject<HTMLElement>}
      className="hiw-section"
      style={{
        backgroundColor: 'var(--color-canvas)',
        paddingTop: 'var(--space-section)',
        paddingBottom: 'var(--space-section)',
        paddingLeft: 'var(--space-xl)',
        paddingRight: 'var(--space-xl)',
        borderTop: '1px solid var(--color-hairline-soft)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="How it works"
    >
      {/* High-density cyber grid overlay */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute', inset: 0, opacity: 0.45,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ maxWidth: 1199, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 72 }}>
          <span className="glass-pill" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 'var(--text-caption-size)',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '6px 14px',
            color: '#c084fc',
            border: '1px solid rgba(192, 132, 252, 0.4)',
            boxShadow: '0 0 16px rgba(192, 132, 252, 0.25)',
            marginBottom: 20,
          }}>
            <span className="radar-live-dot" style={{ backgroundColor: '#c084fc', boxShadow: '0 0 0 0 rgba(192, 132, 252, 0.7)' }} />
            How It Works
          </span>
          <h2 className="text-display-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
            From Request to <span className="text-gradient-hyperdrive">Seamless Delivery</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="hiw-grid" style={{ gap: 20 }}>
          {steps.map((step, i) => {
            const stepColors = ['#00d2ff', '#c084fc', '#f59e0b', '#10b981']
            const stepGrads = ['text-color-changing-cyan', 'text-color-changing-cosmic', 'text-color-changing-fire', 'text-color-changing']
            const cardClasses = ['card-cyber-cyan', 'card-cyber-violet', 'card-cyber-amber', 'card-cyber-emerald']
            const stepTags = [
              'Step 1 • Instant Start ⚡',
              'Step 2 • Smart AI Match 🎯',
              'Step 3 • Live Milestone Sync 📊',
              'Step 4 • 100% Quality Guaranteed 🏆',
            ]

            return (
              <div
                key={step.number}
                className={`reveal hiw-step ${cardClasses[i]} shimmer-sweep`}
                style={{
                  transitionDelay: `${i * 80}ms`,
                  padding: '30px 22px',
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: 260,
                }}
              >
                {/* Connector line with traveling energy beam (hidden on last) */}
                {i < steps.length - 1 && (
                  <div
                    className="hiw-connector"
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 40,
                      left: 'calc(100% - 10px)',
                      width: '40px',
                      height: '2px',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      zIndex: 10,
                      pointerEvents: 'none',
                    }}
                  >
                    <div className="hiw-connector-beam" style={{ background: `linear-gradient(90deg, transparent, ${stepColors[i]}, transparent)`, boxShadow: `0 0 10px ${stepColors[i]}` }} />
                  </div>
                )}

                {/* Top Row: Icon + Step Tag */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                  <div
                    style={{
                      width: 50, height: 50, borderRadius: 'var(--radius-lg)',
                      fontSize: 24,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: `${stepColors[i]}22`,
                      border: `1.5px solid ${stepColors[i]}60`,
                      boxShadow: `0 0 20px ${stepColors[i]}40`,
                    }}
                    aria-hidden="true"
                  >
                    {step.icon}
                  </div>
                  <span style={{
                    fontSize: 9.5,
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    padding: '3px 9px',
                    borderRadius: 999,
                    backgroundColor: `${stepColors[i]}20`,
                    color: stepColors[i],
                    border: `1px solid ${stepColors[i]}50`,
                  }}>
                    {stepTags[i]}
                  </span>
                </div>

                {/* Step number with vibrant distinct gradient */}
                <p
                  className={`text-display-md ${stepGrads[i]}`}
                  style={{
                    fontFamily: 'var(--font-display)',
                    marginBottom: 8,
                    lineHeight: 1,
                    fontWeight: 900,
                    fontSize: 34,
                  }}
                >
                  {step.number}
                </p>

                {/* Title */}
                <h3 className="text-headline" style={{ color: '#ffffff', marginBottom: 10, fontWeight: 800, fontSize: 17, lineHeight: 1.3 }}>
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-body" style={{ color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6, fontSize: 13, marginTop: 'auto' }}>
                  {step.desc}
                </p>

                {/* Bottom colored glow bar */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '20%',
                  right: '20%',
                  height: 2.5,
                  backgroundColor: stepColors[i],
                  boxShadow: `0 0 14px ${stepColors[i]}`,
                  borderRadius: 2,
                }} />
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-xl);
          position: relative;
        }
        .hiw-step {
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .hiw-connector {
          display: block;
        }
        @media (max-width: 810px) {
          .hiw-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .hiw-connector {
            display: none;
          }
        }
        @media (max-width: 480px) {
          .hiw-grid {
            grid-template-columns: 1fr;
          }
          .hiw-section {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
        }
      `}</style>
    </section>
  )
}
