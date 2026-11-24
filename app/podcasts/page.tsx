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
    meeting_link: 'https://youtu.be/jt0AVX1SAkE?si=MEaxCiTiZNKsHedu',
    guest_name: 'Huma Sheikh (The Sheikh Consulting Group)',
    image: '/images/podcasts/from-fear-to-confidence-huma-sheikh-v2.jpg',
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
    meeting_link: 'https://youtu.be/fA2QhBUMwFU?si=aa6fbeAlz-GIToLg',
    guest_name: 'Prof. (Dr.) Monika Gulati (Senior Academician & Research Mentor)',
    image: '/images/podcasts/understanding-research-papers-spss-monika-gulati-v2.jpg',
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
      // Exclude any old placeholder episodes and ensure official 2 are present
      const valid = data.filter(d => !d.title?.includes('Live Q&A') && !d.title?.includes('Behind Saarthi') && !d.title?.includes('Modern Full-Stack Engineering') && !d.title?.includes('Technical SEO Architecture') && !d.title?.includes('Academic Integrity'))
      const existingIds = new Set(valid.map(d => d.id))
      const combined = [...valid]
      for (const off of OFFICIAL_PODCASTS) {
        if (!existingIds.has(off.id)) {
          combined.unshift(off)
        }
      }
      return combined.length > 0 ? combined : OFFICIAL_PODCASTS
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
