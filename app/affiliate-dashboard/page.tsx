import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ReferralDashboard from '@/components/ReferralDashboard'

export const metadata: Metadata = {
  title: 'Affiliate & Creator Dashboard | Karya Saarthi',
  description: 'Track your referral links, leads, conversions, and direct UPI commission payouts with Karya Saarthi.',
}

export default function AffiliateDashboardPage() {
  return (
    <>
      <Navbar />
      <div className="pt-24 sm:pt-28">
        <ReferralDashboard />
      </div>
      <Footer />
    </>
  )
}
