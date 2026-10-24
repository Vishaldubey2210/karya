'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// ─── Colorful Cyber Widget Wrapper ──────────────────────────────────────────
const W = ({
  children,
  delay = 0,
  cardClass = 'card-cyber-cyan',
}: {
  children: React.ReactNode
  delay?: number
  cardClass?: string
}) => (
  <div
    style={{
      padding: '24px 22px',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-xl)',
      opacity: 0,
      animation: `qad-fade 0.55s var(--ease-out) ${delay}ms forwards`,
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      minHeight: 330,
    }}
    className={`qad-widget ${cardClass} shimmer-sweep`}
  >
    {children}
  </div>
)

const WidgetTitle = ({
  icon,
  label,
  href,
  linkLabel,
  accentColor = '#00f0ff',
}: {
  icon: string
  label: string
  href?: string
  linkLabel?: string
  accentColor?: string
}) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span
        style={{
          width: 36,
          height: 36,
          borderRadius: 'var(--radius-md)',
          backgroundColor: `${accentColor}18`,
          border: `1px solid ${accentColor}50`,
          boxShadow: `0 0 14px ${accentColor}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <h3
        style={{
          fontSize: 14,
          fontWeight: 800,
          color: '#ffffff',
          fontFamily: 'var(--font-display)',
          letterSpacing: '-0.3px',
        }}
      >
        {label}
      </h3>
    </div>
    {href && (
      <Link
        href={href}
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: accentColor,
          textDecoration: 'none',
          letterSpacing: '0.04em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 3,
        }}
      >
        {linkLabel || 'View All →'}
      </Link>
    )}
  </div>
)

// ─── 1. Podcast Widget ─────────────────────────────────────────────────────────
const DEFAULT_PODCAST = {
  title: 'AI Agents, Modern Web Architecture & Global Scaling',
  guest: 'Arvind K. (Ex-Google / Silicon Valley AI Mentor)',
  date: new Date().toISOString(),
  listen_link: '/podcasts',
  subscribe_youtube: 'https://www.youtube.com/@KaryaSaarthi',
}

const PodcastWidget = () => {
  const [data, setData] = useState<any>(DEFAULT_PODCAST)

  useEffect(() => {
    fetch('/api/widgets/frontend?type=podcast')
      .then(r => r.json())
      .then(d => {
        if (d && d.title) setData(d)
      })
      .catch(() => {})
  }, [])

  return (
    <W delay={0} cardClass="card-cyber-violet">
      <WidgetTitle icon="🎙️" label="Latest Podcast" href="/podcasts" accentColor="#c084fc" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontSize: 9.5,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            padding: '3px 8px',
            borderRadius: 999,
            backgroundColor: 'rgba(192, 132, 252, 0.2)',
            color: '#c084fc',
            border: '1px solid rgba(192, 132, 252, 0.4)',
            alignSelf: 'flex-start',
            marginBottom: 8,
          }}
        >
          Episode #42 • Trending
        </span>
        <p
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.35,
            marginBottom: 6,
            fontFamily: 'var(--font-display)',
          }}
        >
          {data.title}
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
          Guest: <span style={{ fontWeight: 700, color: '#ffffff' }}>{data.guest}</span>
        </p>

        {/* Dynamic colorful equalizer waveform */}
        <div
          style={{
            height: 52,
            borderRadius: 12,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            border: '1px solid rgba(192, 132, 252, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            padding: '0 12px',
            margin: '12px 0 16px',
            overflow: 'hidden',
          }}
        >
          {Array.from({ length: 24 }).map((_, i) => {
            const h = 20 + ((i * 37 + 13) % 80)
            const colors = ['#00f0ff', '#7928ca', '#d946ef', '#ff007f']
            const c = colors[i % 4]
            return (
              <div
                key={i}
                style={{
                  width: 3.5,
                  borderRadius: 99,
                  height: `${h}%`,
                  backgroundColor: c,
                  boxShadow: `0 0 8px ${c}`,
                  animation: `wave-bar 1.2s ease-in-out infinite alternate`,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            )
          })}
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', gap: 8 }}>
          <a
            href={data.listen_link || '/podcasts'}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '10px 0',
              borderRadius: 'var(--radius-pill)',
              fontSize: 11.5,
              fontWeight: 800,
              background: 'linear-gradient(90deg, #8b5cf6, #d946ef)',
              color: '#fff',
              textDecoration: 'none',
              boxShadow: '0 0 16px rgba(139,92,246,0.4)',
            }}
          >
            ▶ Listen Now
          </a>
          <a
            href={data.subscribe_youtube || 'https://www.youtube.com/@KaryaSaarthi'}
            target="_blank"
            rel="noreferrer"
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '10px 0',
              borderRadius: 'var(--radius-pill)',
              fontSize: 11.5,
              fontWeight: 800,
              backgroundColor: 'rgba(239,68,68,0.18)',
              color: '#f87171',
              border: '1px solid rgba(239,68,68,0.4)',
              textDecoration: 'none',
            }}
          >
            📺 YouTube
          </a>
        </div>
      </div>
    </W>
  )
}

// ─── 2. Hackathon Widget ───────────────────────────────────────────────────────
const DEFAULT_HACKATHON = {
  id: 'global-ai-hackathon-2026',
  title: 'Global AI & Web Architecture Hackathon 2026',
  short_description: 'Build production AI workflows & full-stack apps. 1,450+ participants from 18 countries registered.',
  prize_pool: '50,000',
  event_date: new Date(Date.now() + 86400000 * 5).toISOString(),
  slug: 'global-ai-hackathon-2026',
}

const HackathonWidget = () => {
  const [event, setEvent] = useState<any>(DEFAULT_HACKATHON)
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number }>({
    d: 5,
    h: 12,
    m: 34,
    s: 20,
  })

  useEffect(() => {
    fetch('/api/events?type=hackathon&status=upcoming&limit=1')
      .then(r => r.json())
      .then(d => {
        if (d?.events?.[0]) setEvent(d.events[0])
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!event?.event_date) return
    const target = new Date(event.event_date).getTime()
    const timer = setInterval(() => {
      const diff = target - Date.now()
      if (diff <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 })
        clearInterval(timer)
        return
      }
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [event])

  return (
    <W delay={80} cardClass="card-cyber-fire">
      <WidgetTitle icon="💻" label="Hackathon & Challenge" href="/hackathons" accentColor="#ff7a3d" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 9.5,
              fontWeight: 800,
              color: '#22c55e',
              backgroundColor: 'rgba(34,197,94,0.18)',
              border: '1px solid rgba(34,197,94,0.4)',
              borderRadius: 'var(--radius-pill)',
              padding: '3px 9px',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                display: 'inline-block',
                boxShadow: '0 0 8px #22c55e',
              }}
            />
            REGISTRATIONS OPEN
          </span>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>1.4k Enrolled</span>
        </div>

        <h4
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: '#ffffff',
            fontFamily: 'var(--font-display)',
            lineHeight: 1.35,
            marginBottom: 6,
          }}
        >
          {event.title}
        </h4>
        <p
          style={{
            fontSize: 11,
            color: 'rgba(255,255,255,0.75)',
            marginBottom: 10,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.45,
          }}
        >
          {event.short_description}
        </p>

        {/* Prize Pool */}
        <div
          style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(255,122,61,0.15)',
            border: '1px solid rgba(255,122,61,0.35)',
            textAlign: 'center',
            marginBottom: 10,
          }}
        >
          <p
            style={{
              fontSize: 9.5,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#ffb703',
              marginBottom: 2,
            }}
          >
            Total Prize Pool + Mentorship
          </p>
          <p
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: '#ff7a3d',
              fontFamily: 'var(--font-display)',
              textShadow: '0 0 10px rgba(255,122,61,0.5)',
            }}
          >
            ₹{event.prize_pool || '50,000'}
          </p>
        </div>

        {/* Countdown */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 12 }}>
          {[
            { v: timeLeft.d, l: 'Days' },
            { v: timeLeft.h, l: 'Hrs' },
            { v: timeLeft.m, l: 'Min' },
            { v: timeLeft.s, l: 'Sec' },
          ].map((t, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  backgroundColor: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,122,61,0.3)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 800,
                  fontSize: 14,
                  color: '#ffffff',
                }}
              >
                {t.v.toString().padStart(2, '0')}
              </span>
              <span style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>
                {t.l}
              </span>
            </div>
          ))}
        </div>

        <Link
          href={`/hackathons`}
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'center',
            padding: '10px 0',
            borderRadius: 'var(--radius-pill)',
            fontSize: 11.5,
            fontWeight: 800,
            background: 'linear-gradient(90deg, #ff7a3d, #ff0844)',
            color: '#fff',
            textDecoration: 'none',
            marginTop: 'auto',
            boxShadow: '0 0 16px rgba(255,122,61,0.4)',
          }}
        >
          Register For Free &rarr;
        </Link>
      </div>
    </W>
  )
}

// ─── 3. Seminar / Masterclass Widget ──────────────────────────────────────────
const DEFAULT_SEMINAR = {
  title: 'Publishing Scopus & IEEE Papers with 0% Plagiarism',
  speaker: 'Dr. Mukhopadhyay (PhD, IIT Delhi & IEEE Senior Member)',
  event_date: new Date(Date.now() + 86400000 * 3).toISOString(),
  slug: 'scopus-ieee-masterclass',
}

const SeminarWidget = () => {
  const [event, setEvent] = useState<any>(DEFAULT_SEMINAR)

  useEffect(() => {
    fetch('/api/events?type=seminar&status=upcoming&limit=1')
      .then(r => r.json())
      .then(d => {
        if (d?.events?.[0]) setEvent(d.events[0])
      })
      .catch(() => {})
  }, [])

  return (
    <W delay={160} cardClass="card-cyber-cyan">
      <WidgetTitle icon="🎓" label="Live Masterclass" href="/events" accentColor="#00d2ff" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontSize: 9.5,
            fontWeight: 800,
            color: '#00d2ff',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            padding: '3px 8px',
            borderRadius: 999,
            backgroundColor: 'rgba(0,210,255,0.18)',
            border: '1px solid rgba(0,210,255,0.4)',
            alignSelf: 'flex-start',
            marginBottom: 8,
          }}
        >
          Upcoming Saturday • 6:00 PM IST
        </span>

        <h4
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: '#ffffff',
            fontFamily: 'var(--font-display)',
            marginTop: 4,
            marginBottom: 8,
            lineHeight: 1.35,
          }}
        >
          {event.title}
        </h4>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 14 }}>
          Speaker: <span style={{ fontWeight: 700, color: '#ffffff' }}>{event.speaker || 'Senior Academic Lead'}</span>
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 'auto' }}>
          {[
            { label: '📅 Add to Google Calendar', color: '#00d2ff' },
            { label: '📼 Free Live Q&A Session Included', color: '#10b981' },
          ].map(item => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 11,
                fontWeight: 600,
                color: 'rgba(255,255,255,0.85)',
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {item.label}
            </div>
          ))}
        </div>

        <Link
          href={`/events`}
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'center',
            marginTop: 14,
            padding: '10px 0',
            borderRadius: 'var(--radius-pill)',
            fontSize: 11.5,
            fontWeight: 800,
            background: 'linear-gradient(90deg, #00d2ff, #0070f3)',
            color: '#ffffff',
            textDecoration: 'none',
            boxShadow: '0 0 16px rgba(0,210,255,0.4)',
          }}
        >
          Reserve Free Seat &rarr;
        </Link>
      </div>
    </W>
  )
}

// ─── 4. Instant 1-on-1 Consultation Widget ────────────────────────────────────
const ConsultationWidget = () => {
  return (
    <W delay={240} cardClass="card-cyber-emerald">
      <WidgetTitle icon="⚡" label="Instant Consultation" href="/contact" accentColor="#10b981" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#10b981',
              boxShadow: '0 0 10px #10b981',
              display: 'inline-block',
            }}
          />
          <span style={{ fontSize: 10, fontWeight: 800, color: '#10b981', textTransform: 'uppercase' }}>
            14 Mentors Online Now
          </span>
        </div>

        <h4
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: '#ffffff',
            fontFamily: 'var(--font-display)',
            lineHeight: 1.35,
            marginBottom: 8,
          }}
        >
          Need Fast Help with Your Project, Thesis or Code?
        </h4>
        <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, marginBottom: 14 }}>
          Connect directly with a verified PhD or Lead Developer in your domain. Average response time is under 60 seconds.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'auto' }}>
          <a
            href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi,%20I%20need%20urgent%20help%20with%20my%20project"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '10px 0',
              borderRadius: 'var(--radius-pill)',
              fontSize: 11.5,
              fontWeight: 800,
              backgroundColor: '#25D366',
              color: '#000',
              textDecoration: 'none',
              boxShadow: '0 0 16px rgba(37, 211, 102, 0.4)',
            }}
          >
            <span>💬 Chat on WhatsApp (+91 8595025753)</span>
          </a>
          <Link
            href="/contact"
            style={{
              textAlign: 'center',
              padding: '8px 0',
              borderRadius: 'var(--radius-pill)',
              fontSize: 11,
              fontWeight: 700,
              color: '#10b981',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              textDecoration: 'none',
            }}
          >
            Book Free 15-Min Strategy Call
          </Link>
        </div>
      </div>
    </W>
  )
}

// ─── Main Section ──────────────────────────────────────────────────────────────
export default function QuickAccessDashboard() {
  return (
    <section
      style={{
        padding: 'var(--space-section) var(--space-xl)',
        backgroundColor: 'var(--color-canvas)',
        borderTop: '1px solid var(--color-hairline-soft)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* High-density cyber grid overlay */}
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

      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="aurora-orb-cyan"
        style={{ top: '10%', left: '5%', width: 500, height: 500, opacity: 0.55 }}
        suppressHydrationWarning
      />
      <div
        aria-hidden="true"
        className="aurora-orb-magenta"
        style={{ bottom: '10%', right: '5%', width: 500, height: 500, opacity: 0.55 }}
        suppressHydrationWarning
      />

      <div style={{ maxWidth: 1199, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto', marginBottom: 52 }}>
          <span
            className="glass-pill badge-color-flow"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '7px 18px',
              color: '#00f0ff',
              marginBottom: 18,
            }}
          >
            <span
              className="radar-live-dot"
              style={{ backgroundColor: '#00f0ff', boxShadow: '0 0 0 0 rgba(0,240,255,0.7)' }}
            />
            ⚡ Live Ecosystem Updates
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4.5vw, 48px)',
              fontWeight: 800,
              color: 'var(--color-ink)',
              letterSpacing: '-1.5px',
              marginBottom: 14,
            }}
          >
            Live <span className="text-gradient-hyperdrive">Updates &amp; Dashboard</span>
          </h2>
          <p style={{ fontSize: 14, color: 'var(--color-ink-muted)', lineHeight: 1.65 }}>
            Stay connected with the latest from Karya Saarthi — international hackathons, podcasts, masterclasses, and instant mentor consultations.
          </p>
        </div>

        {/* 4-Widget High-Energy Grid */}
        <div className="qad-grid">
          <PodcastWidget />
          <HackathonWidget />
          <SeminarWidget />
          <ConsultationWidget />
        </div>
      </div>

      <style>{`
        @keyframes qad-fade {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes wave-bar {
          from { transform: scaleY(0.3); opacity: 0.6; }
          to   { transform: scaleY(1); opacity: 1; }
        }
        .qad-grid { 
          display: grid; 
          grid-template-columns: repeat(4, 1fr); 
          gap: 18px; 
        }
        @media (max-width: 1150px) {
          .qad-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .qad-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}

