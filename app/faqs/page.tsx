import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FAQSection from '@/components/FAQSection'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ) | Karya Saarthi',
  description:
    'Explore verified answers to common questions about confidentiality, Turnitin plagiarism reports, milestone escrow payments, 1-24h Saarthi Express, and physical deliveries.',
}

export default function FAQsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-[#0B2545] pt-24 sm:pt-28">
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
