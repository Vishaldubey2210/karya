import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ConsultationBooking from '@/components/ConsultationBooking'
import { ArrowLeft, Calculator, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Request a Project Estimate & Quote | Karya Saarthi',
  description:
    'Get a transparent project estimate for web development, AI/ML, cybersecurity, academic research, or enterprise solutions from Karya Saarthi.',
}

export default function EstimatePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F9D91] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-sm mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#0F9D91] text-xs font-semibold mb-4">
              <Calculator className="w-3.5 h-3.5" />
              Dedicated Project Estimate &amp; Consultation
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              Request a Custom Project Estimate
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mb-6">
              Share your project scope, timeline, and requirements below. You will receive a structured milestone plan and transparent pricing breakdown.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-xs text-slate-700 dark:text-slate-300 mb-6">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-[#0F9D91] shrink-0" />
                <span>Milestone-based transparent pricing</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-[#0F9D91] shrink-0" />
                <span>NDA &amp; IP confidentiality</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-[#0F9D91] shrink-0" />
                <span>Dedicated technical lead</span>
              </div>
            </div>
          </div>

          <ConsultationBooking />
        </div>
      </main>
      <Footer />
    </>
  )
}

