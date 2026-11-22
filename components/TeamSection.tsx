'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const teamMembers = [
  {
    name: 'Adv. Saloni Kumari',
    role: 'Founder & Director',
    badge: 'Executive Leadership',
    img: '/images/team/Saloni.jpg',
    email: 'karyasaarthi@gmail.com',
    vision: 'Leading Karya Saarthi with vision and dedication to empower students and enterprise clients through collaborative execution and transparent guidance.',
  },
  {
    name: 'Damini Yadav',
    role: 'Co-Founder & Software Engineer',
    badge: 'Co-Founder • 1.5+ Yrs Exp',
    img: '/images/team/damini-yadav.jpg',
    email: 'info@karyasaarthi.com',
    vision: 'Co-Founder and Software Engineer with 1.5+ years of experience in robust software engineering, full-stack architecture, and building high-performance modern web platforms using Next.js, React, and scalable cloud systems.',
  },
  {
    name: 'Annu Priya',
    role: 'Digital Marketing Head',
    badge: 'Growth & Strategy',
    img: '/images/team/annu-priya.jpg',
    email: 'digitalmarketingkaryasaarthi@gmail.com',
    vision: 'Driving digital presence, high-ROI marketing campaigns, and data-backed brand visibility across multi-channel ecosystems.',
  },
  {
    name: 'Divya Bhalla',
    role: 'Marketing Executive & Client Relations',
    badge: 'Client Success',
    img: '/images/team/divya-bhalla.jpg',
    email: 'info@karyasaarthi.net',
    vision: 'Managing client engagements, quality assurance touchpoints, and clear milestone communications with unwavering dedication.',
  },
]

function TeamCard({ member }: { member: typeof teamMembers[0] }) {
  const [flipped, setFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer select-none perspective-1000 h-full min-h-[410px] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col"
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setFlipped(!flipped)
        }
      }}
      aria-label={`Team profile card for ${member.name}. Click to view vision.`}
    >
      <div
        className={`relative w-full h-full flex-1 transition-transform duration-600 ease-in-out transform-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          WebkitTransformStyle: 'preserve-3d',
        }}
      >
        {/* ── Front Face ────────────────────────────────────────────── */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-white dark:bg-[#0A1120] shadow-sm group-hover:shadow-xl border border-slate-200/90 dark:border-slate-800 transition-all duration-300 flex flex-col justify-between p-6 text-center h-full"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            zIndex: flipped ? 0 : 2,
          }}
        >
          {/* Top Bar: Role Badge & Subtle Flip Cue Icon */}
          <div className="w-full flex items-center justify-between min-h-[28px]">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#159B83] border border-[#159B83]/20 shadow-2xs">
              {member.badge}
            </span>

            {/* Top-Right Flip Icon Indicator */}
            <span
              className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-400 group-hover:text-[#159B83] group-hover:bg-teal-50 dark:group-hover:bg-teal-950/50 flex items-center justify-center transition-colors shadow-2xs shrink-0"
              title="Click card to flip"
              aria-hidden="true"
            >
              <svg
                className="w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </span>
          </div>

          {/* Center Profile Content: Avatar, Name, Designation */}
          <div className="flex flex-col items-center my-auto w-full">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-3.5 ring-4 ring-[#159B83]/20 dark:ring-teal-500/25 shadow-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
              {!imgError ? (
                <Image
                  src={member.img}
                  alt={member.name}
                  width={96}
                  height={96}
                  className="w-full h-full object-cover object-top"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="text-xl font-black text-[#159B83]">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </span>
              )}
            </div>

            <h3 className="font-extrabold text-[#172B45] dark:text-white text-lg leading-tight min-h-[26px] flex items-center justify-center text-center">
              {member.name}
            </h3>
            <p className="text-[#159B83] dark:text-teal-400 font-bold text-xs mt-1 leading-snug min-h-[38px] flex items-center justify-center text-center">
              {member.role}
            </p>
          </div>

          {/* Consolidated Single Call-to-Action Bar */}
          <div className="w-full pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs mt-auto">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              <span className="hidden sm:inline">Click to flip</span>
              <span className="sm:hidden">Tap to flip</span>
            </span>

            <span className="inline-flex items-center gap-1 font-extrabold text-[#159B83] dark:text-teal-400 group-hover:text-[#0B2545] dark:group-hover:text-white transition-colors">
              <span>View Vision</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1 font-bold">&rarr;</span>
            </span>
          </div>
        </div>

        {/* ── Back Face (Matches Front Aesthetic & Strict Equal Height) ─ */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/20 dark:from-[#0A1120] dark:via-[#0E1626] dark:to-[#0A1120] shadow-md group-hover:shadow-xl rotate-y-180 p-6 flex flex-col justify-between text-center border border-slate-200/90 dark:border-slate-800 transition-all duration-300 relative h-full"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)',
            zIndex: flipped ? 2 : 0,
          }}
        >
          {/* Subtle Decorative Quote Watermark */}
          <div
            aria-hidden="true"
            className="absolute top-3 right-4 text-5xl font-serif font-black text-slate-100 dark:text-slate-800/40 pointer-events-none select-none leading-none -z-0"
          >
            &ldquo;
          </div>

          {/* Top Bar of Back Face */}
          <div className="w-full flex items-center justify-between min-h-[28px] relative z-10">
            <span className="inline-block text-[10px] font-extrabold tracking-wider uppercase text-[#159B83] bg-teal-50 dark:bg-teal-950/70 border border-[#159B83]/25 px-2.5 py-0.5 rounded-full shadow-2xs">
              {member.badge}
            </span>

            <span
              className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800/80 text-[#159B83] flex items-center justify-center shadow-2xs shrink-0"
              title="Click to return to profile"
              aria-hidden="true"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </span>
          </div>

          {/* Center: Leader Name, Standardized Role Height & Vertically Centered Bio Quote */}
          <div className="my-auto relative z-10 w-full px-1 flex flex-col items-center justify-center">
            <h3 className="font-extrabold text-lg text-[#172B45] dark:text-white leading-tight mb-1 text-center min-h-[26px] flex items-center justify-center">
              {member.name}
            </h3>
            <p className="text-xs font-bold text-[#159B83] dark:text-teal-400 mb-3 min-h-[38px] flex items-center justify-center text-center leading-snug">
              {member.role}
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed font-normal text-center px-1">
              &ldquo;{member.vision}&rdquo;
            </p>
          </div>

          {/* Bottom Bar: Never-Wrapping Back Button & Truncated Email */}
          <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 relative z-10 w-full mt-auto">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#159B83] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 hover:bg-[#159B83] hover:text-white dark:hover:bg-teal-600 dark:hover:text-white px-2.5 py-1 rounded-full border border-teal-200 dark:border-teal-800/60 transition-colors shadow-2xs whitespace-nowrap shrink-0">
              <span>&larr;</span>
              <span>Back to Profile</span>
            </span>

            <a
              href={`mailto:${member.email}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-[#159B83] dark:hover:text-teal-300 font-semibold hover:underline transition-colors truncate max-w-[145px] sm:max-w-[125px] md:max-w-[145px] shrink"
              title={member.email}
            >
              <span className="shrink-0">✉</span>
              <span className="truncate">{member.email}</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-label="Core Leadership Team"
      className="py-20 lg:py-28 bg-[#F8FAFC] dark:bg-[#050D1A] border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#159B83] bg-teal-50/90 dark:bg-teal-950/60 border border-[#159B83]/25 px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#159B83]" />
            <span>Human Touch &amp; Dedicated Specialists</span>
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#172B45] dark:text-white mt-5 mb-3.5 tracking-tight leading-[1.15]">
            Meet the{' '}
            <span className="text-[#159B83]">
              Core Team
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed font-normal">
            Direct coordination with domain specialists, software architects, and project directors dedicated to your success.
          </p>
        </motion.div>

        {/* 4-Column Grid on Desktop with Strict 1fr Equal Height Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 [grid-auto-rows:1fr] items-stretch">
          {teamMembers.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  )
}
