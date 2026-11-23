/**
 * Karya Saarthi • Canonical Privacy Policy Route (/privacypolicy)
 * 
 * Operating Entity: Karyanex Private Limited (CIN: U85500BR2026PTC085054)
 * Scope: Covers official website (www.karyasaarthi.com) and official Google Chrome extensions.
 * Compliance: Governed under Indian Information Technology Act, 2000, Consumer Protection
 * (E-Commerce) Rules 2020, and international GDPR principles (Zero third-party data sales,
 * 256-bit encrypted transfers, and 6-month automated deliverable file retention).
 * 
 * Note: Legacy aliases /privacy and /privacy-policy are permanently redirected (308) to this route.
 */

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
        <Suspense fallback={<div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading Privacy Portal...</div>}>
          <ApplePolicyPortal defaultTab="privacy" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
