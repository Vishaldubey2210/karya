import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Academic Integrity Policy & Disclaimer | Karya Saarthi • Karyanex Private Limited',
  description:
    'Academic Integrity, Fair Use Guidelines, and Ethical Use Disclaimer for Karya Saarthi (Karyanex Private Limited). Guidance and code samples are delivered for legitimate educational and reference purposes.',
}

export default function AcademicIntegrityPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading Academic Integrity Policy...</div>}>
          <ApplePolicyPortal defaultTab="academic" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
