import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Terms of Service | Karya Saarthi • Karyanex Private Limited',
  description:
    'Official Terms of Service, Intellectual Property & Copyright, and Acceptable Use policies for Karya Saarthi (Karyanex Private Limited) governing www.karyasaarthi.com and official browser extensions.',
}

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-white text-slate-900 flex items-center justify-center">Loading Terms of Service...</div>}>
          <ApplePolicyPortal defaultTab="terms" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
