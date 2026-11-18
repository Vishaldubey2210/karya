import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Grievance Redressal | Karya Saarthi • Karyanex Private Limited',
  description:
    'Statutory Grievance Redressal Mechanism under IT Act 2000 & Consumer Protection E-Commerce Rules 2020. Designated Officer: Chiranjeevi (Management Head). 48-hour acknowledgement, 30-day resolution SLA.',
}

export default function GrievanceRedressalPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-white text-slate-900 flex items-center justify-center">Loading Grievance Redressal...</div>}>
          <ApplePolicyPortal defaultTab="grievance" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
