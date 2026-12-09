'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  FileCheck2,
  Lock,
  LockOpen,
  MessageSquare,
  Milestone,
  ShieldCheck,
  Target,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

type WalkthroughTopic = 'codebase' | 'models' | 'literature'

const WALKTHROUGH_TOPICS: Record<
  WalkthroughTopic,
  {
    label: string
    shortLabel: string
    sessionTag: string
    leadNote: string
    checkpoints: string[]
    icon: React.ComponentType<{ className?: string }>
  }
> = {
  codebase: {
    label: 'Codebase Architecture',
    shortLabel: 'Codebase',
    sessionTag: 'Sessions 1–3 · Live Screen Share',
    leadNote: 'Line-by-line walkthrough of APIs, state flow, and deployment.',
    checkpoints: ['Folder & module logic explained', 'Edge-case & error flow Q&A'],
    icon: Code2,
  },
  models: {
    label: 'Statistical Models',
    shortLabel: 'Models',
    sessionTag: 'Sessions 4–5 · Quantitative Review',
    leadNote: 'Why each test, feature, or estimator was selected for your dataset.',
    checkpoints: ['Assumptions & p-value interpretation', 'Model trade-off defense prep'],
    icon: BarChart3,
  },
  literature: {
    label: 'Literature Methodology',
    shortLabel: 'Literature',
    sessionTag: 'Sessions 6–8 · Viva Mock Prep',
    leadNote: 'Connect research gaps directly to your methodology and citations.',
    checkpoints: ['Research gap justification', 'Panel viva mock questions'],
    icon: BookOpen,
  },
}

const MILESTONE_SPRINTS = [
  {
    id: 'S1',
    title: 'Scope Lock',
    window: 'Day 1–2',
    status: 'Signed Off',
    note: 'Deliverables, tech stack, and acceptance criteria agreed up front.',
    progress: 25,
  },
  {
    id: 'S2',
    title: 'Core Build',
    window: 'Sprint 1',
    status: 'Reviewed',
    note: 'Working architecture & draft methodology shared for midpoint check.',
    progress: 55,
  },
  {
    id: 'S3',
    title: 'Audit & QA',
    window: 'Sprint 2',
    status: 'Verified',
    note: 'Code verification, Turnitin scan, and revision alignment completed.',
    progress: 85,
  },
  {
    id: 'S4',
    title: 'Walkthrough',
    window: 'Final',
    status: 'On Schedule',
    note: '1-on-1 defense coaching & final milestone sign-off with zero surprises.',
    progress: 100,
  },
] as const

export default function WhyChooseKaryaSaarthi() {
  const shouldReduceMotion = useReducedMotion()

  const introSectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const arrowOuterRef = useRef<HTMLDivElement>(null)
  const arrowInnerRef = useRef<HTMLDivElement>(null)
  const arrowAngleRef = useRef<number>(0)
  const lastScrollYRef = useRef<number>(0)

  // Interactive visual-panel states
  const [activeTopic, setActiveTopic] = useState<WalkthroughTopic>('codebase')
  const [activeSprintIdx, setActiveSprintIdx] = useState<number>(2)
  const [scopeMode, setScopeMode] = useState<'feasible' | 'flagged'>('feasible')
  const [vaultStage, setVaultStage] = useState<'nda' | 'transferred'>('nda')

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const chars = headingRef.current.querySelectorAll('.trust-char')
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { y: '115%', opacity: 0 },
            {
              y: '0%',
              opacity: 1,
              duration: 0.9,
              stagger: 0.035,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          )
        }
      }
    }, introSectionRef)

    if (typeof window === 'undefined' || shouldReduceMotion || !arrowInnerRef.current) {
      return () => ctx.revert()
    }

    lastScrollYRef.current = window.scrollY
    const rotateTo = gsap.quickTo(arrowInnerRef.current, 'rotate', {
      duration: 0.45,
      ease: 'power2.out',
    })

    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollYRef.current
      lastScrollYRef.current = currentY

      if (delta !== 0) {
        arrowAngleRef.current -= delta * 0.14
        rotateTo(arrowAngleRef.current)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      ctx.revert()
    }
  }, [shouldReduceMotion])

  const topicData = WALKTHROUGH_TOPICS[activeTopic]
  const TopicIcon = topicData.icon
  const activeSprint = MILESTONE_SPRINTS[activeSprintIdx]

  const differentiatorCards = [
    {
      id: 'walkthroughs',
      category: 'Core Differentiator #1',
      tag: '100% Defense Ready',
      title: 'Relevant Technical Expertise & 1-on-1 Walkthroughs',
      description:
        'Unlike services that dump deliverables and vanish, our subject leads walk you through the codebase, statistical models, and literature methodology in live coaching sessions. You understand every decision, so you defend your work with confidence.',
      features: [
        '6–8 Dedicated Mentorship Sessions Included',
        'Live codebase & statistical model breakdown',
        'Literature gap & methodology defense prep',
        'Panel viva & technical Q&A coaching',
      ],
      ctaLabel: 'Book 1-on-1 Walkthrough',
      href: '/estimate',
      footerNote: '6–8 Dedicated Mentorship Sessions Included',
      renderVisual: () => (
        <div className="h-full w-full bg-[#0F2942] dark:bg-[#071A33] text-white p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, #5eead4 0, #5eead4 1px, transparent 1px, transparent 22px)',
            }}
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between text-xs text-teal-200/90 font-medium mb-4">
              <span className="inline-flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                Interactive Session Preview
              </span>
              <span className="font-mono text-teal-300">LIVE 1:1</span>
            </div>

            <div
              role="tablist"
              aria-label="Walkthrough session focus"
              className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#0B1E33] border border-slate-700/70 mb-4"
            >
              {(Object.keys(WALKTHROUGH_TOPICS) as WalkthroughTopic[]).map((key) => {
                const isSelected = activeTopic === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTopic(key)}
                    className={`px-2 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0D9488] text-white shadow-xs'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {WALKTHROUGH_TOPICS[key].shortLabel}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopic}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl bg-[#153657]/90 dark:bg-[#0D2544] border border-teal-400/25 p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-teal-400/15 border border-teal-400/30 flex items-center justify-center text-teal-300 shrink-0">
                    <TopicIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">{topicData.label}</p>
                    <p className="text-[11px] font-mono text-teal-300/90">{topicData.sessionTag}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{topicData.leadNote}</p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-700/70">
                  {topicData.checkpoints.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 mt-4 pt-3 border-t border-slate-700/70 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 text-teal-300 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              6–8 Mentorship Sessions Included
            </span>
            <span className="font-mono text-emerald-300 font-bold">100% Defense Ready</span>
          </div>
        </div>
      ),
    },
    {
      id: 'roadmaps',
      category: 'Roadmap Milestone',
      tag: '100% on schedule',
      title: 'Structured Milestone Roadmaps',
      description:
        'Every project follows an agreed sprint plan with transparent milestone reviews. Zero last-minute surprises or missed delivery windows.',
      features: [
        'Agreed sprint plan from Day 1',
        'Transparent midpoint & QA reviews',
        'Milestone Progress Tracking',
        'Zero missed delivery windows',
      ],
      ctaLabel: 'See Sprint Workflow',
      href: '/#how-it-works',
      footerNote: 'Milestone Progress Tracking · 100% on schedule',
      renderVisual: () => (
        <div className="h-full w-full bg-gradient-to-br from-amber-50/70 via-white to-teal-50/60 dark:from-[#0D213B] dark:via-[#112D4E] dark:to-[#0A192F] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100/80 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800">
              <Milestone className="w-3.5 h-3.5" aria-hidden="true" />
              Interactive Sprint Tracker
            </span>
            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
              {activeSprint.window}
            </span>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Project milestone checkpoints">
              {MILESTONE_SPRINTS.map((sprint, idx) => {
                const isActive = idx === activeSprintIdx
                const isCompleted = idx <= activeSprintIdx
                return (
                  <button
                    key={sprint.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveSprintIdx(idx)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-50 dark:bg-teal-950/80 border-teal-500 dark:border-teal-400 shadow-xs'
                        : isCompleted
                        ? 'bg-white dark:bg-[#183B6B]/70 border-slate-200 dark:border-slate-600/50 hover:border-teal-300'
                        : 'bg-white/70 dark:bg-[#0D2340] border-slate-200/80 dark:border-slate-700/60 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300">
                        {sprint.id}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isCompleted ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      />
                    </div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                      {sprint.title}
                    </p>
                  </button>
                )
              })}
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0D2340] border border-slate-200/90 dark:border-slate-700/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {activeSprint.id}: {activeSprint.title}
                </span>
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {activeSprint.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeSprint.note}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-4 mt-4 border-t border-slate-200/80 dark:border-slate-700/60">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span className="font-medium">Milestone Progress Tracking</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">100% on schedule</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 via-teal-500 to-emerald-500 rounded-full"
                initial={false}
                animate={{ width: `${activeSprint.progress}%` }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'scoping',
      category: 'Transparent Intake SLA',
      tag: 'Guaranteed Response < 24h',
      title: 'Honest Scoping & SLA',
      description:
        'If a deadline or tech stack is unfeasible, we tell you up front. We value transparent communication over unrealistic promises.',
      features: [
        'Feasibility check before commitment',
        'Up-front tech stack & timeline audit',
        'Guaranteed Response < 24h',
        'Zero hidden scope changes',
      ],
      ctaLabel: 'Request Feasibility Check',
      href: '/estimate',
      footerNote: 'Guaranteed Response < 24h',
      renderVisual: () => (
        <div className="h-full w-full bg-gradient-to-br from-sky-50/75 via-white to-slate-50 dark:from-[#0D213B] dark:via-[#112D4E] dark:to-[#0A192F] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between pb-4 border-b border-dashed border-slate-200 dark:border-slate-700">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-sky-800 dark:text-sky-300">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Intake Verdict Simulation
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-100/80 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 font-mono text-xs font-bold">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              &lt; 24h SLA
            </span>
          </div>

          <div className="my-auto py-4">
            <div className="rounded-2xl bg-white dark:bg-[#0D2340] border border-slate-200 dark:border-slate-700 p-4 sm:p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Select Project Scenario
                </span>
                <div className="inline-flex rounded-lg bg-slate-100 dark:bg-[#112D4E] p-0.5 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    aria-pressed={scopeMode === 'feasible'}
                    onClick={() => setScopeMode('feasible')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      scopeMode === 'feasible'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Realistic
                  </button>
                  <button
                    type="button"
                    aria-pressed={scopeMode === 'flagged'}
                    onClick={() => setScopeMode('flagged')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      scopeMode === 'flagged'
                        ? 'bg-amber-600 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Risky
                  </button>
                </div>
              </div>

              {scopeMode === 'feasible' ? (
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>
                    <strong>Greenlit:</strong> Tech stack verified, timeline realistic, milestone plan locked.
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-300 leading-relaxed">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>
                    <strong>Flagged Up Front:</strong> We propose a phased MVP or decline rather than miss your deadline.
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-300">
            <span>Guaranteed Response &lt; 24h</span>
            <span className="font-mono text-slate-500 dark:text-slate-400">Zero false promises</span>
          </div>
        </div>
      ),
    },
    {
      id: 'turnitin',
      category: 'Originality Audit',
      tag: 'Turnitin Verified Proof',
      title: '100% Original + Turnitin Report',
      description:
        'Every line of code and research paper is built from scratch. We provide verified Turnitin plagiarism (<5%) and humanization reports.',
      features: [
        'Every line of code built from scratch',
        'Verified Turnitin plagiarism (<5%)',
        'Humanization & originality PDF proof',
        'Clean citation & methodology trace',
      ],
      ctaLabel: 'View Quality Standards',
      href: '/about',
      footerNote: 'Turnitin Verified Proof · <5% Similarity',
      renderVisual: () => (
        <div className="h-full w-full bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/50 dark:from-[#0D213B] dark:via-[#112D4E] dark:to-[#0A192F] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
              Originality Audit Lab
            </span>
            <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">Humanized</span>
          </div>

          <div className="my-auto py-4 flex flex-col sm:flex-row items-center gap-5">
            <div
              className="relative w-28 h-28 shrink-0 flex items-center justify-center rounded-full bg-white dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/60 shadow-sm"
              aria-label="Turnitin similarity under 5 percent"
            >
              <svg viewBox="0 0 64 64" className="w-28 h-28 -rotate-90" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  className="text-emerald-100 dark:text-emerald-950"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeDasharray="157"
                  strokeDashoffset="147"
                  strokeLinecap="round"
                  className="text-emerald-600 dark:text-emerald-400"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="text-lg font-extrabold font-mono text-emerald-700 dark:text-emerald-300">&lt;5%</span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">Match</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              <div className="rounded-2xl bg-white dark:bg-[#0D2340] border border-emerald-200/80 dark:border-emerald-700/50 p-3.5">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Code &amp; Prose</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Built from scratch</p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#0D2340] border border-emerald-200/80 dark:border-emerald-700/50 p-3.5">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Deliverable Pack</p>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">PDF Proof Included</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-dashed border-emerald-200 dark:border-emerald-800/70 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Turnitin Verified Proof
            </span>
            <span className="font-mono text-slate-500 dark:text-slate-400">Zero Templates</span>
          </div>
        </div>
      ),
    },
    {
      id: 'nda',
      category: 'Legal & IP Custody',
      tag: 'Encrypted & Milestone Escrow',
      title: 'Strict NDA & 100% IP Ownership',
      description:
        'Your data and code remain completely private. Full intellectual property rights and copyrights are transferred to you upon milestone delivery.',
      features: [
        'Strict bilateral NDA protection',
        'Encrypted private repository & storage',
        'Milestone escrow release protection',
        '100% IP & copyright transfer on delivery',
      ],
      ctaLabel: 'Start Protected Project',
      href: '/estimate',
      footerNote: 'Encrypted & Milestone Escrow',
      renderVisual: () => (
        <div className="h-full w-full bg-gradient-to-br from-teal-50/80 via-white to-slate-50 dark:from-[#0D213B] dark:via-[#112D4E] dark:to-[#0A192F] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100/80 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              IP &amp; Custody Vault
            </span>

            <button
              type="button"
              onClick={() => setVaultStage((prev) => (prev === 'nda' ? 'transferred' : 'nda'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#0D2340] border border-teal-300/80 dark:border-teal-600/60 text-xs font-semibold text-teal-800 dark:text-teal-200 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors cursor-pointer"
              aria-label="Toggle NDA custody and IP transfer preview"
            >
              {vaultStage === 'nda' ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                  <span>NDA Sealed</span>
                </>
              ) : (
                <>
                  <LockOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>100% IP Yours</span>
                </>
              )}
            </button>
          </div>

          <div className="my-auto py-4">
            <div className="rounded-2xl bg-white dark:bg-[#0D2340] border border-teal-200/80 dark:border-slate-700 p-5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-semibold mb-3">
                <span
                  className={
                    vaultStage === 'nda'
                      ? 'text-teal-700 dark:text-teal-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }
                >
                  1. Private NDA Vault
                </span>
                <span
                  className={
                    vaultStage === 'transferred'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }
                >
                  2. Milestone Handover
                </span>
              </div>

              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    vaultStage === 'nda'
                      ? 'w-1/2 bg-teal-600 dark:bg-teal-400'
                      : 'w-full bg-emerald-600 dark:bg-emerald-400'
                  }`}
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {vaultStage === 'nda'
                  ? 'Active project files stay encrypted & isolated. Click "NDA Sealed" to preview handover.'
                  : 'Upon milestone approval, full source code, docs & copyright transfer exclusively to you.'}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-teal-200/70 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-teal-800 dark:text-teal-300">
            <span>Encrypted &amp; Milestone Escrow</span>
            <span className="font-mono text-slate-500 dark:text-slate-400">Zero reuse</span>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section
      id="why-us"
      aria-label="Why Choose Karya Saarthi"
      className="scroll-mt-36 md:scroll-mt-44 bg-slate-50/70 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-x-clip pb-20 md:pb-28"
    >
      {/* ── 1. Editorial Intro Section matching Our Services (GSAP Split-Char + Atmospheric Mesh + Scroll-Scrubbed Arrow) ── */}
      <div
        ref={introSectionRef}
        className="relative w-full min-h-[72vh] sm:min-h-[78vh] flex items-center overflow-x-clip px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 py-20 sm:py-28"
      >
        {/* Soft Blurred Gradient Backdrop matching ServicesBentoGrid */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 left-[6%] w-[36rem] h-[36rem] rounded-full bg-teal-300/35 dark:bg-teal-500/20 blur-[120px]" />
          <div className="absolute top-[12%] left-[34%] w-[40rem] h-[40rem] rounded-full bg-cyan-400/30 dark:bg-cyan-600/20 blur-[130px]" />
          <div className="absolute bottom-[-12%] right-[16%] w-[38rem] h-[38rem] rounded-full bg-emerald-300/35 dark:bg-emerald-500/20 blur-[130px]" />
          <div className="absolute top-[18%] -right-24 w-[34rem] h-[34rem] rounded-full bg-blue-400/30 dark:bg-blue-600/25 blur-[130px]" />
        </div>

        <div className="relative z-10 w-full select-none flex flex-col">
          <div className="relative w-full flex flex-col min-[850px]:block">
            <h2
              ref={headingRef}
              className="text-[clamp(2.5rem,7.8vw,6.8rem)] font-black tracking-[-0.04em] leading-[0.96] text-slate-950 dark:text-white font-heading uppercase max-w-[92%]"
            >
              <span className="block">
                {'BUILT FOR'.split('').map((ch, idx) => (
                  <span key={`bfo-${idx}`} className="split-word inline-block overflow-hidden align-top">
                    <span className="split-char trust-char inline-block will-change-transform">
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  </span>
                ))}
              </span>
              <span className="block min-[850px]:pl-[8%]">
                {'OUTCOMES.'.split('').map((ch, idx) => (
                  <span key={`out-${idx}`} className="split-word inline-block overflow-hidden align-top">
                    <span className="split-char trust-char inline-block will-change-transform">
                      {ch}
                    </span>
                  </span>
                ))}
              </span>
              <span className="block text-[#0D9488] dark:text-teal-300">
                {'DESIGNED FOR TRUST.'.split('').map((ch, idx) => (
                  <span key={`dft-${idx}`} className="split-word inline-block overflow-hidden align-top">
                    <span className="split-char trust-char inline-block will-change-transform">
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  </span>
                ))}
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl">
              Why 2,000+ students, researchers, and enterprises choose our verified collaborative model over traditional agencies.
            </p>

            {/* Outer Arrow Wrapper (Stays Fixed/Stable) */}
            <div
              ref={arrowOuterRef}
              aria-hidden="true"
              className="mt-6 self-end min-[850px]:mt-0 min-[850px]:absolute min-[850px]:bottom-0 min-[850px]:right-0 min-[850px]:h-full flex items-end justify-end pointer-events-none text-slate-950 dark:text-white"
            >
              {/* Inner Arrow Wrapper (Rotates Smoothly In-Place on Scroll) */}
              <div
                ref={arrowInnerRef}
                className="flex items-center justify-center h-28 sm:h-36 min-[850px]:h-[1.75ch] origin-center text-[clamp(3.6rem,10vw,8.5rem)] will-change-transform"
              >
                <svg viewBox="0 0 120 120" fill="currentColor" className="h-full w-auto">
                  <path d="M98 16.5L103.5 22L28.5 97H88V105H15V32H23V91.5L98 16.5Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Full-Width Sticky Stacking Differentiator Cards (Same Scroll-Stacking Architecture as Our Services) ── */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-4 sm:pt-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.01, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full flex flex-col"
        >
          {differentiatorCards.map((card, idx) => {
            const isLast = idx === differentiatorCards.length - 1
            return (
              <article
                key={card.id}
                style={{
                  top: 'calc(var(--navbar-height, 136px) + 16px)',
                  zIndex: idx + 1,
                }}
                className={`sticky w-full min-h-[600px] sm:min-h-[550px] md:h-[480px] lg:h-[520px] rounded-[34px] sm:rounded-[42px] lg:rounded-[48px] bg-white dark:bg-[#112D4E] border border-slate-200/90 dark:border-slate-500/30 p-5 sm:p-8 md:p-9 lg:p-12 shadow-[0_22px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_24px_65px_rgba(3,10,24,0.65)] group overflow-hidden ${
                  isLast ? 'mb-0' : 'mb-[28vh] sm:mb-[32vh]'
                }`}
              >
                <div className="h-full grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 lg:gap-12 items-stretch">
                  {/* Left Side: Badge, Title, Description, Bullet Highlights & CTA */}
                  <div className="md:col-span-6 lg:col-span-6 flex flex-col justify-between min-h-0 order-2 md:order-1">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                        <span className="text-xs sm:text-[13px] font-semibold text-[#0D9488] dark:text-teal-300 tracking-wide">
                          {card.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-teal-200 border border-slate-200/80 dark:border-slate-600/50">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-teal-400" />
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-[28px] lg:text-[34px] font-extrabold tracking-tight text-slate-950 dark:text-white mb-2.5 sm:mb-3.5 group-hover:text-[#0D9488] dark:group-hover:text-teal-300 transition-colors duration-200 font-heading leading-[1.15]">
                        {card.title}
                      </h3>

                      <p className="text-xs sm:text-sm lg:text-[15.5px] text-slate-600 dark:text-slate-300 leading-relaxed mb-4 sm:mb-6 font-normal max-w-xl">
                        {card.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 sm:gap-y-2.5">
                        {card.features.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] lg:text-sm text-slate-700 dark:text-slate-200 font-normal"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-teal-400 shrink-0 mt-1.5 lg:mt-2" />
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3 shrink-0">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-[#0D9488] dark:bg-[#13C6A4] dark:hover:bg-[#10B981] text-white dark:text-[#0B2545] text-xs sm:text-sm font-bold transition-all duration-200 group/cta"
                      >
                        <span>{card.ctaLabel}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover/cta:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
                        {card.footerNote}
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Interactive Proof Visual Panel (Matches ServicesBentoGrid media frame) */}
                  <div className="md:col-span-6 lg:col-span-6 relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-slate-100 dark:bg-[#0D213B] border border-slate-200/75 dark:border-slate-700/60 min-h-[260px] md:h-full order-1 md:order-2">
                    {card.renderVisual()}
                  </div>
                </div>
              </article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
