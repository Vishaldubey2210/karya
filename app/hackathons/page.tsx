import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HackathonsClient from '@/components/HackathonsClient'
import PageCTABanner from '@/components/PageCTABanner'

// ISR: Revalidate every hour
export const revalidate = 3600

export const metadata = {
  title: 'Hackathons - Build, Compete & Win Big | Karya Saarthi',
  description: 'India\'s most challenging hackathons by Karya Saarthi. Compete, innovate, and take home exciting prizes.',
}

const FALLBACK_HACKATHONS = [
  {
    id: 101,
    title: 'Full-Stack Architecture Hackathon 2026',
    short_description: 'Build enterprise-grade, high-performance web applications using modern stacks. Compete for rewards and direct mentorship.',
    event_date: new Date(Date.now() + 14 * 86400000).toISOString(),
    end_date: new Date(Date.now() + 16 * 86400000).toISOString(),
    registration_fee: 0,
    prize_pool: '₹50,000',
    max_participants: 500,
    status: 'upcoming',
    tags: ['FullStack', 'NextJS', 'CloudArchitecture'],
    is_online: true,
    venue: 'Online / Discord Community',
  },
  {
    id: 102,
    title: 'AI & Data Science Challenge: Model to Production',
    short_description: 'Deploy real-world machine learning APIs with verified evaluation benchmarks, reproducible notebooks, and interactive frontends.',
    event_date: new Date(Date.now() + 28 * 86400000).toISOString(),
    end_date: new Date(Date.now() + 30 * 86400000).toISOString(),
    registration_fee: 0,
    prize_pool: '₹75,000',
    max_participants: 350,
    status: 'upcoming',
    tags: ['MachineLearning', 'DataScience', 'Python'],
    is_online: true,
    venue: 'Online / Kaggle & GitHub',
  },
]

async function getHackathons() {
  try {
    const supabase = await createClient()
    if (!supabase) return FALLBACK_HACKATHONS

    const { data, error } = await supabase
      .from('events')
      .select('id, title, short_description, event_date, end_date, registration_fee, prize_pool, max_participants, status, tags, is_online, venue')
      .eq('type', 'hackathon')
      .neq('status', 'draft')
      .order('event_date', { ascending: true })
      .limit(100)

    if (!error && data && data.length > 0) {
      return data
    }
  } catch {
    // Silent catch, fallback safely
  }

  return FALLBACK_HACKATHONS
}

export default async function HackathonsPage() {
  const hackathons = await getHackathons()

  return (
    <>
      <Navbar />
      <HackathonsClient initialHackathons={hackathons} />
      <PageCTABanner
        headline="Ready to Build & Win?"
        subtext="Join India's most challenging hackathons. Compete with top talent, innovate, and take home massive rewards."
        primaryLabel="Contact Support →"
        primaryHref="/contact"
        secondaryLabel="💬 WhatsApp Us"
        secondaryHref="https://wa.me/918595025753"
        variant="orange"
      />
      <Footer />
    </>
  )
}
