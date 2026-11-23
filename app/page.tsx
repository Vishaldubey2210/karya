// Release Sync: Modern Global SaaS Refactor - Bento Grid, Dark Mode Switcher, Hero 3D Workspace, Core Team, 7 Global FAQs, Discord Community & GDPR Banner
// Karya Saarthi Production Release: Bento Grid 2-Tier Architecture, 5-Second Create Account Popup, Flawless Responsive Mobile & Desktop Layout, and Verified In-App Case Studies
// Verified Production Parity: Both main and features-4-updated-website-about-page-damini branches share identical functional code and responsive architecture
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import CompanyVideoSection from '@/components/CompanyVideoSection'
import TrustCredibilityBar from '@/components/TrustCredibilityBar'
import ServicesBentoGrid from '@/components/ServicesBentoGrid'
import HowItWorksWorkflow from '@/components/HowItWorksWorkflow'
import PortfolioCaseStudies from '@/components/PortfolioCaseStudies'
import SaarthiXpressHighlight from '@/components/SaarthiXpressHighlight'
import WhyChooseKaryaSaarthi from '@/components/WhyChooseKaryaSaarthi'
import LearningResourcesSection from '@/components/LearningResourcesSection'
import BlogSection from '@/components/BlogSection'
import TeamSection from '@/components/TeamSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQSection from '@/components/FAQSection'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Karya Saarthi - Technology Solutions, Expert Guidance & Practical Learning',
  description:
    'From research and technical projects to modern web applications and digital solutions, Karya Saarthi helps individuals and businesses turn ideas into outcomes through structured execution and expert guidance.',
  openGraph: {
    title: 'Karya Saarthi - Technology Solutions, Expert Guidance & Practical Learning',
    description:
      'From research and technical projects to modern web applications and digital solutions, Karya Saarthi helps individuals and businesses turn ideas into outcomes through structured execution and expert guidance.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karya Saarthi - Technology Solutions & Expert Guidance',
    description:
      'Your Vision. Our Expertise. Your Success. Hum Hai Aapke Saarthi - Your Trusted Partner.',
    images: ['/og-image.png'],
  },
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-white dark:bg-[#050D1A] transition-colors duration-200">
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Section 2: Company Introduction Video */}
        <CompanyVideoSection />

        {/* Section 3: Trust and Credibility */}
        <TrustCredibilityBar />

        {/* Section 4: Services - Bento Grid */}
        <ServicesBentoGrid />

        {/* Section 5: How It Works */}
        <HowItWorksWorkflow />

        {/* Section 6: Portfolio and Case Studies */}
        <PortfolioCaseStudies />

        {/* Section 7: Saarthi Xpress Highlight */}
        <SaarthiXpressHighlight />

        {/* Section 8: Why Choose Karya Saarthi */}
        <WhyChooseKaryaSaarthi />

        {/* Section 9: Learning and Resources */}
        <LearningResourcesSection />

        {/* Section 10: Blog Integration */}
        <BlogSection />

        {/* Section 11: Meet the Core Team */}
        <TeamSection />

        {/* Section 12: Testimonials */}
        <TestimonialsSection />

        {/* Section 13: FAQ Accordion with Schema.org JSON-LD */}
        <FAQSection />

        {/* Section 14: Final CTA */}
        <CTABanner />
      </main>
      {/* Section 15: Dark Slate Footer */}
      <Footer />
    </>
  )
}
