import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplePolicyPortal from '@/components/policy/ApplePolicyPortal'

export const metadata: Metadata = {
  title: 'Official Policies & Guidelines | Karya Saarthi',
  description:
    'Official Karya Saarthi Policies & Guidelines covering Universal Privacy, Saarthi Solutions, Saarthi Express (1-24 Hr), Saarthi Craft (Handmade Models & Files), Wallet & Referrals, Prohibited Activities, and Limitation of Liability.',
}

export default function GuidelinesPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height, 195px) - 24px)' }}>
        <Suspense
          fallback={
            <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center">
              Loading Official Guidelines...
            </div>
          }
        >
          <ApplePolicyPortal defaultTab="guidelines" />
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
