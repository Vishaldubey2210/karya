import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import EventsClient from '@/components/EventsClient'
import PageCTABanner from '@/components/PageCTABanner'

// ISR: Revalidate every hour — cached at the edge globally
export const revalidate = 3600

export const metadata = {
  title: 'Events & Programs — Karya Saarthi',
  description: 'Discover upcoming hackathons, podcasts, seminars, webinars & workshops. Learn, compete & grow with Karya Saarthi.',
}

const FALLBACK_EVENTS = [
  {
    id: 1,
    title: 'Global Academic Research & Thesis Workshop',
    slug: 'global-academic-research-workshop',
    type: 'workshop',
    short_description: 'An interactive workshop on constructing literature reviews, research matrices, and defending methodology.',
    featured_image: null,
    event_date: new Date(Date.now() + 5 * 86400000).toISOString(),
    end_date: new Date(Date.now() + 5 * 86400000 + 7200000).toISOString(),
    venue: 'Google Meet',
    is_online: true,
    max_participants: 150,
    prize_pool: null,
    registration_fee: 0,
    status: 'upcoming',
    tags: ['Workshop', 'Research', 'Academic'],
    created_at: new Date().toISOString(),
    guest_name: 'Dr. Priya Sharma',
    audio_url: null,
  },
  {
    id: 2,
    title: 'Full-Stack Architecture Hackathon 2026',
    slug: 'fullstack-architecture-hackathon',
    type: 'hackathon',
    short_description: 'Compete with developers worldwide to build scalable Next.js and cloud solutions under 48 hours.',
    featured_image: null,
    event_date: new Date(Date.now() + 14 * 86400000).toISOString(),
    end_date: new Date(Date.now() + 16 * 86400000).toISOString(),
    venue: 'Online / Discord',
    is_online: true,
    max_participants: 500,
    prize_pool: '₹50,000',
    registration_fee: 0,
    status: 'upcoming',
    tags: ['Hackathon', 'NextJS', 'Cloud'],
    created_at: new Date().toISOString(),
    guest_name: 'Karya Saarthi Engineering Team',
    audio_url: null,
  },
  {
    id: 3,
    title: 'Technical SEO & Web Performance Masterclass',
    slug: 'technical-seo-web-performance',
    type: 'webinar',
    short_description: 'Master Core Web Vitals, JSON-LD schema, and international SEO ranking systems.',
    featured_image: null,
    event_date: new Date(Date.now() + 8 * 86400000).toISOString(),
    end_date: new Date(Date.now() + 8 * 86400000 + 5400000).toISOString(),
    venue: 'Zoom Live',
    is_online: true,
    max_participants: 200,
    prize_pool: null,
    registration_fee: 0,
    status: 'upcoming',
    tags: ['SEO', 'Performance', 'Webinar'],
    created_at: new Date().toISOString(),
    guest_name: 'Marcus Vance',
    audio_url: null,
  },
]

async function getEvents() {
  try {
    const supabase = await createClient()
    if (!supabase) return FALLBACK_EVENTS

    const fullSelect = 'id, title, slug, type, short_description, featured_image, event_date, end_date, venue, is_online, max_participants, prize_pool, registration_fee, status, tags, created_at'
    const extendedSelect = `${fullSelect}, guest_name, audio_url`

    const { data, error } = await supabase
      .from('events')
      .select(extendedSelect)
      .neq('status', 'draft')
      .order('event_date', { ascending: true })
      .limit(100)

    if (!error && data && data.length > 0) {
      return data
    }

    if (error && (error.code === '42703' || error.message?.includes('column'))) {
      const fallback = await supabase
        .from('events')
        .select(fullSelect)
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

  return FALLBACK_EVENTS
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <>
      <Navbar />
      <EventsClient initialEvents={events} />
      <PageCTABanner
        headline="Host an Event with Karya Saarthi"
        subtext="Are you an educator, speaker, or tech leader? Partner with us to host impactful hackathons, podcasts, and masterclasses."
        primaryLabel="Partner with Us →"
        primaryHref="/contact"
        secondaryLabel="💬 WhatsApp Team"
        secondaryHref="https://wa.me/918595025753"
        variant="violet"
      />
      <Footer />
    </>
  )
}
