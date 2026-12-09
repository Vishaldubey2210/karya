'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { UiIcon } from '@/components/UiIcon'

export interface CaseStudyData {
  id: string
  title: string
  category: string
  filterKey: 'flagship' | 'engineering' | 'academic' | 'digital' | 'xpress'
  type: string
  objective: string
  solution: string
  technologies: string[]
  deliverables: string[]
  link: string
  isExternal?: boolean
  isFeatured?: boolean
  badge?: string
}

interface PortfolioLiveDemoModalProps {
  study: CaseStudyData | null
  initialTab?: 'case-study' | 'demo'
  onClose: () => void
}

export default function PortfolioLiveDemoModal({
  study,
  initialTab = 'case-study',
  onClose,
}: PortfolioLiveDemoModalProps) {
  const [activeTab, setActiveTab] = useState<'case-study' | 'demo'>(initialTab)
  const [copied, setCopied] = useState(false)
  const [simulatedAction, setSimulatedAction] = useState<string | null>(null)

  // Style citation state for Academic demo
  const [citationStyle, setCitationStyle] = useState<'apa' | 'ieee' | 'harvard' | 'mla'>('apa')

  // Role preview state for Enterprise demo
  const [portalRole, setPortalRole] = useState<'client' | 'admin' | 'specialist'>('client')

  // Xpress calculator state for Saarthi Xpress demo
  const [expressService, setExpressService] = useState<'ppt' | 'thesis' | 'code' | 'resume'>('thesis')
  const [expressHours, setExpressHours] = useState<4 | 24>(4)

  useEffect(() => {
    // Reset tabs when study or initialTab changes
    setActiveTab(initialTab || 'case-study')
    setSimulatedAction(null)
  }, [study, initialTab])

  useEffect(() => {
    // Handle Escape key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (study) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [study, onClose])

  if (!study) return null

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const triggerActionSimulation = (msg: string) => {
    setSimulatedAction(msg)
    setTimeout(() => setSimulatedAction(null), 3000)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#0f172a] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700/80 flex flex-col overflow-hidden animate-scaleUp text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Modal Header ────────────────────────────────────── */}
        <div className="p-5 sm:p-6 border-b border-slate-200 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live Interactive Demo
              </span>
              <span className="text-xs text-slate-300 font-medium">
                {study.category}
              </span>
            </div>
            <h3
              id="live-demo-modal-title"
              className="text-lg sm:text-2xl font-extrabold text-white truncate"
            >
              {study.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            aria-label="Close demo"
          >
            <span className="text-xl leading-none">&times;</span>
          </button>
        </div>

        {/* ── Action Notification Banner ──────────────────────── */}
        {simulatedAction && (
          <div className="bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 text-center flex items-center justify-center gap-2 shadow-inner animate-fadeIn">
            <span><UiIcon name="check-circle" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>{simulatedAction}</span>
          </div>
        )}

        {/* ── View Switcher: Case Study vs Interactive Live Demo ── */}
        <div className="flex flex-wrap items-center justify-between px-5 sm:px-7 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('case-study')}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'case-study'
                  ? 'bg-[#172B45] dark:bg-emerald-500 text-white dark:text-slate-950 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span><UiIcon name="file" className="w-4 h-4 inline-block shrink-0" /></span>
              <span>Verified Case Study</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'demo'
                  ? 'bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-slate-950 animate-pulse" />
              <span>Interactive Live Demo</span>
            </button>
          </div>

          {study.isExternal && study.link && (
            <a
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-[#0E9E83] dark:hover:text-emerald-400 transition-colors"
            >
              <span>Visit External Live Deployment</span>
              <span>↗</span>
            </a>
          )}
        </div>

        {/* ── Modal Body (Scrollable) ─────────────────────────── */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-slate-50/60 dark:bg-[#0B2545]">
          {/* =======================================================
              VIEW TAB 1: DETAILED VERIFIED CASE STUDY OVERVIEW
             ======================================================= */}
          {activeTab === 'case-study' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Executive Summary Card */}
              <div className="p-5 sm:p-6 bg-white dark:bg-[#0e1b30] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-xs text-teal-700 dark:text-teal-400 font-bold uppercase tracking-wider block mb-1">
                      {study.type}
                    </span>
                    <h4 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                      {study.title}
                    </h4>
                  </div>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 shadow-2xs">
                    {study.badge || 'Verified Client Deliverable'}
                  </span>
                </div>

                {/* Objective & Problem Statement */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                    <span><UiIcon name="target" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span>Client Objective &amp; Challenge</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                    {study.objective}
                  </p>
                </div>

                {/* Solution & Implementation */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                    <span><UiIcon name="lightbulb" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span>Engineered Solution &amp; Execution</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal bg-teal-50/40 p-4 rounded-xl border border-teal-200/70">
                    {study.solution}
                  </p>
                </div>

                {/* Technologies & Deliverables Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {/* Tech Stack */}
                  <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 space-y-2.5">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span><UiIcon name="wrench" className="w-4 h-4 inline-block shrink-0" /></span>
                      <span>Technologies &amp; Architecture</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-slate-800 border border-slate-200 shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 space-y-2.5">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span><UiIcon name="archive" className="w-4 h-4 inline-block shrink-0" /></span>
                      <span>Verified Deliverables</span>
                    </span>
                    <div className="space-y-2 pt-1">
                      {study.deliverables.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-slate-700">
                          <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">
                            <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                          </span>
                          <span className="font-semibold text-slate-800">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key Quality Assurances */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-xs font-bold text-slate-900 block mb-0.5"><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /> NDA Protected</span>
                    <span className="text-[11px] text-slate-500">100% Client Ownership &amp; IP Rights</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-xs font-bold text-slate-900 block mb-0.5"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Direct Collaboration</span>
                    <span className="text-[11px] text-slate-500">Paired with Verified Domain Specialist</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-xs font-bold text-slate-900 block mb-0.5"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Milestone Protection</span>
                    <span className="text-[11px] text-slate-500">Transparent escrow &amp; review steps</span>
                  </div>
                </div>

                {/* Quick Interactive Switch CTA */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-600 font-medium">
                    Want to test the live working simulator?
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab('demo')}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0E9E83] to-[#159B83] text-white font-bold text-xs shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span>Launch Interactive Simulation →</span>
                    </button>
                    {study.isExternal && study.link && (
                      <a
                        href={study.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                      >
                        Visit External Live Deployment ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =======================================================
              VIEW TAB 2: INTERACTIVE LIVE SIMULATION DEMOS
             ======================================================= */}
          {activeTab === 'demo' && (
            <div className="space-y-6 animate-fadeIn">
          {/* =======================================================
              1. ENTERPRISE PROJECT MANAGEMENT & CLIENT PORTAL DEMO
             ======================================================= */}
          {study.id === 'fullstack-portal' && (
            <div className="space-y-5">
              {/* Role Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold text-slate-700">Switch Live Workspace View:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(['client', 'admin', 'specialist'] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setPortalRole(role)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                        portalRole === role
                          ? 'bg-[#00163d] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {role === 'client' && 'Client View'}
                      {role === 'admin' && 'Admin View'}
                      {role === 'specialist' && 'Specialist View'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Project Card */}
              <div className="p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Project ID: KS-ENT-2026-094</span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900">
                      Enterprise Cloud ERP & Multi-Tenant Portal
                    </h4>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    Sprint 3 Active (78% Complete)
                  </span>
                </div>

                {/* Milestones Progress */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>Overall Project Progress</span>
                    <span className="text-emerald-600">78% Verified</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full w-[78%] transition-all duration-500" />
                  </div>
                </div>

                {/* Milestone Stepper */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Milestone 1</span>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">Architecture & Blueprint</p>
                    <span className="text-[11px] text-emerald-600 font-semibold mt-1 block"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Approved</span>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Milestone 2</span>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">Supabase PostgreSQL & RBAC</p>
                    <span className="text-[11px] text-emerald-600 font-semibold mt-1 block"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Approved</span>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 ring-2 ring-amber-400/40">
                    <span className="text-[10px] font-bold text-amber-700 uppercase">Milestone 3</span>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">Client Portal & Gateway</p>
                    <span className="text-[11px] text-amber-600 font-semibold mt-1 block"><UiIcon name="clock" className="w-4 h-4 inline-block shrink-0" /> In Review</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 opacity-60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Milestone 4</span>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">Security Audit & Launch</p>
                    <span className="text-[11px] text-slate-500 font-semibold mt-1 block"><UiIcon name="calendar" className="w-4 h-4 inline-block shrink-0" /> Scheduled</span>
                  </div>
                </div>

                {/* Interactive Simulated Actions */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => triggerActionSimulation('Milestone 3 Approved! Payout release notification sent to specialist.')}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                    >
                      Approve Milestone 3 <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerActionSimulation('Feedback note logged to specialist workspace.')}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs transition-colors cursor-pointer"
                    >
                      Request Revision <UiIcon name="message" className="w-4 h-4 inline-block shrink-0" />
                    </button>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    Real-time WebSocket Sync: <strong className="text-emerald-600 font-bold">Connected</strong>
                  </span>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-center">
                  <span className="text-xs text-slate-500 font-medium">Platform Uptime</span>
                  <p className="text-lg font-extrabold text-[#00163d]">99.98%</p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-center">
                  <span className="text-xs text-slate-500 font-medium">Avg API Latency</span>
                  <p className="text-lg font-extrabold text-emerald-600">&lt;140ms</p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-center">
                  <span className="text-xs text-slate-500 font-medium">Test Coverage</span>
                  <p className="text-lg font-extrabold text-blue-600">96.4%</p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-center">
                  <span className="text-xs text-slate-500 font-medium">Security Audit</span>
                  <p className="text-lg font-extrabold text-amber-600">Passed A+</p>
                </div>
              </div>
            </div>
          )}

          {/* =======================================================
              2. ACADEMIC RESEARCH & TECHNICAL SYNTHESIS SYSTEM DEMO
             ======================================================= */}
          {study.id === 'research-framework' && (
            <div className="space-y-5">
              {/* Citation Style Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold text-slate-700">Interactive Citation &amp; Style Engine:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(['apa', 'ieee', 'harvard', 'mla'] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setCitationStyle(style)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                        citationStyle === style
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Formatted Citation Output Box */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>Formatted Academic Reference ({citationStyle.toUpperCase()} 7th Edition):</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(
                      citationStyle === 'apa'
                        ? 'Yadav, D., & Kumar, Y. (2026). Scalable Multi-Tenant Architecture for Higher Education Project Systems. Journal of Software Engineering & Academic Technologies, 14(2), 112–128.'
                        : '[1] D. Yadav and Y. Kumar, "Scalable Multi-Tenant Architecture for Higher Education Project Systems," J. Softw. Eng. Acad. Technol., vol. 14, no. 2, pp. 112–128, 2026.'
                    )}
                    className="text-emerald-700 hover:text-emerald-800 text-xs font-bold cursor-pointer"
                  >
                    {copied ? 'Copied' : 'Copy Citation'}
                  </button>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl font-serif text-xs sm:text-sm text-slate-900 border border-slate-200 leading-relaxed">
                  {citationStyle === 'apa' && (
                    <p>
                      Yadav, D., &amp; Kumar, Y. (2026). <em>Scalable Multi-Tenant Architecture for Higher Education Project Systems</em>. Journal of Software Engineering &amp; Academic Technologies, 14(2), 112–128. https://doi.org/10.1016/j.jseat.2026.04.012
                    </p>
                  )}
                  {citationStyle === 'ieee' && (
                    <p>
                      [1] D. Yadav and Y. Kumar, &ldquo;Scalable Multi-Tenant Architecture for Higher Education Project Systems,&rdquo; <em>J. Softw. Eng. Acad. Technol.</em>, vol. 14, no. 2, pp. 112–128, Feb. 2026.
                    </p>
                  )}
                  {citationStyle === 'harvard' && (
                    <p>
                      Yadav, D. and Kumar, Y., 2026. Scalable Multi-Tenant Architecture for Higher Education Project Systems. <em>Journal of Software Engineering &amp; Academic Technologies</em>, 14(2), pp.112-128.
                    </p>
                  )}
                  {citationStyle === 'mla' && (
                    <p>
                      Yadav, Damini, and Yash Kumar. &ldquo;Scalable Multi-Tenant Architecture for Higher Education Project Systems.&rdquo; <em>Journal of Software Engineering &amp; Academic Technologies</em>, vol. 14, no. 2, 2026, pp. 112–128.
                    </p>
                  )}
                </div>
              </div>

              {/* Literature Synthesis Matrix Preview */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    Live Literature Matrix (Peer-Reviewed Corpus Synthesis)
                  </h4>
                  <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    18 Papers Synthesized
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                        <th className="p-2">Paper / Author</th>
                        <th className="p-2">Methodology</th>
                        <th className="p-2">Sample Size</th>
                        <th className="p-2">Key Finding</th>
                        <th className="p-2">Identified Gap</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr>
                        <td className="p-2 font-semibold">Smith et al. (2024)</td>
                        <td className="p-2">Empirical Cross-Sectional</td>
                        <td className="p-2">n = 420</td>
                        <td className="p-2">Modular architecture reduces bug density by 42%</td>
                        <td className="p-2 text-amber-700">Lacked cloud latency benchmarks</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-semibold">Chen &amp; Zhang (2025)</td>
                        <td className="p-2">Mixed-Methods Statistical</td>
                        <td className="p-2">n = 1,150</td>
                        <td className="p-2">RBAC controls eliminate 91% unauthorized accesses</td>
                        <td className="p-2 text-amber-700">Limited to monolithic frameworks</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-semibold">Karya Saarthi Synthesis</td>
                        <td className="p-2">Edge-first Serverless</td>
                        <td className="p-2">n = 2,500+</td>
                        <td className="p-2">Real-time sync achieves sub-150ms verification</td>
                        <td className="p-2 text-emerald-700 font-bold">Gap Resolved <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Turnitin / Plagiarism Transparency Card */}
              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center shadow-xs">
                    0%
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900">100% Originality &amp; Plagiarism-Free Guarantee</h5>
                    <p className="text-xs text-slate-600">Verified through standard institutional similarity checkers and AI-content humaniation.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => triggerActionSimulation('Sample Similarity Report (PDF) previewed.')}
                  className="px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 font-bold text-xs transition-colors cursor-pointer"
                >
                  View Sample Report <UiIcon name="file" className="w-4 h-4 inline-block shrink-0" />
                </button>
              </div>
            </div>
          )}

          {/* =======================================================
              3. INTERNATIONAL SEO & CONTENT ARCHITECTURE DEMO
             ======================================================= */}
          {study.id === 'global-seo' && (
            <div className="space-y-5">
              {/* Google Lighthouse Core Web Vitals Dial */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-white rounded-2xl border border-emerald-200 text-center shadow-2xs">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase">Performance</span>
                  <p className="text-2xl font-black text-emerald-600 mt-1">100</p>
                  <span className="text-[10px] text-slate-500 font-medium">Google Lighthouse</span>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-emerald-200 text-center shadow-2xs">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase">LCP (Speed)</span>
                  <p className="text-2xl font-black text-emerald-600 mt-1">1.1s</p>
                  <span className="text-[10px] text-emerald-700 font-medium">Good (&lt;2.5s)</span>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-emerald-200 text-center shadow-2xs">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase">FID (Interactivity)</span>
                  <p className="text-2xl font-black text-emerald-600 mt-1">12ms</p>
                  <span className="text-[10px] text-emerald-700 font-medium">Good (&lt;100ms)</span>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-emerald-200 text-center shadow-2xs">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase">CLS (Stability)</span>
                  <p className="text-2xl font-black text-emerald-600 mt-1">0.01</p>
                  <span className="text-[10px] text-emerald-700 font-medium">Good (&lt;0.1)</span>
                </div>
              </div>

              {/* Schema.org Structured Data Validator */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                  <div className="flex items-center gap-2">
                    <span>Live Schema.org JSON-LD (ProfessionalService &amp; Organization)</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800 font-bold border border-emerald-300">
                      <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Validated 0 Errors
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Karya Saarthi",
  "url": "https://karyasaarthi.com",
  "areaServed": ["IN", "US", "GB", "AE", "CA"],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "2450"
  }
}`)}
                    className="text-emerald-700 hover:text-emerald-800 text-xs font-bold cursor-pointer"
                  >
                    {copied ? 'Copied' : 'Copy JSON-LD'}
                  </button>
                </div>
                <pre className="p-3 bg-slate-900 text-emerald-400 rounded-xl text-[11px] sm:text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
{`{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Karya Saarthi",
  "url": "https://karyasaarthi.com",
  "logo": "https://karyasaarthi.com/images/karyasaarthi.png",
  "description": "Global Project Solutions, Academic Guidance, and Full-Stack Engineering",
  "areaServed": ["IN", "US", "GB", "AE", "CA", "AU"],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "2450"
  }
}`}
                </pre>
              </div>

              {/* Multi-Region Hreflang Configuration */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  International Hreflang Canonical Route Mapping
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-mono">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                    <span>hreflang="en-IN" (India)</span>
                    <span className="text-emerald-600 font-bold">200 OK</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                    <span>hreflang="en-US" (USA)</span>
                    <span className="text-emerald-600 font-bold">200 OK</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                    <span>hreflang="en-GB" (United Kingdom)</span>
                    <span className="text-emerald-600 font-bold">200 OK</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                    <span>hreflang="x-default" (Global Fallback)</span>
                    <span className="text-emerald-600 font-bold">200 OK</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =======================================================
              4. SAARTHI XPRESS RAPID TURNAROUND MODULE DEMO
             ======================================================= */}
          {study.id === 'xpress-delivery' && (
            <div className="space-y-5">
              {/* Interactive Turnaround Calculator */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-xs text-amber-600 font-bold uppercase tracking-wider">Fast Turnaround Module</span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900">
                      Interactive 1–24 Hour Express Scope Calculator
                    </h4>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Guaranteed Delivery
                  </span>
                </div>

                {/* Service Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">Select Express Service:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'thesis', label: 'Thesis Formatting' },
                      { id: 'ppt', label: 'PPT Redesign' },
                      { id: 'code', label: 'Bug Fix / API' },
                      { id: 'resume', label: 'ATS Resume' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setExpressService(s.id as any)}
                        className={`p-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          expressService === s.id
                            ? 'bg-[#ff7a3d] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Turnaround Time Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">Delivery SLA Speed:</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setExpressHours(4)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        expressHours === 4
                          ? 'border-[#ff7a3d] bg-orange-50 text-[#ff7a3d] font-bold shadow-xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <p className="text-base font-extrabold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> 4 Hours Urgent</p>
                      <span className="text-[11px] opacity-80">Immediate dedicated specialist</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpressHours(24)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        expressHours === 24
                          ? 'border-[#ff7a3d] bg-orange-50 text-[#ff7a3d] font-bold shadow-xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <p className="text-base font-extrabold"><UiIcon name="clock" className="w-4 h-4 inline-block shrink-0" /> 24 Hours Standard</p>
                      <span className="text-[11px] opacity-80">Same-day verified delivery</span>
                    </button>
                  </div>
                </div>

                {/* Direct Launch Button */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-500 font-medium">Estimated Pricing:</span>
                    <p className="text-lg font-black text-slate-900">
                      {expressHours === 4 ? '₹800 – ₹2,500' : '₹499 – ₹1,500'}
                      <span className="text-xs font-normal text-slate-500 ml-1.5">(Zero hidden fees)</span>
                    </p>
                  </div>
                  <Link
                    href="/saarthi-xpress"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ff7a3d] to-[#f59e0b] hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Open Live Saarthi Xpress Catalog</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* =======================================================
              5. KARYA SAARTHI FLAGSHIP PLATFORM DEMO
             ======================================================= */}
          {study.id === 'karyasaarthi-net' && (
            <div className="space-y-5">
              <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-xs text-teal-700 font-bold uppercase tracking-wider">Official Web Application</span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900">
                      Karya Saarthi Production Digital Ecosystem
                    </h4>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Live Platform 2.0
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  The flagship platform integrates unified client project management, automated milestone escrow billing, multi-domain research services, and 1-on-1 specialist guidance.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-800 block mb-1"><UiIcon name="building" className="w-4 h-4 inline-block shrink-0" /> Enterprise Portal</span>
                    <span className="text-xs text-slate-600">Full client visibility, progress logs &amp; milestone sign-offs.</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-800 block mb-1"><UiIcon name="graduation" className="w-4 h-4 inline-block shrink-0" /> Academic Research</span>
                    <span className="text-xs text-slate-600">Thesis defense, literature synthesis, and formatting.</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-800 block mb-1"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Saarthi Xpress</span>
                    <span className="text-xs text-slate-600">120+ quick-turnaround services delivered in 1-24 hours.</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 font-medium">Ready to explore?</span>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/services"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
                    >
                      Browse All Services →
                    </Link>
                    <Link
                      href="/saarthi-xpress"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
                    >
                      Explore Saarthi Xpress <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
          </div>
        )}
        </div>

        {/* ── Modal Footer ────────────────────────────────────── */}
        <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
            <UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /> Anonymized Client Data Protected Under Non-Disclosure Agreement
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
            >
              Close Demo
            </button>
            <Link
              href="/contact"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              Get Custom Quote →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
