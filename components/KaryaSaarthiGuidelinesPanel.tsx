'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  ShieldCheck,
  Lock,
  Cpu,
  Zap,
  Palette,
  Wallet,
  Ban,
  Scale,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Mail,
  FileCheck2,
} from 'lucide-react'

type GuidelineSectionKey =
  | 'all'
  | 'privacy'
  | 'solutions'
  | 'express'
  | 'craft'
  | 'wallet'
  | 'prohibited'
  | 'liability'

interface KaryaSaarthiGuidelinesPanelProps {
  compactHeader?: boolean
  showPoliciesLink?: boolean
  initialSection?: GuidelineSectionKey
}

const SECTION_FILTERS: { key: GuidelineSectionKey; label: string; shortLabel: string }[] = [
  { key: 'all', label: 'All 7 Official Guidelines', shortLabel: 'All (7)' },
  { key: 'privacy', label: '1. Universal Privacy', shortLabel: '1. Privacy' },
  { key: 'solutions', label: '2. Saarthi Solutions', shortLabel: '2. Solutions' },
  { key: 'express', label: '3. Saarthi Express', shortLabel: '3. Express' },
  { key: 'craft', label: '4. Saarthi Craft', shortLabel: '4. Craft' },
  { key: 'wallet', label: '5. Wallet & Referrals', shortLabel: '5. Wallet' },
  { key: 'prohibited', label: '6. Prohibited Activities', shortLabel: '6. Prohibited' },
  { key: 'liability', label: '7. Limitation of Liability', shortLabel: '7. Liability' },
]

export default function KaryaSaarthiGuidelinesPanel({
  compactHeader = false,
  showPoliciesLink = true,
  initialSection = 'all',
}: KaryaSaarthiGuidelinesPanelProps) {
  const [activeSection, setActiveSection] = useState<GuidelineSectionKey>(initialSection)

  const show = (key: Exclude<GuidelineSectionKey, 'all'>) =>
    activeSection === 'all' || activeSection === key

  return (
    <section
      id="official-guidelines"
      aria-label="Karya Saarthi Official Policies and Guidelines"
      className="w-full max-w-6xl mx-auto"
    >
      {/* Header Banner */}
      <div
        className={`rounded-3xl bg-white border border-slate-200/90 shadow-xs overflow-hidden relative ${
          compactHeader ? 'p-5 sm:p-7 mb-6' : 'p-6 sm:p-9 mb-8'
        }`}
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#172B45] via-[#159B83] to-[#F2A900]" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-[#159B83]/25 text-[#159B83] text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Karyanex Private Limited • Effective Date: 18 May 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B45] tracking-tight">
              Karya Saarthi:{' '}
              <span className="text-[#159B83]">Official Policies &amp; Guidelines</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
              Transparent operational rules, privacy commitments, revision &amp; support standards,
              shipping &amp; damage terms, wallet usage rules, and compliance policies governing all
              Karya Saarthi divisions.
            </p>
          </div>

          {showPoliciesLink && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/policies?tab=guidelines"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#172B45] hover:bg-[#159B83] text-white text-xs font-bold shadow-xs transition-colors"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Full Policy Center</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
              <Link
                href="/pay"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#172B45] border border-[#159B83]/30 text-xs font-bold transition-colors"
              >
                <span>Secure Checkout →</span>
              </Link>
            </div>
          )}
        </div>

        {/* Interactive Section Filter Pills */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
          {SECTION_FILTERS.map((item) => {
            const isSelected = activeSection === item.key
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveSection(item.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#172B45] text-white border-[#172B45] shadow-xs ring-1 ring-[#F2A900]/40'
                    : 'bg-slate-50 hover:bg-teal-50/70 text-slate-700 hover:text-[#172B45] border-slate-200/90'
                }`}
              >
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 7 Structured Policy Cards */}
      <div className="space-y-6">
        {/* 1. UNIVERSAL PRIVACY POLICY */}
        {show('privacy') && (
          <article className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 rounded-full">
                  Section 1 • Applies to All
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] mt-2">
                  1. Universal Privacy Policy (Applies to All)
                </h3>
                <p className="text-xs font-semibold text-emerald-700 mt-1">
                  Effective Date: 18 May 2026
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200/70 text-[#159B83] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159B83] shrink-0" />
                  A. Information We Collect
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  We collect your <strong className="text-slate-900">Name, Email, Phone Number</strong>,
                  and <strong className="text-slate-900">Project Files (PDFs, Docs, Code)</strong>.
                  For payouts/refunds, we securely collect{' '}
                  <strong className="text-slate-900">PAN, Bank Details, and UPI IDs</strong>. For{' '}
                  <strong className="text-slate-900">Saarthi Craft</strong>, we also collect your{' '}
                  <strong className="text-slate-900">Delivery Address</strong>.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159B83] shrink-0" />
                  B. How We Use Your Data
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
                  <li>To execute and deliver your projects.</li>
                  <li>To process payments via secure gateways (<strong className="text-slate-800">Razorpay</strong>).</li>
                  <li>To track website activity to improve user experience.</li>
                  <li>
                    <strong className="text-slate-900">Strict Confidentiality:</strong> We never sell
                    your data. All project files are protected under strict{' '}
                    <strong className="text-slate-800">Non-Disclosure Agreements (NDAs)</strong>.
                    Only assigned experts have access to your files.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-emerald-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  C. Data Security
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-emerald-900">
                  All files are stored on encrypted cloud servers (
                  <strong className="font-bold">AWS / Supabase</strong>). We do not store payment
                  card details on our servers.
                </p>
              </div>

              <div className="rounded-2xl bg-sky-50/60 border border-sky-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-sky-950 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                  D. Your Rights
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-sky-900">
                  You can request data deletion or export at any time by emailing{' '}
                  <a
                    href="mailto:support@karyasaarthi.com"
                    className="font-bold text-[#0071E3] hover:underline"
                  >
                    support@karyasaarthi.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </article>
        )}

        {/* 2. SAARTHI SOLUTIONS */}
        {show('solutions') && (
          <article className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 rounded-full">
                  Section 2 • Core Digital &amp; Academic Services
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] mt-2">
                  2. Saarthi Solutions (Core Digital &amp; Academic Services)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Web Development, Thesis, AI, Data Science, Marketing, Research &amp; Consulting
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-200/70 text-blue-700 flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45]">A. Scope of Work &amp; Communication</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Every project requires a clear scope document (Requirements) before starting.</li>
                  <li>
                    All communication must happen through official Karya Saarthi channels (
                    <strong className="text-slate-800">CRM, Email, or Official WhatsApp</strong>).
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45]">B. Payment Terms</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Standard projects require a <strong className="text-slate-900">50% advance</strong>{' '}
                    to start. The remaining <strong className="text-slate-900">50%</strong> is due
                    before final file delivery.
                  </li>
                  <li>Work will not begin until the advance is realized.</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-teal-50/60 border border-teal-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-teal-950">C. Revisions &amp; Support</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-teal-900">
                  <li>
                    We offer <strong className="font-bold">Unlimited Revisions</strong> (for
                    academic) and <strong className="font-bold">3–5 Rounds of Revisions</strong>{' '}
                    (for tech/web) until the project matches the agreed scope.
                  </li>
                  <li>
                    <strong className="font-bold">6 Months Free Support:</strong> Post-delivery, we
                    provide 6 months of free technical/academic support for minor bug fixes or
                    queries.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45]">D. Intellectual Property (IP)</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Once <strong className="text-slate-900">100% payment</strong> is cleared, the
                    full copyright and IP of the final deliverable are transferred to the client.
                  </li>
                  <li>We retain the right to use anonymized work in our portfolio.</li>
                </ul>
              </div>

              <div className="md:col-span-2 rounded-2xl bg-sky-50/70 border border-sky-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-sky-950">E. Academic Integrity</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-sky-900">
                  <li>
                    We provide <strong className="font-bold">100% original, plagiarism-free work</strong>{' '}
                    (<strong className="font-bold">Turnitin reports provided</strong>).
                  </li>
                  <li>
                    Our work is meant for <strong className="font-bold">Reference and Guidance only</strong>.
                    The student is solely responsible for adhering to their university&apos;s
                    submission rules. We do not guarantee grades.
                  </li>
                </ul>
              </div>
            </div>
          </article>
        )}

        {/* 3. SAARTHI EXPRESS */}
        {show('express') && (
          <article className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-full">
                  Section 3 • Urgent 1–24 Hour Services
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] mt-2">
                  3. Saarthi Express (Urgent 1–24 Hour Services)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Urgent PPTs, Formatting, Bug Fixes, Rapid Academic &amp; Technical Turnarounds
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-700 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45]">A. Turnaround Time</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Saarthi Express is designed for <strong className="text-slate-900">1 to 24-hour delivery</strong>.
                  </li>
                  <li>
                    The turnaround timer starts only after <strong className="text-slate-900">full payment</strong>{' '}
                    is received and all necessary files/requirements are provided by the client.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45]">B. Scope &amp; Acceptance</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    We only accept urgent projects that are technically feasible within the given
                    timeframe.
                  </li>
                  <li>
                    The scope is strictly limited to what is agreed upon in the chat/email. Any new
                    addition will require extra time and cost.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-amber-950">C. Cancellation &amp; Refunds</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-amber-950/90">
                  <li>
                    <strong className="font-bold">Strict Policy:</strong> Once the Saarthi Express
                    order is confirmed and work has started, the payment is{' '}
                    <strong className="font-bold">100% Non-Refundable</strong>.
                  </li>
                  <li>
                    If we fail to deliver within the promised timeframe due to our error, a{' '}
                    <strong className="font-bold">partial or full refund</strong> will be processed
                    immediately.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5 space-y-2">
                <h4 className="font-bold text-[#172B45]">D. Quality Check</h4>
                <p className="leading-relaxed">
                  While work is done at high speed, it passes a basic quality check. Complex,
                  multi-month projects cannot be squeezed into 24 hours.
                </p>
              </div>
            </div>
          </article>
        )}

        {/* 4. SAARTHI CRAFT */}
        {show('craft') && (
          <article className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/70 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 px-2.5 py-0.5 rounded-full">
                  Section 4 • Handmade Models &amp; Physical Files
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] dark:text-white mt-2">
                  4. Saarthi Craft (Handmade Models &amp; Physical Files)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Science Models, B.Ed Files, Nursing Models, TLM Aids &amp; Customized Handmade Crafts
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/70 dark:border-emerald-700/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Palette className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <div className="bg-slate-50 border border-slate-200/80 dark:bg-slate-800/80 dark:border-slate-700/70 rounded-xl p-5 space-y-2">
                <h4 className="text-slate-900 dark:text-white font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>A. Production &amp; Delivery Time</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-200">
                  <li>
                    Handmade projects take <strong className="text-slate-900 dark:text-white font-bold">3–7 working days</strong>{' '}
                    to create (depending on complexity).
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white font-bold">Saarthi Express (1–24 hr)</strong> does not
                    apply to physical models.
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 dark:bg-slate-800/80 dark:border-slate-700/70 rounded-xl p-5 space-y-2">
                <h4 className="text-slate-900 dark:text-white font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>B. Delivery &amp; Shipping Charges</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-200">
                  <li>
                    <strong className="text-slate-900 dark:text-white font-bold">Shipping charges are NOT included</strong> in
                    the project price. They are calculated separately based on weight, size,
                    fragility of the model, and delivery pin code.
                  </li>
                  <li>
                    We use trusted third-party courier partners and are not responsible for courier
                    delays (e.g., natural disasters, strikes).
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white font-bold">Bulk/Custom Orders:</strong> Large orders
                    (like 100+ files for a college) qualify for special bulk pricing and longer
                    timelines.
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 dark:bg-slate-800/80 dark:border-slate-700/70 rounded-xl p-5 space-y-2">
                <h4 className="text-slate-900 dark:text-white font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>C. Damage &amp; Return Policy</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-200">
                  <li>
                    <strong className="font-bold text-slate-900 dark:text-white">Fragile Items:</strong> Models are packed securely
                    (bubble wrap/thermocol). If a model arrives broken/damaged, the client must
                    record an <strong className="font-bold text-slate-900 dark:text-white">unboxing video</strong> and share it
                    within <strong className="font-bold text-slate-900 dark:text-white">24 hours of delivery</strong>.
                  </li>
                  <li>
                    We will either repair the model or provide a partial refund for the damaged
                    part. Returns are not accepted for minor cosmetic wear and tear.
                  </li>
                  <li>
                    Customized physical files (like B.Ed handwritten files) cannot be returned or
                    refunded once delivered, as they cannot be resold.
                  </li>
                </ul>
              </div>
            </div>
          </article>
        )}

        {/* 5. KARYA SAARTHI WALLET & PROMOTIONS */}
        {show('wallet') && (
          <article className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 border border-purple-200/70 px-2.5 py-0.5 rounded-full">
                  Section 5 • Wallet, Bonus &amp; Referrals
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] mt-2">
                  5. Karya Saarthi Wallet &amp; Promotions
                </h3>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-purple-50 border border-purple-200/70 text-purple-700 flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
              <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/80 p-4 sm:p-5">
                <h4 className="font-bold text-emerald-950 mb-1.5">₹500 Welcome Bonus</h4>
                <p className="text-emerald-900 leading-relaxed">
                  First-time users who create an account and log in receive{' '}
                  <strong className="font-bold">₹500</strong> in their Karya Saarthi Wallet.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5">
                <h4 className="font-bold text-[#172B45] mb-1.5">Usage Rules</h4>
                <p className="leading-relaxed">
                  The wallet amount can only be used to book projects on the platform. It{' '}
                  <strong className="text-slate-900">cannot be withdrawn as cash</strong>.
                </p>
              </div>

              <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-4 sm:p-5">
                <h4 className="font-bold text-rose-950 mb-1.5">Anti-Abuse Policy</h4>
                <p className="text-rose-900 leading-relaxed">
                  Creating multiple fake accounts, using VPNs to bypass region limits, or using bot
                  scripts to claim the bonus will lead to an{' '}
                  <strong className="font-bold">immediate account ban</strong> and forfeiture of the
                  wallet balance.
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50/60 border border-amber-200/80 p-4 sm:p-5">
                <h4 className="font-bold text-amber-950 mb-1.5">Referral Codes (10% Commission)</h4>
                <p className="text-amber-950/90 leading-relaxed">
                  Users/Influencers get a <strong className="font-bold">10% commission</strong> when
                  their code is used. Fake bookings (booked just to get commission and then
                  canceled) will be penalized.
                </p>
              </div>
            </div>
          </article>
        )}

        {/* 6. PROHIBITED ACTIVITIES (ZERO TOLERANCE) */}
        {show('prohibited') && (
          <article className="rounded-3xl bg-white border border-rose-200/80 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-rose-100 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                  Section 6 • Zero Tolerance
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] mt-2">
                  6. Prohibited Activities (Zero Tolerance)
                </h3>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                <Ban className="w-5 h-5" />
              </div>
            </div>

            <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-5 space-y-3">
              <p className="text-xs sm:text-sm font-bold text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                Karya Saarthi will immediately terminate accounts and report to authorities if users
                attempt to use our services for:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-rose-900">
                <li>Hacking, malware creation, or cyberattacks.</li>
                <li>Writing fake research data or creating forged academic certificates.</li>
                <li>Harassing, abusing, or threatening our experts, interns, or support staff.</li>
                <li>Uploading copyrighted material without permission.</li>
              </ul>
            </div>
          </article>
        )}

        {/* 7. LIMITATION OF LIABILITY */}
        {show('liability') && (
          <article className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                  Section 7 • Legal Boundaries
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#172B45] mt-2">
                  7. Limitation of Liability
                </h3>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200 text-[#172B45] flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#159B83] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#172B45]">Independent Provider:</strong> Karya Saarthi is
                  an independent service provider. We are not affiliated with any University or
                  Government body.
                </span>
              </li>
              <li className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#159B83] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#172B45]">Post-Delivery Outcomes:</strong> We are not
                  liable for any financial loss, business failure, or academic penalty (like failing
                  a viva) incurred by the client after delivery.
                </span>
              </li>
              <li className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-2.5">
                <Scale className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span className="text-amber-950">
                  <strong className="font-bold">Liability Cap:</strong> Our maximum liability in any
                  dispute is strictly limited to the amount paid by the client for that specific
                  project.
                </span>
              </li>
            </ul>
          </article>
        )}
      </div>
    </section>
  )
}
