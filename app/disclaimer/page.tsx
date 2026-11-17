import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Academic Use & Fair Use Disclaimer | Karya Saarthi • Karyanex Private Limited',
  description:
    'Academic Use and Integrity Policy (Academics and Fair Use Disclaimer) for Karya Saarthi (Karyanex Private Limited). Turnitin similarity guarantees (<5%), strict anti-ghostwriting policies, and research reference standards.',
}

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading Academic Disclaimer...</div>}>
          <ApplePolicyPortal defaultTab="academic" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
