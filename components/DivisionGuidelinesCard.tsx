'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Cpu,
  Palette,
  Zap,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'

export type DivisionGuidelineType = 'solutions' | 'craft' | 'express'

interface DivisionGuidelinesCardProps {
  division: DivisionGuidelineType
  /** 'strip' shows a compact top bar that expands inline; 'full' shows the complete section open by default */
  variant?: 'strip' | 'full'
  onOpenAllPolicies?: () => void
  className?: string
}

const DIVISION_META: Record<
  DivisionGuidelineType,
  {
    id: string
    badge: string
    title: string
    subtitle: string
    quickSummary: string
    accentBar: string
    badgeClass: string
    iconBgClass: string
    stripBgClass: string
    btnClass: string
    Icon: typeof Cpu
  }
> = {
  solutions: {
    id: 'saarthi-solutions-guidelines',
    badge: 'Section 2 • Saarthi Solutions Official Guidelines',
    title: 'Saarthi Solutions — Official Guidelines',
    subtitle: 'Core Digital & Academic Services (Web Development, Thesis, AI, Marketing, etc.)',
    quickSummary:
      '50% Advance / 50% Before Delivery • Unlimited Academic & 3–5 Tech Revisions • 6 Months Free Support • 100% Plagiarism-Free (Turnitin)',
    accentBar: 'from-[#172B45] via-[#159B83] to-[#F2A900]',
    badgeClass: 'text-blue-700 bg-blue-50 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
    iconBgClass: 'bg-blue-50 border-blue-200/80 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
    stripBgClass: 'bg-white dark:bg-slate-900/90 border-[#172B45]/15 dark:border-slate-800 hover:border-[#159B83]/60 dark:hover:border-emerald-500/60',
    btnClass: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 font-semibold',
    Icon: Cpu,
  },
  craft: {
    id: 'saarthi-craft-guidelines',
    badge: 'Section 4 • Saarthi Craft Official Guidelines',
    title: 'Saarthi Craft — Official Guidelines',
    subtitle: 'Handmade Models & Physical Files (Science Models, B.Ed Files, Nursing Models, etc.)',
    quickSummary:
      '3–7 Working Days Production • Shipping Charged Separately • 24-Hr Unboxing Video for Damaged Fragile Models • Custom Files Non-Returnable',
    accentBar: 'from-[#159B83] via-[#172B45] to-[#F2A900]',
    badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    iconBgClass: 'bg-emerald-50 border-emerald-200/80 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    stripBgClass: 'bg-white dark:bg-slate-900/90 border-[#159B83]/25 dark:border-slate-800 hover:border-[#159B83] dark:hover:border-emerald-500/60',
    btnClass: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 font-semibold',
    Icon: Palette,
  },
  express: {
    id: 'saarthi-express-guidelines',
    badge: 'Section 3 • Saarthi Express Official Guidelines',
    title: 'Saarthi Express — Official Guidelines',
    subtitle: 'Urgent 1–24 Hour Services (Urgent PPTs, Formatting, Bug Fixes, Rapid Delivery)',
    quickSummary:
      '1–24 Hour Delivery Timer Starts After Full Payment + Files • 100% Non-Refundable Once Work Starts • Immediate Refund If Our Delay',
    accentBar: 'from-orange-500 via-amber-500 to-[#172B45]',
    badgeClass: 'text-amber-800 bg-amber-50 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    iconBgClass: 'bg-amber-50 border-amber-200/80 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    stripBgClass: 'bg-white dark:bg-slate-900/90 border-amber-300/80 dark:border-slate-800 hover:border-orange-500 dark:hover:border-amber-500/60',
    btnClass: 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white dark:from-amber-500 dark:to-orange-500 dark:text-slate-950 font-semibold',
    Icon: Zap,
  },
}

function DivisionDetailsBody({ division }: { division: DivisionGuidelineType }) {
  if (division === 'solutions') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
          <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#159B83] dark:text-emerald-400 shrink-0" />
            A. Scope of Work &amp; Communication
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
            <li>Every project requires a clear scope document (Requirements) before starting.</li>
            <li>
              All communication must happen through official Karya Saarthi channels (
              <strong className="text-slate-800 dark:text-white font-bold">CRM, Email, or Official WhatsApp</strong>).
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
          <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#159B83] dark:text-emerald-400 shrink-0" />
            B. Payment Terms
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
            <li>
              Standard projects require a <strong className="text-slate-900 dark:text-white font-bold">50% advance</strong> to
              start. The remaining <strong className="text-slate-900 dark:text-white font-bold">50%</strong> is due before
              final file delivery.
            </li>
            <li>Work will not begin until the advance is realized.</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-teal-50/70 border border-teal-200/80 dark:bg-teal-950/40 dark:border-teal-800/70 p-4 space-y-1.5">
          <h4 className="font-bold text-teal-950 dark:text-teal-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            C. Revisions &amp; Support
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-teal-900 dark:text-teal-100">
            <li>
              We offer <strong className="font-bold text-teal-950 dark:text-teal-200">Unlimited Revisions</strong> (for academic) and{' '}
              <strong className="font-bold text-teal-950 dark:text-teal-200">3–5 Rounds of Revisions</strong> (for tech/web) until
              the project matches the agreed scope.
            </li>
            <li>
              <strong className="font-bold text-teal-950 dark:text-teal-200">6 Months Free Support:</strong> Post-delivery, we
              provide 6 months of free technical/academic support for minor bug fixes or queries.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
          <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#159B83] dark:text-emerald-400 shrink-0" />
            D. Intellectual Property (IP)
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
            <li>
              Once <strong className="text-slate-900 dark:text-white font-bold">100% payment</strong> is cleared, the full
              copyright and IP of the final deliverable are transferred to the client.
            </li>
            <li>We retain the right to use anonymized work in our portfolio.</li>
          </ul>
        </div>

        <div className="md:col-span-2 rounded-2xl bg-sky-50/70 border border-sky-200/80 dark:bg-sky-950/40 dark:border-sky-800/70 p-4 space-y-1.5">
          <h4 className="font-bold text-sky-950 dark:text-sky-200 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
            E. Academic Integrity
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-sky-900 dark:text-sky-100">
            <li>
              We provide <strong className="font-bold text-sky-950 dark:text-sky-200">100% original, plagiarism-free work</strong>{' '}
              (<strong className="font-bold text-sky-950 dark:text-sky-200">Turnitin reports provided</strong>).
            </li>
            <li>
              Our work is meant for <strong className="font-bold text-sky-950 dark:text-sky-200">Reference and Guidance only</strong>.
              The student is solely responsible for adhering to their university&apos;s submission
              rules. We do not guarantee grades.
            </li>
          </ul>
        </div>
      </div>
    )
  }

  if (division === 'craft') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
          <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#159B83] dark:text-emerald-400 shrink-0" />
            A. Production &amp; Delivery Time
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
            <li>
              Handmade projects take <strong className="text-slate-900 dark:text-white font-bold">3–7 working days</strong> to
              create (depending on complexity).
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-bold">Saarthi Express (1–24 hr)</strong> does not apply
              to physical models.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
          <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#159B83] dark:text-emerald-400 shrink-0" />
            B. Delivery &amp; Shipping Charges
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
            <li>
              <strong className="text-slate-900 dark:text-white font-bold">Shipping charges are NOT included</strong> in the
              project price. They are calculated separately based on weight, size, fragility, and
              delivery pin code.
            </li>
            <li>
              We use trusted third-party courier partners and are not responsible for courier delays
              (e.g., natural disasters, strikes).
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-bold">Bulk/Custom Orders:</strong> Large orders (like
              100+ files for a college) get special bulk pricing and longer timelines.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 dark:bg-amber-950/40 dark:border-amber-800/70 p-4 space-y-1.5">
          <h4 className="font-bold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            C. Damage &amp; Return Policy
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-amber-950/90 dark:text-amber-100">
            <li>
              <strong className="font-bold text-amber-950 dark:text-amber-200">Fragile Items:</strong> Packed securely (bubble
              wrap/thermocol). If damaged on arrival, record an{' '}
              <strong className="font-bold text-amber-950 dark:text-amber-200">unboxing video</strong> and share within{' '}
              <strong className="font-bold text-amber-950 dark:text-amber-200">24 hours of delivery</strong>.
            </li>
            <li>
              We will repair the model or provide a partial refund for the damaged part. No returns
              for minor cosmetic wear and tear.
            </li>
            <li>
              Customized physical files (like B.Ed handwritten files) cannot be returned or refunded
              once delivered, as they cannot be resold.
            </li>
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
        <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" />
          A. Turnaround Time
        </h4>
        <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
          <li>
            Saarthi Express is designed for <strong className="text-slate-900 dark:text-white font-bold">1 to 24-hour delivery</strong>.
          </li>
          <li>
            The turnaround timer starts only after <strong className="text-slate-900 dark:text-white font-bold">full payment</strong>{' '}
            is received and all necessary files/requirements are provided by the client.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
        <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" />
          B. Scope &amp; Acceptance
        </h4>
        <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
          <li>
            We only accept urgent projects that are technically feasible within the given timeframe.
          </li>
          <li>
            The scope is strictly limited to what is agreed upon in the chat/email. Any new addition
            will require extra time and cost.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl bg-amber-50/80 border border-amber-200/80 dark:bg-amber-950/40 dark:border-amber-800/70 p-4 space-y-1.5">
        <h4 className="font-bold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          C. Cancellation &amp; Refunds
        </h4>
        <ul className="list-disc pl-5 space-y-1 text-amber-950/90 dark:text-amber-100">
          <li>
            <strong className="font-bold text-amber-950 dark:text-amber-200">Strict Policy:</strong> Once the Saarthi Express order is
            confirmed and work has started, the payment is{' '}
            <strong className="font-bold text-amber-950 dark:text-amber-200">100% Non-Refundable</strong>.
          </li>
          <li>
            If we fail to deliver within the promised timeframe due to our error, a{' '}
            <strong className="font-bold text-amber-950 dark:text-amber-200">partial or full refund</strong> will be processed
            immediately.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 dark:bg-slate-800/70 dark:border-slate-700/70 p-4 space-y-1.5">
        <h4 className="font-bold text-[#172B45] dark:text-white flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" />
          D. Quality Check
        </h4>
        <p className="leading-relaxed text-slate-700 dark:text-slate-200">
          While work is done at high speed, it passes a basic quality check. Complex, multi-month
          projects cannot be squeezed into 24 hours.
        </p>
      </div>
    </div>
  )
}

export default function DivisionGuidelinesCard({
  division,
  variant = 'full',
  onOpenAllPolicies,
  className = '',
}: DivisionGuidelinesCardProps) {
  const [expanded, setExpanded] = useState(variant === 'full')
  const meta = DIVISION_META[division]
  const Icon = meta.Icon

  if (variant === 'strip') {
    return (
      <div
        className={`rounded-2xl border shadow-2xs transition-all overflow-hidden relative ${meta.stripBgClass} ${className}`}
      >
        <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${meta.accentBar}`} />
        <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${meta.iconBgClass}`}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs sm:text-sm font-extrabold text-[#172B45] dark:text-white">
                  {meta.title}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
                >
                  Official Policy
                </span>
              </div>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                {meta.quickSummary}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shadow-2xs transition-all cursor-pointer ${meta.btnClass}`}
            >
              <span>{expanded ? 'Hide Guidelines' : 'Read Guidelines'}</span>
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/95">
            <DivisionDetailsBody division={division} />
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Also covered by Universal Privacy, Wallet &amp; Referrals, Prohibited Activities &amp;
                Limitation of Liability.
              </span>
              {onOpenAllPolicies ? (
                <button
                  type="button"
                  onClick={onOpenAllPolicies}
                  className="inline-flex items-center gap-1 font-bold text-[#159B83] dark:text-emerald-400 hover:text-[#172B45] dark:hover:text-emerald-300 cursor-pointer"
                >
                  <span>View All 7 Official Guidelines →</span>
                </button>
              ) : (
                <Link
                  href="/guidelines"
                  className="inline-flex items-center gap-1 font-bold text-[#159B83] dark:text-emerald-400 hover:text-[#172B45] dark:hover:text-emerald-300"
                >
                  <span>View All 7 Official Guidelines</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <section
      id={meta.id}
      aria-label={meta.title}
      className={`rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 shadow-xs relative overflow-hidden ${className}`}
    >
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${meta.accentBar}`} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800 mb-5">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${meta.iconBgClass}`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <span
              className={`inline-block text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}
            >
              {meta.badge}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#172B45] dark:text-white mt-1.5">
              {meta.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{meta.subtitle}</p>
          </div>
        </div>

        {onOpenAllPolicies ? (
          <button
            type="button"
            onClick={onOpenAllPolicies}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#172B45] dark:hover:bg-emerald-500 text-[#172B45] dark:text-slate-200 hover:text-white dark:hover:text-slate-950 text-xs font-bold transition-colors cursor-pointer shrink-0 w-fit"
          >
            <span>All 7 Official Policies →</span>
          </button>
        ) : (
          <Link
            href="/guidelines"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#172B45] dark:hover:bg-emerald-500 text-[#172B45] dark:text-slate-200 hover:text-white dark:hover:text-slate-950 text-xs font-bold transition-colors shrink-0 w-fit"
          >
            <span>All 7 Official Policies</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      <DivisionDetailsBody division={division} />
    </section>
  )
}
