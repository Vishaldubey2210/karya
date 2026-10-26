import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PodcastsClient from '@/components/PodcastsClient'
import PageCTABanner from '@/components/PageCTABanner'

// ISR: Revalidate every hour
export const revalidate = 3600

export const metadata = {
  title: 'Podcasts — Listen, Learn & Grow | Karya Saarthi',
  description: 'Expert conversations, industry insights, and inspiring stories — curated by Karya Saarthi for ambitious professionals.',
}

const FALLBACK_PODCASTS = [
  {
    id: 1,
    title: 'From Thesis to Publication: A Practical Guide to High-Impact Research',
    short_description: 'Key insights on structuring literature reviews, statistical significance testing, and defending technical methodology before university panels.',
    event_date: new Date(Date.now() - 5 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['Research', 'PhD', 'Thesis'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Dr. Priya Sharma (Imperial College London)',
    audio_url: null,
  },
  {
    id: 2,
    title: 'Modern Full-Stack Engineering: Next.js 16, Supabase & Scalable Cloud Architecture',
    short_description: 'Deep dive into server components, edge database replication, and taking enterprise products from prototype to production with zero downtime.',
    event_date: new Date(Date.now() - 2 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['NextJS', 'Engineering', 'Cloud'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Alex Chen (CTO, Nexus AI Systems)',
    audio_url: null,
  },
  {
    id: 3,
    title: 'Live Q&A: Preparing for Viva Voce & Technical Code Defense Presentations',
    short_description: 'An interactive session walking through live code defense tactics, handling tough committee questions, and presenting deliverables with authority.',
    event_date: new Date(Date.now() + 3 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'upcoming',
    tags: ['VivaDefense', 'CodeReview', 'Mentorship'],
    meeting_link: 'https://meet.google.com/karyasaarthi',
    guest_name: 'Kavya Raman (Graduate Scholar, Sydney)',
    audio_url: null,
  },
  {
    id: 4,
    title: 'Technical SEO Architecture & Core Web Vitals at Global Scale',
    short_description: 'Actionable techniques for multi-region schema markup, sub-second LCP optimization, and dominating search rankings for technical platforms.',
    event_date: new Date(Date.now() - 12 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['SEO', 'Performance', 'Growth'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Marcus Vance (Growth Director, Berlin)',
    audio_url: null,
  },
  {
    id: 5,
    title: 'Sprint Engineering & Rapid Delivery: Behind Saarthi Xpress',
    short_description: 'Inside the fast-track delivery engine: how our specialists evaluate feasibility within hours and build production deliverables under tight deadlines.',
    event_date: new Date(Date.now() + 7 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'upcoming',
    tags: ['SaarthiXpress', 'Sprint', 'Architecture'],
    meeting_link: 'https://wa.me/918595025753',
    guest_name: 'Karya Saarthi Core Engineering Team',
    audio_url: null,
  },
  {
    id: 6,
    title: 'Academic Integrity, Turnitin Standards & AI Research Ethics',
    short_description: 'Understanding institutional fair-use standards, verifiable citation matrices, and preserving originality when leveraging modern research tooling.',
    event_date: new Date(Date.now() - 20 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['Ethics', 'AcademicIntegrity', 'Research'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Dr. S. Mukherjee (Academic Advisory Board)',
    audio_url: null,
  },
]

async function getPodcasts() {
  try {
    const supabase = await createClient()
    if (!supabase) return FALLBACK_PODCASTS

    const baseSelect = 'id, title, short_description, event_date, registration_fee, status, tags, meeting_link'
    const extendedSelect = `${baseSelect}, guest_name, audio_url`

    const { data, error } = await supabase
      .from('events')
      .select(extendedSelect)
      .eq('type', 'podcast')
      .neq('status', 'draft')
      .order('event_date', { ascending: true })
      .limit(100)

    if (!error && data && data.length > 0) {
      return data
    }

    if (error && (error.code === '42703' || error.message?.includes('column'))) {
      const fallback = await supabase
        .from('events')
        .select(baseSelect)
        .eq('type', 'podcast')
        .neq('status', 'draft')
        .order('event_date', { ascending: true })
        .limit(100)
      if (fallback.data && fallback.data.length > 0) {
        return fallback.data
      }
    }
  } catch {
    // Silent catch, fallback safely
  }

  return FALLBACK_PODCASTS
}

export default async function PodcastsPage() {
  const podcasts = await getPodcasts()

  return (
    <>
      <Navbar />
      <PodcastsClient initialPodcasts={podcasts} />
      <PageCTABanner
        headline="Want to Share Your Story?"
        subtext="Are you an expert, founder, or industry professional? Join our podcast and inspire thousands of students and engineering teams."
        primaryLabel="Apply to Speak →"
        primaryHref="/contact"
        secondaryLabel="💬 WhatsApp Host"
        secondaryHref="https://wa.me/918595025753"
        variant="magenta"
      />
      <Footer />
    </>
  )
}
