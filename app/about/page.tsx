'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

import PageCTABanner from '@/components/PageCTABanner'

interface TimelineItem { id: number; year: string; title: string; description: string; sort_order: number }
interface Member { id: number; name: string; role: string; image_url: string | null; vision: string | null; mission: string | null; statement: string | null }
interface Achievement { id: number; icon: string; value: string; label: string }
interface Company { vision: string; mission: string; story: string; tagline: string }
interface AboutData { company: Company; timeline: TimelineItem[]; achievements: Achievement[]; members: Member[] }

const FALLBACK: AboutData = {
  company: {
    vision: 'To create a global platform where knowledge meets opportunity, making quality education and professional services accessible to every student and business across India and beyond.',
    mission: 'To empower 10 million students and 1 million businesses by 2030 through collaborative learning and affordable professional services.',
    story: 'Karya Saarthi was founded with a vision to bridge the gap between what education teaches and what the industry demands.',
    tagline: "From a small idea to India's most trusted work companion — powered by passion, driven by purpose.",
  },
  timeline: [
    { id: 1, year: '2024', title: 'Karya Saarthi Founded', description: 'Started with a vision to make professional services accessible to every student and business.', sort_order: 1 },
    { id: 2, year: '2024', title: 'First 100 Clients', description: 'Crossed 100 happy clients within 6 months of launch.', sort_order: 2 },
    { id: 3, year: '2025', title: '500+ Projects Done', description: 'Expanded to 50+ service categories across academic, tech, and design.', sort_order: 3 },
    { id: 4, year: '2025', title: 'Going Digital', description: 'Launched online platform with AI-powered service matching and project tracking.', sort_order: 4 },
  ],
  achievements: [
    { id: 1, icon: '🏆', value: '500+', label: 'Projects Delivered' },
    { id: 2, icon: '⭐', value: '4.9/5', label: 'Average Rating' },
    { id: 3, icon: '🎓', value: '50+', label: 'Service Categories' },
    { id: 4, icon: '🌐', value: '10+', label: 'Cities Served' },
    { id: 5, icon: '👨‍💼', value: '100+', label: 'Verified Experts' },
    { id: 6, icon: '🔄', value: '80%', label: 'Repeat Rate' },
  ],
  members: [
    { id: 1, name: 'Adv. Saloni Kumari', role: 'Founder & Director', image_url: '/images/team/Saloni.jpg', vision: 'To create a global platform where knowledge meets opportunity.', mission: 'To empower 10 million students and 1 million businesses by 2030.', statement: "As a legal professional turned entrepreneur, I've witnessed the gap between what education teaches and what the industry demands. Karya Saarthi bridges that gap." },
    { id: 2, name: 'Pawandeep Kaur', role: 'Co-Founder & Project Manager Head', image_url: '/images/team/Pawandeep.jpg', vision: 'To build the most efficient and customer-centric project delivery system in India.', mission: 'To ensure 100% on-time delivery with 98%+ customer satisfaction.', statement: "Project management is not about deadlines alone — it's about people. Every project has a student behind it with dreams." },
    { id: 3, name: 'Bhawna', role: 'HR Executive', image_url: '/images/team/Bhawna.jpeg', vision: 'To build the strongest network of verified experts where talent meets opportunity.', mission: 'To recruit, train, and retain the best talent with 1000+ verified experts by 2027.', statement: 'People are our biggest asset. Every vendor we hire, every intern we train — they all contribute to the Karya Saarthi family.' },
    { id: 4, name: 'Rakhi Bhatt', role: 'Operations Manager', image_url: '/images/team/Rakhi.jpeg', vision: 'To create the most streamlined operational framework where every customer query is resolved within hours.', mission: 'To maintain 99% operational efficiency through daily monitoring and continuous improvement.', statement: 'Operations is the backbone of any business. I monitor, I improve, I optimize — daily.' },
  ],
}

const cardSx: React.CSSProperties = {
  backgroundColor: 'rgba(17, 19, 25, 0.8)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: 'var(--radius-xl)',
  backdropFilter: 'blur(10px)',
}

export default function AboutPage() {
  const [flipped, setFlipped] = useState<number | null>(null)
  const [data,    setData]    = useState<AboutData>(FALLBACK)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/about?public=true')
      .then(r => r.json())
      .then(d => {
        setData({
          company:      (d.company && d.company.vision)        ? d.company      : FALLBACK.company,
          timeline:     (d.timeline && d.timeline.length)      ? d.timeline     : FALLBACK.timeline,
          achievements: (d.achievements && d.achievements.length) ? d.achievements : FALLBACK.achievements,
          members:      (d.members && d.members.length)        ? d.members      : FALLBACK.members,
        })
      })
      .catch(() => setData(FALLBACK))
      .finally(() => setLoading(false))
  }, [])

  const timelineThemes = [
    { cardClass: 'card-cyber-cyan',   dotColor: '#06b6d4', glow: 'rgba(6, 182, 212, 0.7)' },
    { cardClass: 'card-cyber-violet', dotColor: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.7)' },
    { cardClass: 'card-cyber-pink',   dotColor: '#ec4899', glow: 'rgba(236, 72, 153, 0.7)' },
    { cardClass: 'card-cyber-amber',  dotColor: '#f59e0b', glow: 'rgba(245, 158, 11, 0.7)' },
  ]

  const achievementClasses = [
    'text-electric-cyan',
    'text-gold-fire',
    'text-cyber-green',
    'text-electric-cyan',
    'text-vivid-pink',
    'text-royal-violet',
  ]

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 72, backgroundColor: 'var(--color-canvas)', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>

        {/* High-density cyber grid overlay */}
        <div
          className="bg-grid-cyber-dense"
          aria-hidden="true"
          suppressHydrationWarning
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.45,
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 95%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 95%)',
            pointerEvents: 'none',
          }}
        />

        {/* Ambient Aurora Orbs */}
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-cyan" style={{ position: 'absolute', top: '100px', left: '-10%', width: '550px', height: '550px', pointerEvents: 'none' }} />
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-magenta" style={{ position: 'absolute', top: '750px', right: '-10%', width: '600px', height: '600px', pointerEvents: 'none' }} />
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-violet" style={{ position: 'absolute', top: '1500px', left: '-5%', width: '550px', height: '550px', pointerEvents: 'none' }} />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section style={{ position: 'relative', zIndex: 1, borderBottom: '1px solid rgba(255, 255, 255, 0.08)', padding: '72px 32px 80px', textAlign: 'center' }}>
          <div style={{ maxWidth: 840, margin: '0 auto' }}>
            <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 24px' }}>
              <span>⚡</span>
              <span>OUR STORY &amp; ETHOS</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 5.5vw, 64px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: 20, lineHeight: 1.1 }}>
              <span style={{ color: '#ffffff' }}>About Karya Saarthi &mdash; </span><span className="text-gradient-hyperdrive">Our Story &amp; Mission</span>
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.7, maxWidth: 640, margin: '0 auto 36px' }}>
              {data.company.tagline}
            </p>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[
                { label: '🎓 Academic Excellence', color: '#06b6d4' },
                { label: '🚀 Hyperlocal Business Scaling', color: '#ec4899' },
                { label: '🌐 Pan-India Digital Ecosystem', color: '#10b981' },
              ].map(tag => (
                <div
                  key={tag.label}
                  className="glass-card"
                  style={{
                    padding: '8px 18px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: 13,
                    fontWeight: 600,
                    color: tag.color,
                    border: `1px solid ${tag.color}40`,
                    boxShadow: `0 0 15px ${tag.color}15`,
                  }}
                >
                  {tag.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Behind the Scenes ───────────────────────────────── */}
        <section style={{ position: 'relative', zIndex: 1, padding: '80px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ maxWidth: 1199, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }} className="about-two-col">
            <div>
              <div className="badge-color-flow" style={{ width: 'fit-content', marginBottom: 18 }}>
                <span>🎬</span>
                <span>BEHIND THE SCENES</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.5vw, 42px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-1px', marginBottom: 18 }}>
                Life at <span className="text-color-changing-cyan">Karya Saarthi</span>
              </h2>
              <p style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.7, marginBottom: 16 }}>
                At Karya Saarthi, we are engineering a collaborative ecosystem where relentless curiosity meets surgical execution. Our culture fosters rapid learning, creative exploration, and tangible client outcomes.
              </p>
              <p style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.7, marginBottom: 24 }}>
                From high-tempo sprint sessions in UX design to machine learning pipelines, verified subject tutoring, and nationwide outreach initiatives — step inside the heart of our operations.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { text: 'Cross-functional agile pods working in real time', color: '#06b6d4' },
                  { text: '100% rigorous quality benchmarks & code reviews', color: '#10b981' },
                  { text: 'Transparent milestone escrow with zero friction', color: '#ec4899' },
                ].map(bullet => (
                  <div key={bullet.text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: bullet.color, boxShadow: `0 0 10px ${bullet.color}`, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.85)', fontWeight: 500 }}>{bullet.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="card-colorful-border"
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                backgroundColor: '#000',
                boxShadow: '0 0 35px rgba(6, 182, 212, 0.25)',
              }}
            >
              <video src="/images/karyasaarthi.mp4" muted loop playsInline controls preload="metadata" style={{ width: '100%', display: 'block', borderRadius: 'inherit' }} />
            </div>
          </div>
        </section>

        {loading ? (
          <div style={{ maxWidth: 1199, margin: '0 auto', padding: '60px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 160, borderRadius: 'var(--radius-lg)' }} />)}
          </div>
        ) : (
          <>
            {/* ── Journey Timeline ──────────────────────────────── */}
            {data.timeline.length > 0 && (
              <section style={{ position: 'relative', zIndex: 1, padding: '80px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                  <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 16px' }}>
                      <span>🚀</span>
                      <span>OUR EVOLUTION</span>
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-1.5px', marginBottom: 12 }}>
                      Our <span className="text-color-changing">Journey</span>
                    </h2>
                    <p style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.65)' }}>
                      From humble grassroots beginnings to India&apos;s fastest-growing multi-pillar ecosystem.
                    </p>
                  </div>

                  <div style={{ position: 'relative' }}>
                    {/* Glowing multi-color center line */}
                    <div
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: 10,
                        bottom: 10,
                        width: 3,
                        background: 'linear-gradient(180deg, #06b6d4, #8b5cf6, #ec4899, #f59e0b)',
                        boxShadow: '0 0 14px rgba(6, 182, 212, 0.6)',
                        transform: 'translateX(-50%)',
                        borderRadius: 2,
                      }}
                      className="timeline-line"
                    />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
                      {data.timeline.map((item, i) => {
                        const theme = timelineThemes[i % timelineThemes.length]
                        return (
                          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 28, flexDirection: i % 2 === 0 ? 'row' : 'row-reverse' }} className="timeline-item">
                            <div style={{ flex: 1, textAlign: i % 2 === 0 ? 'right' : 'left' }} className="timeline-content">
                              <div
                                className={theme.cardClass}
                                style={{
                                  padding: '24px 28px',
                                  display: 'inline-block',
                                  textAlign: 'left',
                                  maxWidth: 340,
                                  borderRadius: 'var(--radius-xl)',
                                }}
                              >
                                <span style={{ fontSize: 12, fontWeight: 800, color: theme.dotColor, display: 'inline-block', letterSpacing: '0.08em', marginBottom: 8, textTransform: 'uppercase' }}>
                                  YEAR {item.year}
                                </span>
                                <h4 style={{ fontSize: 17, fontWeight: 700, color: '#ffffff', marginBottom: 8, fontFamily: 'var(--font-display)' }}>{item.title}</h4>
                                <p style={{ fontSize: 13.5, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.6, margin: 0 }}>{item.description}</p>
                              </div>
                            </div>
                            <div
                              style={{
                                width: 18,
                                height: 18,
                                borderRadius: '50%',
                                backgroundColor: theme.dotColor,
                                border: '3px solid #090909',
                                boxShadow: `0 0 16px ${theme.glow}`,
                                flexShrink: 0,
                                zIndex: 2,
                              }}
                              className="timeline-dot"
                            />
                            <div style={{ flex: 1 }} />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ── Vision & Mission ─────────────────────────────── */}
            {(data.company.vision || data.company.mission) && (
              <section style={{ position: 'relative', zIndex: 1, padding: '80px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ maxWidth: 1199, margin: '0 auto' }}>
                  <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 16px' }}>
                      <span>🎯</span>
                      <span>PURPOSE &amp; GOALS</span>
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-1.5px' }}>
                      Our <span className="text-color-changing-cyan">Vision &amp; Mission</span>
                    </h2>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }} className="about-two-col">
                    {[
                      { icon: '🎯', title: 'Vision', text: data.company.vision, cardClass: 'card-cyber-cyan', accent: '#06b6d4' },
                      { icon: '🚀', title: 'Mission', text: data.company.mission, cardClass: 'card-cyber-pink', accent: '#ec4899' },
                    ].map(v => (
                      <div key={v.title} className={v.cardClass} style={{ padding: '40px 36px', borderRadius: 'var(--radius-xl)' }}>
                        <div style={{ fontSize: 40, marginBottom: 20, filter: `drop-shadow(0 0 12px ${v.accent}60)` }}>{v.icon}</div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: '#ffffff', marginBottom: 16 }}>{v.title}</h3>
                        <p style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.8, fontStyle: 'italic', margin: 0 }}>
                          &ldquo;{v.text}&rdquo;
                        </p>
                        {data.members[0] && (
                          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: v.accent, boxShadow: `0 0 8px ${v.accent}` }} />
                            <p style={{ margin: 0, fontSize: 13, color: v.accent, fontWeight: 700 }}>
                              {data.members[0].name} — {data.members[0].role}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* ── Team ─────────────────────────────────────────── */}
            {data.members.length > 0 && (
              <section style={{ position: 'relative', zIndex: 1, padding: '80px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ maxWidth: 1199, margin: '0 auto' }}>
                  <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 16px' }}>
                      <span>👥</span>
                      <span>LEADERSHIP</span>
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-1.5px', marginBottom: 12 }}>
                      Meet Our <span className="text-color-changing">Dream Team</span>
                    </h2>
                    <p style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.65)' }}>The visionary minds and operators driving Karya Saarthi forward — click any card to flip!</p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
                    {data.members.map((m, i) => (
                      <div
                        key={m.id}
                        onClick={() => setFlipped(flipped === i ? null : i)}
                        style={{ cursor: 'pointer', perspective: 1000, height: 420 }}
                      >
                        <div style={{ position: 'relative', width: '100%', height: '100%', transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)', transformStyle: 'preserve-3d', transform: flipped === i ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
                          {/* Front */}
                          <div
                            className="card-cyber-violet"
                            style={{
                              position: 'absolute',
                              inset: 0,
                              backfaceVisibility: 'hidden',
                              borderRadius: 'var(--radius-xl)',
                              overflow: 'hidden',
                              display: 'flex',
                              flexDirection: 'column',
                            }}
                          >
                            <div style={{ height: 230, position: 'relative', backgroundColor: 'rgba(255, 255, 255, 0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {m.image_url ? (
                                <Image src={m.image_url} alt={m.name} fill sizes="300px" style={{ objectFit: 'cover' }} onError={() => {}} />
                              ) : (
                                <span style={{ fontSize: 64, color: '#8b5cf6', fontWeight: 800 }}>{m.name.charAt(0)}</span>
                              )}
                              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(180deg, transparent, #111319)' }} />
                            </div>
                            <div style={{ padding: '20px 20px 18px', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                              <div>
                                <h4 style={{ fontSize: 17, fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-display)', marginBottom: 6 }}>{m.name}</h4>
                                <span style={{ display: 'inline-block', fontSize: 11.5, color: '#06b6d4', fontWeight: 700, padding: '3px 10px', borderRadius: 20, backgroundColor: 'rgba(6, 182, 212, 0.12)', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
                                  {m.role}
                                </span>
                              </div>
                              <p style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.55)', margin: 0, fontWeight: 500 }}>
                                Click to flip &amp; read mission 🔄
                              </p>
                            </div>
                          </div>

                          {/* Back */}
                          <div
                            className="card-cyber-cyan"
                            style={{
                              position: 'absolute',
                              inset: 0,
                              backfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)',
                              borderRadius: 'var(--radius-xl)',
                              padding: 24,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center',
                            }}
                          >
                            <h4 style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-display)', marginBottom: 4 }}>{m.name}</h4>
                            <p style={{ fontSize: 12, color: '#06b6d4', fontWeight: 700, marginBottom: 16 }}>{m.role}</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                              {m.vision && (
                                <div>
                                  <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#06b6d4', display: 'block', marginBottom: 3 }}>Vision</span>
                                  <p style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5, margin: 0 }}>{m.vision}</p>
                                </div>
                              )}
                              {m.mission && (
                                <div>
                                  <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#ec4899', display: 'block', marginBottom: 3 }}>Mission</span>
                                  <p style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5, margin: 0 }}>{m.mission}</p>
                                </div>
                              )}
                              {m.statement && (
                                <div>
                                  <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#f59e0b', display: 'block', marginBottom: 3 }}>Statement</span>
                                  <p style={{ fontSize: 11.5, color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>&ldquo;{m.statement}&rdquo;</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* ── Achievements ─────────────────────────────────── */}
            {data.achievements.length > 0 && (
              <section style={{ position: 'relative', zIndex: 1, padding: '80px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ maxWidth: 1199, margin: '0 auto' }}>
                  <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 16px' }}>
                      <span>🏆</span>
                      <span>RECORD TRACK</span>
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-1.5px', marginBottom: 12 }}>
                      Milestones &amp; <span className="text-color-changing-fire">Impact</span>
                    </h2>
                    <p style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.65)' }}>Proof of execution across universities, corporates, and startups nationwide.</p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 20 }}>
                    {data.achievements.map((a, idx) => (
                      <div
                        key={a.id}
                        className="glass-card"
                        style={{
                          textAlign: 'center',
                          padding: '32px 20px',
                          borderRadius: 'var(--radius-xl)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                          transition: 'transform 0.3s ease, border-color 0.3s ease',
                        }}
                      >
                        <div style={{ fontSize: 36, marginBottom: 12, filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.2))' }}>{a.icon}</div>
                        <div className={achievementClasses[idx % achievementClasses.length]} style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 900, letterSpacing: '-1px' }}>
                          {a.value}
                        </div>
                        <div style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.7)', marginTop: 8, fontWeight: 500 }}>{a.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <PageCTABanner
        headline="Ready to Work with Us?"
        subtext="Whether you're a student, business owner, or startup — Karya Saarthi is your one-stop solution. Get started today!"
        primaryLabel="Get Free Quote →"
        primaryHref="/contact"
        secondaryLabel="📞 Call Us Now"
        secondaryHref="tel:+918595025753"
        variant="violet"
      />
      <Footer />


      <style>{`
        .about-two-col { grid-template-columns: 1fr 1fr; }
        .timeline-line { display: block; }
        .timeline-item { flex-direction: row; }
        @media (max-width: 768px) {
          .about-two-col  { grid-template-columns: 1fr !important; }
          .timeline-line  { display: none; }
          .timeline-item  { flex-direction: column !important; }
          .timeline-dot   { display: none; }
          .timeline-content { text-align: left !important; max-width: 100% !important; }
        }
      `}</style>
    </>
  )
}
