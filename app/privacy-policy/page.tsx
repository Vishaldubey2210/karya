// Feature #4: Unified Privacy Policy Alias Route (/privacy-policy) - Damini Yadav
import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Privacy Policy | Karya Saarthi • Karyanex Private Limited',
  description:
    'Official Privacy Policy for Karya Saarthi (Karyanex Private Limited) governing www.karyasaarthi.com and official Google Chrome extensions. Zero third-party data sales, 6-month file retention, and encrypted infrastructure.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-white text-slate-900 flex items-center justify-center">Loading Privacy Policy...</div>}>
          <ApplePolicyPortal defaultTab="privacy" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
