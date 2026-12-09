'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Rocket, Target } from 'lucide-react'
import { UiIcon } from '@/components/UiIcon'

const TimelineNode3D = dynamic(() => import('./ThreeElements').then(m => m.TimelineNode3D), { ssr: false })

const timeline = [
  { year: '15 Aug 2025', title: 'Karya Saarthi is Born', desc: 'Started with a zero-investment mission by Saloni Kumari to bridge the gap between academic execution and genuine learning.' },
  { year: 'Late 2025', title: 'Crossed 500+ Projects', desc: 'Expanded from just academic help to 1,209+ diverse services with a network of 500+ verified specialists.' },
  { year: 'May 2026', title: 'Karyanex Private Limited', desc: 'Officially registered as a Private Limited Company in Bihar, achieving ₹25L+ revenue milestone.' },
  { year: 'Late 2026', title: 'Global Tech Ecosystem', desc: 'Launched global platform serving 195+ countries with AI CRM automation and Saarthi Scholar extension.' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">Our Story</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-navy font-heading">About Karya Saarthi</h2>
        </motion.div>

        {/* Featured Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-4xl mx-auto w-full px-2"
        >
          <div className="relative rounded-[2rem] p-1.5 bg-gradient-to-br from-navy/20 to-navy/5 border border-navy/10 backdrop-blur-md shadow-xl overflow-hidden">
            <div className="relative aspect-video rounded-[1.8rem] overflow-hidden bg-slate-950">
              <video
                src="/images/karyasaarthi.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="text-center text-slate-500 text-sm mt-4 italic">
            Watch our journey: Discover how Karya Saarthi empowers individuals and businesses.
          </p>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8 lg:p-10">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-[#0E9E83] flex items-center justify-center mb-4">
              <Target className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4 font-heading">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">To become India&apos;s most trusted work companion platform where every student, professional, and business owner finds not just a service provider - but a mentor, guide, and Saarthi for their success journey.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8 lg:p-10">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <Rocket className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4 font-heading">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">To empower people with affordable, high-quality professional services while teaching and building skills. We believe in collaborative growth - we don&apos;t just do the work, we help you learn and grow.</p>
          </motion.div>
        </div>

        {/* 3D Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-navy via-accent to-navy-light hidden lg:block" />
          <div className="space-y-8 lg:space-y-16">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`flex flex-col lg:flex-row items-center gap-6 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl transition-shadow hover:-translate-y-1 duration-300">
                    <span className="text-accent font-bold text-sm">{item.year}</span>
                    <h4 className="text-lg font-bold text-navy mt-1 font-heading">{item.title}</h4>
                    <p className="text-slate-500 text-sm mt-2">{item.desc}</p>
                  </div>
                </div>
                {/* 3D Timeline Node */}
                <div className="hidden lg:flex flex-shrink-0 z-10">
                  <TimelineNode3D index={i} />
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: 'trophy', value: '500+', label: 'Happy Clients' },
            { icon: 'archive', value: '1000+', label: 'Projects Delivered' },
            { icon: 'star', value: '4.9/5', label: 'Average Rating' },
            { icon: 'refresh', value: '80%', label: 'Repeat Rate' },
          ].map(a => (
            <div key={a.label} className="text-center p-6 rounded-2xl bg-navy/5 hover:bg-navy hover:text-white transition-all duration-300 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-navy/10 text-navy group-hover:bg-white/15 group-hover:text-white flex items-center justify-center mx-auto mb-3 transition-colors">
                <UiIcon name={a.icon} className="w-5 h-5" />
              </div>
              <div className="text-3xl font-extrabold text-navy group-hover:text-white font-heading">{a.value}</div>
              <div className="text-sm text-slate-500 group-hover:text-white/70 mt-1">{a.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
