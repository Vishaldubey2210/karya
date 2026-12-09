'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { UiIcon } from '@/components/UiIcon'

interface PodcastEvent {
  id: number
  title: string
  short_description: string
  event_date: string
  registration_fee: number
  status: string
  tags: string[]
  meeting_link: string | null
  guest_name: string | null
  audio_url: string | null
  image?: string | null
}

const STATUS_CFG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  upcoming:  { label: 'Upcoming',    color: '#172B45', bg: '#EFF6FF', border: '#BFDBFE' },
  live:      { label: 'Live Now', color: '#DC2626', bg: '#FEE2E2', border: '#FECACA' },
  completed: { label: 'Completed',   color: '#475569', bg: '#F1F5F9', border: '#E2E8F0' },
}

function SearchOutlineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function CalendarOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  )
}

function daysLeft(iso: string) {
  return Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)
}

function CountdownBadge({ date }: { date: string }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const calc = () => {
      const diff = new Date(date).getTime() - Date.now()
      if (diff <= 0) return setTime({ d: 0, h: 0, m: 0, s: 0 })
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [date])

  const dl = daysLeft(date)
  if (dl > 30) return null
  if (dl <= 0) return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-600 text-white animate-pulse shadow-2xs">
      <UiIcon name="flame" className="w-4 h-4 inline-block shrink-0" /> Today!
    </span>
  )
  if (dl > 1) return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-[#172B45] border border-slate-200 shadow-2xs">
      {dl}d left
    </span>
  )
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#FFFBEB] text-[#9A6700] border border-[#F2A900]/40 tabular-nums shadow-2xs">
      {String(time.h).padStart(2, '0')}:{String(time.m).padStart(2, '0')}:{String(time.s).padStart(2, '0')}
    </span>
  )
}

function SoundWave({ active = true, color = '#159B83' }: { active?: boolean; color?: string }) {
  return (
    <div className="flex items-end gap-[3px]" style={{ height: 28 }} aria-hidden="true">
      {[4, 7, 12, 18, 14, 10, 16, 8, 13, 6, 15, 11, 9, 17, 7].map((h, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full"
          style={{ background: color, height: h, opacity: active ? 1 : 0.35 }}
          animate={active ? { height: [h, h * 1.75, h * 0.5, h * 1.35, h] } : {}}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.07, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default function PodcastsClient({ initialPodcasts }: { initialPodcasts: PodcastEvent[] }) {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live' | 'completed'>('all')
  const [search, setSearch] = useState('')
  const [playingId, setPlayingId] = useState<number | null>(null)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [subscribing, setSubscribing] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setSubscribing(true)
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
    } catch {
      // Safe fallback
    } finally {
      setSubscribing(false)
      setSubscribed(true)
    }
  }

  const filtered = useMemo(() => {
    return initialPodcasts.filter(ep => {
      if (filter !== 'all' && ep.status !== filter) return false
      if (
        search &&
        !ep.title.toLowerCase().includes(search.toLowerCase()) &&
        !ep.short_description?.toLowerCase().includes(search.toLowerCase()) &&
        !ep.guest_name?.toLowerCase().includes(search.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [initialPodcasts, filter, search])

  const featured = useMemo(
    () =>
      initialPodcasts.find(ep => ep.status === 'live') ||
      initialPodcasts.find(ep => ep.id === 101) ||
      initialPodcasts.find(ep => ep.status === 'upcoming') ||
      initialPodcasts[0],
    [initialPodcasts]
  )
  const liveCount = useMemo(() => initialPodcasts.filter(ep => ep.status === 'live').length, [initialPodcasts])
  const upcomingCount = useMemo(() => initialPodcasts.filter(ep => ep.status === 'upcoming').length, [initialPodcasts])
  const totalEpisodes = initialPodcasts.length

  const isFeaturedPlaying = featured ? playingId === featured.id : false

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B2545] text-[#1E293B] dark:text-[#E2E8F0]"
      style={{
        paddingTop: 'calc(var(--navbar-height, 148px))',
        fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
      }}
    >
      {/* ── 1. Two-Column Balanced Hero Section (Influencer & Referral Design System) ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-slate-100/75 dark:bg-[#0b1120] dark:from-[#0b1120] dark:via-[#0b1120] dark:to-[#0b1120] py-12 sm:py-16 lg:py-20 border-b border-slate-200/80 dark:border-slate-800">
        {/* Signature Subtle Dotted Background Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.14,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Title, Description, Stats & Waveform */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              {/* Brand Pill Badge */}
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50/90 border border-[#159B83]/25 text-[#159B83] dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 shadow-2xs mb-6">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#159B83] dark:bg-emerald-400" />
                </span>
                <span><UiIcon name="mic" className="w-4 h-4 inline-block shrink-0" /> Karya Saarthi Podcasts</span>
              </span>

              {/* Main Heading with Teal Highlight on "Grow" */}
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-[#172B45] dark:text-white tracking-tight mb-5 leading-[1.12]">
                Listen, Learn &amp;{' '}
                <span className="text-[#159B83] dark:text-emerald-400">
                  Grow
                </span>
              </h1>

              {/* Introductory Description */}
              <p className="text-[#64748B] dark:text-slate-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed font-normal">
                Expert conversations, industry insights, and inspiring stories — curated by Karya Saarthi for ambitious students, researchers, and engineering teams.
              </p>

              {/* Three Statistics Cards */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto lg:mx-0 mb-8">
                {[
                  { n: totalEpisodes, label: 'Total Episodes', accent: '#172B45' },
                  { n: '2', label: 'YouTube Series', accent: '#286A9B' },
                  { n: '100%', label: 'Free Access', accent: '#159B83' },
                ].map(s => (
                  <div
                    key={s.label}
                    className="bg-white dark:bg-[#0A1424] border border-slate-200/90 dark:border-slate-800 rounded-2xl px-4 py-3.5 shadow-xs text-center hover:border-[#159B83]/40 dark:hover:border-emerald-500/40 transition-colors"
                  >
                    <p
                      className="text-2xl sm:text-3xl font-black tracking-tight text-[#172B45] dark:text-white"
                      style={{ color: undefined }}
                    >
                      {s.n}
                    </p>
                    <p className="text-[#64748B] dark:text-slate-400 text-[11px] font-semibold mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Audio Waveform Decoration & Upcoming Sessions Message */}
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-3 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0A1424] border border-slate-200/90 dark:border-slate-800 shadow-2xs">
                <SoundWave active={liveCount > 0 || isFeaturedPlaying} color="#159B83" />
                <span className="text-[#172B45] dark:text-slate-200 text-xs font-semibold">
                  {liveCount > 0 ? 'Live right now!' : 'Watch complete official episodes on YouTube'}
                </span>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Featured Episode Card */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="w-full rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#0A1424] border border-[#159B83]/35 dark:border-slate-800 shadow-lg shadow-[#172B45]/[0.06] dark:shadow-none relative overflow-hidden text-left">
                  {/* Refined Top Brand Hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500"
                  />

                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4 pt-1">
                    {featured.status === 'live' ? (
                      <span className="px-3 py-1 rounded-full text-[10.5px] font-bold bg-red-600 text-white animate-pulse shadow-2xs">
                        <UiIcon name="flame" className="w-4 h-4 inline-block shrink-0" /> LIVE NOW
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-[10.5px] font-bold bg-[#F2A900]/15 dark:bg-amber-950/60 border border-[#F2A900]/35 dark:border-amber-700/60 text-[#9A6700] dark:text-amber-300">
                        <UiIcon name="star" className="w-4 h-4 inline-block shrink-0" /> Featured Episode
                      </span>
                    )}
                    {featured.registration_fee === 0 && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-teal-50 dark:bg-emerald-950/60 border border-[#159B83]/25 dark:border-emerald-700/60 text-[#159B83] dark:text-emerald-300">
                        Free
                      </span>
                    )}
                  </div>

                  {/* Featured Episode Cover Poster Image */}
                  {featured.image && (
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-4 border border-slate-200/90 dark:border-slate-800 shadow-sm bg-slate-950">
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 500px"
                        className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}

                  {/* Episode Title & Description */}
                  <h2 className="font-extrabold text-[#172B45] dark:text-white text-lg sm:text-xl mb-2.5 line-clamp-2 leading-snug">
                    {featured.title}
                  </h2>
                  <p className="text-[#64748B] dark:text-slate-300 text-xs sm:text-sm mb-4 line-clamp-3 leading-relaxed">
                    {featured.short_description}
                  </p>

                  {/* Episode Date */}
                  <p className="text-[#159B83] dark:text-emerald-400 text-xs font-bold mb-5 inline-flex items-center gap-1.5">
                    <CalendarOutlineIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {new Date(featured.event_date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </p>

                  {/* Audio Preview Section */}
                  <div className="p-3.5 bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl mb-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#172B45] dark:text-white">Audio Preview</span>
                      <SoundWave active={featured.status === 'live' || isFeaturedPlaying} color="#159B83" />
                    </div>
                    {isFeaturedPlaying && featured.audio_url && (
                      <audio
                        controls
                        autoPlay
                        src={featured.audio_url}
                        className="w-full h-9 rounded-lg"
                      />
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    {featured.audio_url ? (
                      <button
                        type="button"
                        onClick={() => setPlayingId(isFeaturedPlaying ? null : featured.id)}
                        className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white shadow-xs transition-all cursor-pointer ${
                          isFeaturedPlaying
                            ? 'bg-[#172B45] dark:bg-slate-800 hover:bg-[#286A9B]'
                            : 'bg-[#159B83] hover:bg-[#117F6B]'
                        }`}
                      >
                        <span>{isFeaturedPlaying ? '' : ''}</span>
                        <span>{isFeaturedPlaying ? 'Pause Preview' : 'Listen Now'}</span>
                      </button>
                    ) : featured.meeting_link ? (
                      <a
                        href={featured.meeting_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white ${
                          featured.meeting_link.includes('youtu') ? 'bg-red-600 hover:bg-red-700' : 'bg-[#159B83] hover:bg-[#117F6B]'
                        } shadow-xs transition-colors cursor-pointer`}
                      >
                        <span>{featured.meeting_link.includes('youtu') ? '▶' : ''}</span>
                        <span>{featured.meeting_link.includes('youtu') ? 'Watch on YouTube' : featured.status === 'live' ? 'Join Live' : 'Listen Now'}</span>
                      </a>
                    ) : null}
                    <Link
                      href={`/events/${featured.id}`}
                      className="py-2.5 px-4 rounded-xl text-xs font-bold text-[#172B45] dark:text-slate-200 bg-white dark:bg-slate-900 border border-[#172B45]/25 dark:border-slate-700 hover:border-[#159B83] dark:hover:border-emerald-500 hover:text-[#159B83] dark:hover:text-emerald-400 hover:bg-teal-50/40 dark:hover:bg-slate-800 transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. Search, Filters & Podcast Episodes Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {/* Elevated Filter Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900/95 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-3.5 sm:p-4 flex flex-col lg:flex-row gap-3.5 mb-8 items-stretch lg:items-center justify-between"
        >
          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-md">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-slate-400">
              <SearchOutlineIcon className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search episodes, guests, topics..."
              aria-label="Search podcast episodes"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#1E293B] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:outline-none focus:border-[#159B83] dark:focus:border-emerald-500 focus:ring-2 focus:ring-[#159B83]/20 dark:focus:ring-emerald-500/20 focus:bg-white dark:focus:bg-slate-900 transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 flex-wrap items-center">
            {(['all', 'upcoming', 'live', 'completed'] as const).map(s => {
              const cfg =
                s === 'all'
                  ? { label: 'All Episodes' }
                  : s === 'live'
                  ? { label: 'Live' }
                  : s === 'upcoming'
                  ? { label: 'Upcoming' }
                  : { label: 'Completed' }
              const isActive = filter === s
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilter(s)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#172B45] text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-xs border border-[#172B45] dark:border-emerald-500'
                      : 'bg-[#F8FAFC] dark:bg-slate-800 text-[#475569] dark:text-slate-300 hover:text-[#172B45] dark:hover:text-white hover:bg-teal-50/60 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 hover:border-[#159B83]/40 dark:hover:border-emerald-500/40'
                  }`}
                >
                  {cfg.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        <p className="text-[#64748B] dark:text-slate-400 text-xs font-semibold mb-6">
          Showing <strong className="text-[#172B45] dark:text-white font-bold">{filtered.length}</strong> episode
          {filtered.length !== 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#0A1424] border border-slate-200/90 dark:border-slate-800 rounded-3xl p-8 max-w-lg mx-auto shadow-xs">
            <span className="text-4xl block mb-3"><UiIcon name="mic" className="w-4 h-4 inline-block shrink-0" /></span>
            <p className="text-[#172B45] dark:text-white text-lg font-bold mb-1">No episodes found</p>
            <p className="text-[#64748B] dark:text-slate-300 text-sm mb-6">
              Try adjusting your search query or switching filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all')
                setSearch('')
              }}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#159B83] hover:bg-[#117F6B] shadow-xs cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
            >
              {filtered.map((ep, i) => {
                const sc = STATUS_CFG[ep.status] || STATUS_CFG.upcoming
                const isLive = ep.status === 'live'
                const isUpcoming = ep.status === 'upcoming'
                const isPlaying = playingId === ep.id

                return (
                  <motion.div
                    key={ep.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="group rounded-2xl bg-white dark:bg-[#0A1424] border border-slate-200/90 dark:border-slate-800 hover:border-[#159B83]/50 dark:hover:border-emerald-500/50 shadow-xs hover:shadow-lg hover:shadow-[#172B45]/[0.06] dark:hover:shadow-emerald-950/20 hover:-translate-y-1 transition-all duration-200 flex flex-col overflow-hidden text-left"
                  >
                    {/* Episode Visual / Corporate Audio Header */}
                    {ep.image ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                        <Image
                          src={ep.image}
                          alt={ep.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                        {/* Top-left Status Badge */}
                        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                          <span
                            className="px-2.5 py-1 rounded-full text-[10px] font-bold shadow-2xs backdrop-blur-md"
                            style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}
                          >
                            {sc.label}
                          </span>
                        </div>

                        {/* Top-right Badges */}
                        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 items-end">
                          {ep.meeting_link && (ep.meeting_link.includes('youtu.be') || ep.meeting_link.includes('youtube.com')) && (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-600 text-white shadow-2xs flex items-center gap-1">
                              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                              YouTube
                            </span>
                          )}
                          {ep.registration_fee === 0 && (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#159B83] text-white shadow-2xs">
                              FREE
                            </span>
                          )}
                          {isUpcoming && <CountdownBadge date={ep.event_date} />}
                        </div>

                        {/* Play/Watch Interactive Overlay */}
                        <div
                          className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-200 ${
                            isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                          } bg-black/40 backdrop-blur-[2px]`}
                        >
                          {ep.audio_url ? (
                            <button
                              type="button"
                              onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                              className="w-13 h-13 rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-transform hover:scale-110 bg-[#159B83] text-white font-bold"
                              aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
                            >
                              {isPlaying ? (
                                <span className="text-white text-base"><UiIcon name="pause" className="w-4 h-4 inline-block shrink-0" /></span>
                              ) : (
                                <span className="text-white text-lg ml-0.5">▶</span>
                              )}
                            </button>
                          ) : ep.meeting_link ? (
                            <a
                              href={ep.meeting_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`w-13 h-13 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 ${
                                ep.meeting_link.includes('youtu') ? 'bg-red-600 hover:bg-red-700' : 'bg-[#159B83] hover:bg-[#117F6B]'
                              } text-white font-bold`}
                              aria-label={`Open ${ep.title}`}
                            >
                              <span className="text-xl ml-0.5">▶</span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ) : (
                      <div
                        className="relative h-44 flex flex-col items-center justify-center overflow-hidden dark:bg-gradient-to-br dark:from-slate-900 dark:via-emerald-950/70 dark:to-teal-900/50"
                        style={{
                          background: 'linear-gradient(135deg, #172B45 0%, #1E446D 55%, #286A9B 100%)',
                        }}
                      >
                        {/* Subtle dot pattern */}
                        <div
                          className="absolute inset-0 opacity-15"
                          style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                            backgroundSize: '20px 20px',
                          }}
                        />

                        {/* Ambient Headphone/Mic Vector Backdrop (Glow) */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center opacity-10 dark:opacity-20 pointer-events-none"
                        >
                          <svg
                            className="w-32 h-32 text-white dark:text-emerald-400"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                          >
                            <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                          </svg>
                        </div>

                        {/* Floating Glass Pill: EPISODE • AUDIO */}
                        <div className="relative z-10 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 dark:bg-white/5 border border-white/20 dark:border-emerald-500/30 text-teal-200 dark:text-emerald-300 backdrop-blur-md shadow-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Episode • Audio</span>
                          </span>
                        </div>

                        {/* 7-Bar Animated CSS Audio Equalizer Waveform */}
                        <div
                          className={`relative z-10 flex items-end justify-center gap-1.5 h-9 px-4 py-1.5 rounded-xl bg-black/20 dark:bg-black/40 backdrop-blur-md border border-white/10 dark:border-white/5 transition-transform duration-300 group-hover:scale-105 ${
                            isPlaying ? 'opacity-100' : 'opacity-90'
                          }`}
                          aria-hidden="true"
                        >
                          {[35, 70, 95, 55, 90, 45, 75].map((h, barIdx) => (
                            <motion.span
                              key={barIdx}
                              className="w-1.5 rounded-full bg-teal-300 dark:bg-emerald-400"
                              animate={{
                                height: isPlaying || isLive
                                  ? ['25%', `${h}%`, '15%', `${Math.min(100, h * 1.2)}%`, '25%']
                                  : [`${h * 0.4}%`, `${h}%`, `${h * 0.6}%`, `${h}%`],
                              }}
                              transition={{
                                duration: isPlaying ? 0.9 : 1.6,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: barIdx * 0.12,
                              }}
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>

                        {/* Play/Pause Interactive Overlay */}
                        <div
                          className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-200 ${
                            isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                          } bg-[#172B45]/55 dark:bg-[#07101E]/75 backdrop-blur-[2px]`}
                        >
                          <button
                            type="button"
                            onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                            className="w-13 h-13 rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-transform hover:scale-110 bg-[#159B83] dark:bg-emerald-500 hover:bg-[#117F6B] dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold"
                            aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
                          >
                            {isPlaying ? (
                              <span className="text-white dark:text-slate-950 text-base"><UiIcon name="pause" className="w-4 h-4 inline-block shrink-0" /></span>
                            ) : (
                              <span className="text-white dark:text-slate-950 text-lg ml-0.5">▶</span>
                            )}
                          </button>
                        </div>

                        {/* Top-left Status Badge */}
                        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                          <span
                            className="px-2.5 py-1 rounded-full text-[10px] font-bold shadow-2xs dark:bg-slate-900/90 dark:border-slate-700 dark:text-slate-200"
                            style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}
                          >
                            {sc.label}
                          </span>
                        </div>

                        {/* Top-right Badges */}
                        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 items-end">
                          {ep.registration_fee === 0 && (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#159B83] dark:bg-emerald-500 text-white dark:text-slate-950 shadow-2xs">
                              FREE
                            </span>
                          )}
                          {isUpcoming && <CountdownBadge date={ep.event_date} />}
                        </div>

                        {/* Episode code tag bottom-left */}
                        {ep.title.match(/^EP\d+/i) && (
                          <div className="absolute bottom-2.5 left-3 text-white/60 dark:text-slate-400 text-[11px] font-mono font-bold tracking-wider z-10">
                            {ep.title.match(/^(EP\d+)/i)?.[1]}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[#159B83] dark:text-emerald-400 text-xs font-bold mb-2 inline-flex items-center gap-1.5">
                        <CalendarOutlineIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {new Date(ep.event_date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </span>
                      </p>

                      <h3 className="font-bold text-[#172B45] dark:text-white text-base mb-2.5 line-clamp-2 group-hover:text-[#286A9B] dark:group-hover:text-emerald-400 transition-colors flex-1 leading-snug">
                        {ep.title}
                      </h3>

                      {ep.guest_name && (
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-6 h-6 rounded-full bg-teal-50 dark:bg-emerald-950/60 border border-[#159B83]/25 dark:border-emerald-700/60 text-[#159B83] dark:text-emerald-300 flex items-center justify-center text-[10.5px] font-bold shrink-0">
                            {ep.guest_name.charAt(0)}
                          </span>
                          <span className="text-[#1E293B] dark:text-slate-200 text-xs font-semibold truncate">
                            {ep.guest_name}
                          </span>
                        </div>
                      )}

                      <p className="text-[#64748B] dark:text-slate-300 text-xs sm:text-[13px] mb-4 line-clamp-2 leading-relaxed">
                        {ep.short_description}
                      </p>

                      {ep.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {ep.tags.slice(0, 3).map(t => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F8FAFC] dark:bg-slate-800 text-[#475569] dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Working HTML5 Audio Player */}
                      {isPlaying && ep.audio_url && (
                        <div className="mt-auto mb-4">
                          <audio
                            controls
                            autoPlay
                            src={ep.audio_url}
                            className="w-full h-10 rounded-lg bg-slate-100 dark:bg-slate-900"
                          />
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
                        {ep.meeting_link && !ep.audio_url ? (
                          <a
                            href={ep.meeting_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white ${
                              ep.meeting_link.includes('youtu')
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-[#159B83] hover:bg-[#117F6B]'
                            } shadow-xs transition-colors cursor-pointer`}
                          >
                            <span>{ep.meeting_link.includes('youtu') ? '▶' : ''}</span>
                            <span>{ep.meeting_link.includes('youtu') ? 'Watch on YouTube' : isLive ? 'Join Live' : 'Listen'}</span>
                          </a>
                        ) : ep.audio_url ? (
                          <button
                            type="button"
                            onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white transition-colors cursor-pointer shadow-xs ${
                              isPlaying
                                ? 'bg-[#172B45] hover:bg-[#286A9B]'
                                : 'bg-[#159B83] hover:bg-[#117F6B]'
                            }`}
                          >
                            {isPlaying ? 'Stop' : '▶ Play Episode'}
                          </button>
                        ) : (
                          <Link
                            href={`/events/${ep.id}`}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#172B45] dark:bg-slate-800 hover:bg-[#286A9B] dark:hover:bg-slate-700 dark:border dark:border-slate-700 transition-colors"
                          >
                            View Episode
                          </Link>
                        )}
                        <Link
                          href={`/events/${ep.id}`}
                          className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#172B45] dark:text-slate-200 hover:border-[#159B83] dark:hover:border-emerald-500 hover:text-[#159B83] dark:hover:text-emerald-400 transition-colors"
                        >
                          Info
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        )}

        {/* ── 3. Subscribe Card with Inline Email Input & High-Contrast Buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden bg-white dark:bg-[#0A1424] border border-slate-200/90 dark:border-slate-800 shadow-md shadow-[#172B45]/[0.04] dark:shadow-none"
        >
          {/* Top Brand Accent Hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500"
          />
          {/* Subtle dotted background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#159B83 1.4px, transparent 1.4px)',
              backgroundSize: '26px 26px',
              opacity: 0.08,
            }}
          />

          <div className="relative z-10 max-w-xl mx-auto">
            <div className="flex justify-center mb-4">
              <SoundWave active color="#159B83" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B45] dark:text-white mb-3 tracking-tight">
              <UiIcon name="bell" className="w-4 h-4 inline-block shrink-0" /> Never Miss an Episode
            </h2>
            <p className="text-[#64748B] dark:text-slate-300 mb-7 text-sm sm:text-base leading-relaxed">
              Subscribe to receive instant notifications about new podcast releases, upcoming live defense workshops, and executive interviews.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm font-bold inline-flex items-center gap-2">
                <span><UiIcon name="sparkles" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>You&apos;re subscribed! We&apos;ll notify you when new episodes air.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  aria-label="Email address for podcast updates"
                  className="w-full sm:flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-[#1E293B] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#159B83] dark:focus:border-emerald-500 focus:ring-2 focus:ring-[#159B83]/20 transition-all"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#159B83] hover:bg-[#117F6B] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 font-semibold shadow-md shadow-[#159B83]/20 hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
                >
                  <span>{subscribing ? 'Subscribing...' : 'Subscribe'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
