import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import EnterpriseClient from './EnterpriseClient'

export const metadata: Metadata = {
  title: 'Enterprise & Institutional Solutions | Karya Saarthi',
  description:
    'Enterprise-grade engineering pods, institutional R&D partnerships, custom AI automation, and white-label fulfillment under strict NDA with SLA delivery.',
  openGraph: {
    title: 'Enterprise & Institutional Solutions | Karya Saarthi',
    description:
      'Scale your technical capacity with dedicated specialist pods, institutional university R&D partnerships, private AI automation, and white-label execution.',
    url: 'https://karyasaarthi.com/enterprise',
    type: 'website',
  },
}

export default function EnterprisePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-[#0B2545] pt-24 sm:pt-28 md:pt-32">
        <EnterpriseClient />
      </main>
      <Footer />
    </>
  )
}
