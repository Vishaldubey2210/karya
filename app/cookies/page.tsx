import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Cookie Policy | Karya Saarthi • Karyanex Private Limited',
  description:
    'Official Cookie Policy for Karya Saarthi (Karyanex Private Limited). Essential cookies, non-identifiable analytics, and 30-day partner referral cookie attribution.',
}

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-white text-slate-900 flex items-center justify-center">Loading Cookie Policy...</div>}>
          <ApplePolicyPortal defaultTab="cookies" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
