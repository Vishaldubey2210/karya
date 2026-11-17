import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Karya Saarthi • Karyanex Private Limited',
  description:
    'Official Refund & Cancellation Policy (Refund & Scope Policy) for Karya Saarthi (Karyanex Private Limited). 24-hour full refund before start, milestone deductions, and 10-15 working day payouts.',
}

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading Refund Policy...</div>}>
          <ApplePolicyPortal defaultTab="refund" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
