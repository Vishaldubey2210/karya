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
      className="group cursor-pointer select-none perspective-1000 h-[390px]"
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setFlipped(!flipped)
        }
      }}
      aria-label={`Team card for ${member.name}. Click to flip.`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          WebkitTransformStyle: 'preserve-3d',
        }}
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-white dark:bg-[#0A1120] shadow-sm hover:shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all flex flex-col items-center justify-between p-6 text-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            zIndex: flipped ? 0 : 2,
          }}
        >
          <div className="w-full flex justify-end">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#159B83] border border-[#159B83]/20 shadow-2xs">
              {member.badge}
            </span>
          </div>

          <div className="flex flex-col items-center my-auto">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 ring-4 ring-[#159B83]/25 dark:ring-teal-500/25 shadow-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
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

            <h3 className="font-extrabold text-[#172B45] dark:text-white text-lg leading-tight">
              {member.name}
            </h3>
            <p className="text-[#159B83] dark:text-teal-400 font-bold text-xs mt-1.5 leading-snug">
              {member.role}
            </p>
          </div>

          {/* Colorful Tap to flip Interactive Action Bar */}
          <div className="w-full pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/80 dark:to-emerald-950/80 text-[#0E9E83] dark:text-teal-300 border border-[#159B83]/30 shadow-2xs group-hover:border-[#159B83] group-hover:from-teal-500 group-hover:to-emerald-600 group-hover:text-white transition-all duration-300">
              <span className="text-xs">🔄</span>
              <span>Tap to flip</span>
            </span>

            <span className="text-xs font-bold text-[#159B83] dark:text-teal-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              <span>Vision</span>
              <span className="text-sm font-black">&rarr;</span>
            </span>
          </div>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#102A4C] to-[#13315C] text-white shadow-xl rotate-y-180 p-6 flex flex-col justify-between text-center border border-teal-500/20"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)',
            zIndex: flipped ? 2 : 0,
          }}
        >
          <div>
            <div className="flex items-center justify-center gap-1.5 mb-3">
              <span className="inline-block text-[10px] font-extrabold tracking-wider uppercase text-teal-300 bg-teal-500/20 border border-teal-400/40 px-3 py-0.5 rounded-full">
                {member.role}
              </span>
            </div>
            <h3 className="font-bold text-lg text-white mb-3">
              {member.name}
            </h3>
            <p className="text-slate-200 text-xs sm:text-[13px] leading-relaxed">
              &ldquo;{member.vision}&rdquo;
            </p>
          </div>

          <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-teal-200 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-full border border-teal-400/30 transition-colors">
              <span>🔄</span>
              <span>Tap to return</span>
            </span>

            <a
              href={`mailto:${member.email}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs text-amber-300 hover:text-white font-bold hover:underline transition-colors truncate"
              title={`Email ${member.name}`}
            >
              <span>✉</span>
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

        {/* 4-Column Grid on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  )
}
