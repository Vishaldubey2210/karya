import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Official Website Policies & Governance Center | Karya Saarthi',
  description:
    'Unified official website policies, governance parameters, and legal compliance for Karyanex Private Limited (Karya Saarthi). Covering Privacy, Terms of Service, Refund & Scope, Academic Integrity, and Grievance Redressal.',
}

export default function PoliciesPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense fallback={<div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading Policy Center...</div>}>
          <ApplePolicyPortal defaultTab="overview" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
