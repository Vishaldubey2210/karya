'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  Clock,
  FileX2,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  Users2,
  Sparkles,
  TrendingUp,
  Award,
  Zap,
  Compass,
  GraduationCap,
  Code2,
  Cpu,
} from 'lucide-react'

export default function WhyKaryaSaarthiGraphic() {
  const [activeTab, setActiveTab] = useState<'3d' | 'split' | 'metrics'>('3d')

  return (
    <div className="relative w-full rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden p-4 sm:p-5 transition-all duration-300">
      {/* Background Soft Glows matching Karya Saarthi Brand */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* Top Header & Interactive Mode Switcher */}
      <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-slate-100 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0E9E83] animate-pulse" />
          <span className="text-xs font-bold text-slate-800 tracking-tight">Karya Saarthi Visual Framework</span>
        </div>

        {/* View Mode Switcher Pills */}
        <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === '3d'
                ? 'bg-[#0E9E83] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>3D Ecosystem</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('split')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'split'
                ? 'bg-[#0B2545] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Problem vs. Solution</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('metrics')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'metrics'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Success Metrics</span>
          </button>
        </div>
      </div>

      {/* Dynamic Animated Content Panels */}
      <AnimatePresence mode="wait">
        {/* ── TAB 1: High-Quality Isometric 3D Illustration (WebP) ── */}
        {activeTab === '3d' && (
          <motion.div
            key="3d"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="space-y-3.5"
          >
            {/* The 3D Illustration Image Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-md bg-gradient-to-b from-slate-50 to-slate-100 group">
              <Image
                src="/images/why-karya-saarthi-3d.webp"
                alt="Karya Saarthi Isometric 3D Tech and Academic Ecosystem Illustration"
                width={1376}
                height={768}
                priority
                className="w-full h-auto aspect-[16/9] object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />

              {/* Floating verified badge in top corner */}
              <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-teal-500/30 flex items-center gap-1.5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span>Tech + Guidance Ecosystem</span>
              </div>
            </div>

            {/* 4 Interactive Feature Chips under the 3D Graphic */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-900 truncate">Academic Guidance</p>
                  <p className="text-[9px] text-slate-500 truncate">PhD Viva Prep</p>
                </div>
              </div>

              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-teal-50 border border-teal-200 text-[#0E9E83] flex items-center justify-center shrink-0">
                  <Code2 className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-900 truncate">Software Build</p>
                  <p className="text-[9px] text-slate-500 truncate">Full-Stack Verified</p>
                </div>
              </div>

              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                  <Compass className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-900 truncate">Saarthi Compass</p>
                  <p className="text-[9px] text-slate-500 truncate">1-on-1 Mentorship</p>
                </div>
              </div>

              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-900 truncate">100% Original</p>
                  <p className="text-[9px] text-slate-500 truncate">Turnitin Certified</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── TAB 2: Problem vs. Solution Split Graphic ── */}
        {activeTab === 'split' && (
          <motion.div
            key="split"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3.5 relative"
          >
            {/* LEFT: The Traditional Dilemma (Red / Dull Slate) */}
            <div className="rounded-2xl p-4 bg-gradient-to-b from-rose-50/70 via-slate-50 to-slate-50/80 border border-rose-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-800 border border-rose-200">
                    <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />
                    <span>Traditional Services</span>
                  </span>
                  <span className="text-[10px] font-mono text-rose-600 font-bold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">
                    High Stress
                  </span>
                </div>

                <div className="my-2.5 p-2.5 rounded-xl bg-white/80 border border-rose-100/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 text-rose-600 font-semibold">
                      <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                      Midnight Deadline Panic
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">11:59 PM</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full w-[85%] animate-pulse" />
                  </div>
                  <p className="text-[10px] text-slate-500 leading-tight">
                    Freelancer uncontactable • Unverified templates • Plagiarism flag risk
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  <li className="flex items-start gap-1.5">
                    <FileX2 className="w-3.5 h-3.5 text-rose-500 mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-slate-900">Black-Box Handoff:</strong> Code delivered without explanation.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-rose-500 mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-slate-900">Ghosted in Viva:</strong> No support when supervisors ask methodology questions.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500 mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-slate-900">Escalating Fees:</strong> Unexpected charges for basic revisions.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-3 pt-2.5 border-t border-rose-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>Confidence in Defense</span>
                <span className="font-bold text-rose-600">Poor (20%)</span>
              </div>
            </div>

            {/* RIGHT: The Karya Saarthi Model (Teal & Navy) */}
            <div className="rounded-2xl p-4 bg-gradient-to-b from-teal-50/80 via-white to-teal-50/40 border border-teal-300 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#0E9E83] text-white shadow-xs">
                    <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
                    <span>With Karya Saarthi</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#0E9E83] font-bold bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200">
                    100% Prepared
                  </span>
                </div>

                <div className="my-2.5 p-2.5 rounded-xl bg-white border border-teal-100 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1 text-teal-700 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0E9E83]" />
                      Milestone 3/3 Verified
                    </span>
                    <span className="text-[10px] text-emerald-700 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Turnitin: 0% Copy
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-600">
                    <span>1-on-1 Walkthrough Booked</span>
                    <span className="text-[#0B2545] font-bold">Live Mentor: Dr. Priya</span>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0E9E83] mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-slate-900">Execution + Comprehension:</strong> Teaching sessions so you master the work.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Users2 className="w-3.5 h-3.5 text-[#0E9E83] mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-slate-900">Direct Specialist Pairing:</strong> Work with PhD researchers &amp; senior devs.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#0E9E83] mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-slate-900">Guaranteed Defense:</strong> Free revisions until fully approved.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-3 pt-2.5 border-t border-teal-100 flex items-center justify-between text-[11px] text-slate-600 font-medium">
                <span>Confidence in Defense</span>
                <span className="font-extrabold text-[#0E9E83] flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Guaranteed 99%
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── TAB 3: Benchmark Metrics ── */}
        {activeTab === 'metrics' && (
          <motion.div
            key="metrics"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5"
          >
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">Benchmark Comparison: Old Way vs. Karya Saarthi</h4>
              <p className="text-[11px] text-slate-500">Based on verified defense feedback across 2,000+ submissions</p>
            </div>

            {/* Metric 1 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">Viva &amp; Defense Readiness</span>
                <span className="text-[#0E9E83]">99% vs 18%</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-24 text-slate-500 truncate">Karya Saarthi:</span>
                  <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-[#0E9E83] rounded-full w-[99%]" />
                  </div>
                  <span className="font-bold text-slate-800 w-8 text-right">99%</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-24 text-slate-400 truncate">Traditional:</span>
                  <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-400 rounded-full w-[18%]" />
                  </div>
                  <span className="font-bold text-rose-600 w-8 text-right">18%</span>
                </div>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">On-Time Submission Guarantee</span>
                <span className="text-[#0E9E83]">100% vs 42%</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-24 text-slate-500 truncate">Karya Saarthi:</span>
                  <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-[#0E9E83] rounded-full w-[100%]" />
                  </div>
                  <span className="font-bold text-slate-800 w-8 text-right">100%</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-24 text-slate-400 truncate">Traditional:</span>
                  <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-400 rounded-full w-[42%]" />
                  </div>
                  <span className="font-bold text-rose-600 w-8 text-right">42%</span>
                </div>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">Turnitin Plagiarism Clearance</span>
                <span className="text-[#0E9E83]">&lt; 5% vs 38% Flag</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-24 text-slate-500 truncate">Karya Saarthi:</span>
                  <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-[#0E9E83] rounded-full w-[96%]" />
                  </div>
                  <span className="font-bold text-emerald-700 w-8 text-right">96%</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-24 text-slate-400 truncate">Traditional:</span>
                  <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-400 rounded-full w-[35%]" />
                  </div>
                  <span className="font-bold text-rose-600 w-8 text-right">35%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Footer Verification Pill */}
      <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between px-1 text-xs text-slate-600">
        <span className="font-semibold text-slate-800 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#0E9E83]" />
          <span>Karya Saarthi Production Standards</span>
        </span>
        <span className="text-emerald-700 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Verified Execution Lab</span>
        </span>
      </div>
    </div>
  )
}
