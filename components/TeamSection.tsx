'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const teamMembers = [
  { name: 'Adv. Saloni Kumari', role: 'Founder & Director', img: '/images/team/Saloni.jpg', email: 'karyasaarthi@gmail.com', vision: 'Leading Karya Saarthi with vision and dedication to help students and businesses achieve their goals through collaborative learning.' },
  { name: 'Pawandeep Kaur', role: 'Co-Founder & Head of Project Management', img: '/images/team/Pawandeep.jpg', email: 'pm.karyasarthi@gmail.com', vision: 'Ensuring timely delivery of all client projects with quality, transparent communication, and precision.' },
  { name: 'Damini Yadav', role: 'Software Engineer & Front-End Developer', img: '/images/team/damini-yadav.jpg', email: 'info@karyasaarthi.com', vision: 'Spearheading software architecture, frontend engineering, and high-performance technical solutions with modern Next.js and React.' },
  { name: 'Rakhi Bhatt', role: 'Marketing Head', img: '/images/team/Rakhi.jpeg', email: 'opt.karyasarthi@gmail.com', vision: 'Applying quantitative analytics, mathematical modeling, and growth marketing to scale outreach and maximize client ROI.' },
  { name: 'Annu Priya', role: 'Digital Marketing Lead', img: '/images/team/annu-priya.jpg', email: 'digitalmarketingkaryasaarthi@gmail.com', vision: 'Driving digital presence, performance advertising campaigns, and data-backed brand strategies across all platforms.' },
  { name: 'Divya Bhalla', role: 'Marketing Executive & Client Relations', img: '/images/team/divya-bhalla.jpg', email: 'info@karyasaarthi.net', vision: 'Leading marketing execution and client communication with extensive leadership experience and dedication to client satisfaction.' },
]

function TeamCard({ member }: { member: typeof teamMembers[0] }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer perspective-1000"
      onClick={() => setFlipped(!flipped)}
    >
      <div className={`relative w-full h-80 transition-transform duration-700 transform-3d ${flipped ? 'rotate-y-180' : ''}`} style={{ transformStyle: 'preserve-3d' }}>
        {/* Front */}
        <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl border border-slate-100 transition-shadow" style={{ backfaceVisibility: 'hidden' }}>
          <div className="h-full flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 ring-4 ring-navy/10 shadow-lg">
              <Image src={member.img} alt={member.name} width={96} height={96} className="w-full h-full object-cover object-top" />
            </div>
            <h3 className="font-bold text-navy text-lg font-heading">{member.name}</h3>
            <p className="text-accent font-semibold text-sm mt-1">{member.role}</p>
            <p className="text-slate-400 text-xs mt-3">Click to see vision →</p>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-navy text-white shadow-xl rotate-y-180" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div className="h-full flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-bold text-lg mb-3 font-heading">{member.name}</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">{member.vision}</p>
            <a href={`mailto:${member.email}`} className="text-accent text-sm font-medium hover:underline">
              ✉ {member.email}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function TeamSection() {
  return (
    <section id="team" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-navy/5 text-navy text-sm font-semibold mb-4">Our Team</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-navy font-heading">Meet Our Leadership</h2>
          <p className="mt-4 text-slate-500">The passionate people behind your success</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map(m => <TeamCard key={m.name} member={m} />)}
        </div>
      </div>
    </section>
  )
}
