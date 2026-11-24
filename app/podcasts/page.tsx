import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PodcastsClient from '@/components/PodcastsClient'
import PageCTABanner from '@/components/PageCTABanner'

// ISR: Revalidate every hour
export const revalidate = 3600

export const metadata = {
  title: 'Podcasts - Listen, Learn & Grow | Karya Saarthi',
  description: 'Expert conversations, industry insights, and inspiring stories - curated by Karya Saarthi for ambitious professionals.',
}

const OFFICIAL_PODCASTS = [
  {
    id: 101,
    title: 'From Fear to Confidence: What Students Really Need to Succeed',
    short_description: 'An empowering conversation on overcoming student self-doubt, viva & interview anxiety, and mastering essential communication skills for academic and career breakthrough.',
    event_date: new Date('2026-11-20T10:00:00Z').toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['Confidence', 'StudentSuccess', 'CareerMentorship', 'Podcast'],
    meeting_link: 'https://youtu.be/jt0AVX1SAkE?si=a1apbVPdt5OtRuqf',
    guest_name: 'Huma Sheikh (The Sheikh Consulting Group)',
    image: '/images/podcasts/from-fear-to-confidence-huma-sheikh.jpg',
    audio_url: null,
  },
  {
    id: 102,
    title: 'Understanding Research Papers & Statistical Modeling with SPSS',
    short_description: 'A masterclass on deconstructing complex Scopus & UGC research papers, formulating hypotheses, running SPSS statistical models, and defending research methodologies with authority.',
    event_date: new Date('2026-11-22T14:00:00Z').toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['ResearchPaper', 'SPSS', 'DataAnalysis', 'PhDGuidance'],
    meeting_link: 'https://youtu.be/fA2QhBUMwFU?si=Yi_avjWvlouJoerD',
    guest_name: 'Prof. (Dr.) Monika Gulati (Senior Academician & Research Mentor)',
    image: '/images/podcasts/understanding-research-papers-spss-monika-gulati.jpg',
    audio_url: null,
  },
  {
    id: 103,
    title: 'Live Q&A: Preparing for Viva Voce & Technical Code Defense Presentations',
    short_description: 'An interactive session walking through live code defense tactics, handling tough committee questions, and presenting deliverables with authority.',
    event_date: new Date(Date.now() + 3 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'upcoming',
    tags: ['VivaDefense', 'CodeReview', 'Mentorship'],
    meeting_link: 'https://meet.google.com/karyasaarthi',
    guest_name: 'Kavya Raman (Graduate Scholar, Sydney)',
    image: '/images/articles/academic-research-paper-guide.jpg',
    audio_url: null,
  },
  {
    id: 104,
    title: 'Sprint Engineering & Rapid Delivery: Behind Saarthi Xpress',
    short_description: 'Inside the fast-track delivery engine: how our specialists evaluate feasibility within hours and build production deliverables under tight deadlines.',
    event_date: new Date(Date.now() + 7 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'upcoming',
    tags: ['SaarthiXpress', 'Sprint', 'Architecture'],
    meeting_link: 'https://wa.me/918595025753',
    guest_name: 'Karya Saarthi Core Engineering Team',
    image: '/images/articles/saarthi-xpress-podcast-banner.jpg',
    audio_url: null,
  },
  {
    id: 105,
    title: 'Modern Full-Stack Engineering: Next.js 16, Supabase & Scalable Cloud Architecture',
    short_description: 'Deep dive into server components, edge database replication, and taking enterprise products from prototype to production with zero downtime.',
    event_date: new Date(Date.now() - 7 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['NextJS', 'Engineering', 'Cloud'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Alex Chen (CTO, Nexus AI Systems)',
    image: '/images/articles/modern-fullstack-architecture.jpg',
    audio_url: null,
  },
  {
    id: 106,
    title: 'Technical SEO Architecture & Core Web Vitals at Global Scale',
    short_description: 'Actionable techniques for multi-region schema markup, sub-second LCP optimization, and dominating search rankings for technical platforms.',
    event_date: new Date(Date.now() - 12 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['SEO', 'Performance', 'Growth'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Marcus Vance (Growth Director, Berlin)',
    image: '/images/articles/international-technical-seo.jpg',
    audio_url: null,
  },
  {
    id: 107,
    title: 'Academic Integrity, Turnitin Standards & AI Research Ethics',
    short_description: 'Understanding institutional fair-use standards, verifiable citation matrices, and preserving originality when leveraging modern research tooling.',
    event_date: new Date(Date.now() - 20 * 86400000).toISOString(),
    registration_fee: 0,
    status: 'completed',
    tags: ['Ethics', 'AcademicIntegrity', 'Research'],
    meeting_link: 'https://www.youtube.com/@KaryaSaarthi',
    guest_name: 'Dr. S. Mukherjee (Academic Advisory Board)',
    image: '/images/articles/agile-project-scoping-milestones.jpg',
    audio_url: null,
  },
]

async function getPodcasts() {
  try {
    const supabase = await createClient()
    if (!supabase) return OFFICIAL_PODCASTS

    const baseSelect = 'id, title, short_description, event_date, registration_fee, status, tags, meeting_link'
    const extendedSelect = `${baseSelect}, guest_name, audio_url, image`

    const { data, error } = await supabase
      .from('events')
      .select(extendedSelect)
      .eq('type', 'podcast')
      .neq('status', 'draft')
      .order('event_date', { ascending: false })
      .limit(100)

    if (!error && data && data.length > 0) {
      // Merge official episodes so YouTube podcasts are always accessible
      const existingIds = new Set(data.map(d => d.id))
      const combined = [...data]
      for (const off of OFFICIAL_PODCASTS) {
        if (!existingIds.has(off.id)) {
          combined.unshift(off)
        }
      }
      return combined
    }
  } catch {
    // Silent catch, fallback safely
  }

  return OFFICIAL_PODCASTS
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
        primaryLabel="Apply as a Guest →"
        primaryHref="/contact"
        secondaryLabel="Suggest a Topic"
        secondaryHref="/contact"
        variant="navy"
      />
      <Footer />
    </>
  )
}
