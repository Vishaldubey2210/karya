import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InfluencerDashboard from '@/components/InfluencerDashboard'

export const metadata: Metadata = {
  title: 'Creator & Partner Dashboard | Karya Saarthi',
  description: 'Track your community reach, client leads, project conversions, and instant commission payouts.',
}

export default function InfluencerDashboardPage() {
  return (
    <>
      <Navbar />
      <div className="pt-24 sm:pt-28">
        <InfluencerDashboard />
      </div>
      <Footer />
    </>
  )
}
