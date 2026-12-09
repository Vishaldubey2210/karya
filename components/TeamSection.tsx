'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { UiIcon } from '@/components/UiIcon'

const teamMembers = [
  {
    name: 'Adv. Saloni Kumari',
    role: 'Founder & Director',
    badge: 'Executive Leadership',
    img: '/images/team/saloni-kumari-official.jpg',
    email: 'founder@karyasaarthi.com',
    vision:
      'Leading Karya Saarthi with vision and dedication to empower students and enterprise clients through collaborative execution and transparent guidance.',
  },
  {
    name: 'Damini Yadav',
    role: 'Co-Founder & Software Engineer',
    badge: 'Co-Founder & Tech',
    img: '/images/team/damini-yadav.jpg',
    email: 'info@karyasaarthi.com',
    vision:
      'Specializing in robust software engineering, full-stack architecture, and building high-performance modern web platforms using Next.js and React.',
  },
  {
    name: 'Annu Priya',
    role: 'Digital Marketing Head',
    badge: 'Growth & Strategy',
    img: '/images/team/annu-priya.jpg',
    email: 'support@karyasaarthi.com',
    vision:
      'Driving digital presence, high-ROI marketing campaigns, and data-backed brand visibility across multi-channel ecosystems.',
  },
  {
    name: 'Divya Bhalla',
    role: 'Marketing Executive & Client Relations',
    badge: 'Client Success',
    img: '/images/team/divya-bhalla.jpg',
    email: 'marketing@karyasaarthi.com',
    vision:
      'Managing client engagements, quality assurance touchpoints, and clear milestone communications with unwavering dedication.',
  },
]

function TeamCard({ member }: { member: (typeof teamMembers)[0] }) {
  const [flipped, setFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer select-none h-full min-h-[280px] sm:min-h-[295px] flex flex-col"
      style={{ perspective: '1200px' }}
      onClick={() => setFlipped((prev) => !prev)}
      onMouseLeave={() => setFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setFlipped((prev) => !prev)
        }
      }}
      aria-label={`Team profile card for ${member.name}, ${member.role}. Hover or activate to view photo.`}
    >
      <div
        className={`relative w-full h-full flex-1 transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* ── Front Face: Name, Designation & Vision (No Photo until Hover/Flip) ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden bg-white dark:bg-[#112D4E] shadow-xs group-hover:shadow-xl border border-slate-200/90 dark:border-slate-500/30 transition-shadow duration-300 flex flex-col justify-between p-5 text-left h-full [backface-visibility:hidden]"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#159B83] dark:text-teal-300 border border-[#159B83]/20">
              {member.badge}
            </span>

            <span
              className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-400 flex items-center justify-center shrink-0"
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

          <div className="my-auto py-3">
            <h3 className="font-extrabold text-[#172B45] dark:text-[#E2E8F0] text-lg sm:text-xl leading-tight">
              {member.name}
            </h3>
            <p className="text-[#159B83] dark:text-teal-400 font-bold text-xs mt-1 leading-snug">
              {member.role}
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mt-3 line-clamp-3">
              {member.vision}
            </p>
          </div>

          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-semibold">
            <span className="text-slate-400 dark:text-slate-400">
              <span className="hidden sm:inline">Hover to see photo</span>
              <span className="sm:hidden">Tap to see photo</span>
            </span>
            <span className="text-[#159B83] dark:text-teal-400 font-bold">Flip →</span>
          </div>
        </div>

        {/* ── Back Face: Flips on Hover to Reveal Portrait Photo ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden bg-slate-900 dark:bg-[#0A1D36] shadow-xl border border-teal-500/30 flex flex-col justify-end h-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)',
          }}
        >
          {!imgError ? (
            <Image
              src={member.img}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 bg-[#112D4E] flex items-center justify-center">
              <span className="text-4xl font-black text-teal-300">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
            </div>
          )}

          {/* Subtle bottom gradient for crisp text contrast over photo */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent pointer-events-none"
          />

          <div className="relative z-10 p-4 text-left">
            <h3 className="font-extrabold text-white text-base leading-tight">{member.name}</h3>
            <p className="text-teal-300 font-semibold text-xs mt-0.5 leading-snug">{member.role}</p>
            <a
              href={`mailto:${member.email}`}
              onClick={(e) => e.stopPropagation()}
              className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-slate-200 hover:text-teal-300 font-medium transition-colors truncate max-w-full"
              title={member.email}
            >
              <UiIcon name="mail" className="w-3.5 h-3.5 shrink-0" />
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
      className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] dark:bg-[#0B2545] border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#172B45] dark:text-[#E2E8F0] tracking-tight leading-[1.15]">
            Meet the <span className="text-[#159B83]">Core Team</span>
          </h2>
        </motion.div>

        {/* 4-Column Grid on Desktop with Compact Equal Height Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 [grid-auto-rows:1fr] items-stretch">
          {teamMembers.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  )
}
