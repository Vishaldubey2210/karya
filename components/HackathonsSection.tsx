'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface HackathonEvent {
  id: number
  title: string
  short_description: string
  event_date: string
  end_date: string | null
  status: string
  registration_fee: number
  prize_pool: string | null
  max_participants: number | null
  tags?: string[]
  is_online: boolean
  venue: string | null
}

export default function HackathonsSection() {
  const [hackathons, setHackathons] = useState<HackathonEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/events?type=hackathon&limit=4')
      .then(r => r.json())
      .then(d => setHackathons(d.events || []))
      .catch(() => setHackathons([]))
      .finally(() => setLoading(false))
  }, [])

  if (!loading && hackathons.length === 0) return null

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <section suppressHydrationWarning className="py-20 relative overflow-hidden" style={{ backgroundColor: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline-soft)' }}>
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

      {/* Aurora glow */}
      <div aria-hidden="true" suppressHydrationWarning style={{ position: 'absolute', top: '-10%', right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.14) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="glass-pill" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
              textTransform: 'uppercase', padding: '6px 16px',
              color: '#ff6b35', border: '1px solid rgba(255,107,53,0.35)',
              boxShadow: '0 2px 14px rgba(255,107,53,0.25)', marginBottom: 14,
            }}>
              <span className="radar-live-dot" style={{ backgroundColor: '#ff6b35', boxShadow: '0 0 0 0 rgba(255,107,53,0.7)' }} />
              💻 Hackathons
            </span>
            <Link href="/hackathons" className="group block">
              <h2 className="text-3xl lg:text-5xl font-extrabold text-white font-heading group-hover:text-orange-400 transition-colors">
                Build &amp; <span className="text-gradient-supernova">Win Prizes</span> →
              </h2>
            </Link>
            <p className="text-slate-400 mt-2">Compete, innovate and win exciting prizes with industry mentors</p>
          </div>
          <Link href="/hackathons"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all whitespace-nowrap btn-neon-glow"
            style={{ border: '1px solid rgba(255,107,53,0.5)' }}>
            All Hackathons →
          </Link>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1,2].map(i => <div key={i} className="h-56 bg-[var(--color-surface-2)] rounded-2xl animate-pulse border border-[var(--color-hairline-soft)]" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hackathons.map((h, i) => (
              <motion.div key={h.id}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}
                className="card-cyber-orange glass-card rounded-2xl overflow-hidden transition-all duration-300 flex">
                <div className="w-2.5 flex-shrink-0" style={{ background: 'linear-gradient(180deg, #FF6B35, #ff2e93)' }} />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold" style={{ background: 'rgba(255,107,53,0.18)', color: '#FF8A50', border: '1px solid rgba(255,107,53,0.3)' }}>💻 Hackathon</span>
                        {h.registration_fee === 0 && <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30">FREE Entry</span>}
                        {h.is_online && <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">🌐 Online</span>}
                      </div>
                      <h3 className="font-bold text-white text-base font-heading line-clamp-2">{h.title}</h3>
                    </div>
                    <span className="text-3xl flex-shrink-0">💻</span>
                  </div>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">{h.short_description}</p>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="p-2.5 rounded-xl text-center bg-black/40 border border-orange-500/20">
                      <p className="text-xs font-bold text-orange-400">{h.prize_pool || '—'}</p>
                      <p className="text-[10px] text-slate-400">Prize Pool</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 text-center">
                      <p className="text-xs font-bold text-white">{h.max_participants ? `${h.max_participants}` : '∞'}</p>
                      <p className="text-[10px] text-slate-400">Max Teams</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 text-center">
                      <p className="text-xs font-bold text-cyan-400">{formatDate(h.event_date)}</p>
                      <p className="text-[10px] text-slate-400">Starts</p>
                    </div>
                  </div>
                  <Link href={`/events/${h.id}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all hover:brightness-110 shadow-lg"
                    style={{ backgroundColor: '#FF6B35' }}>
                    Register Now →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
