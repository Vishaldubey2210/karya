import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms of Service | Nexora Digital"
        description="Terms of service for Nexora Digital, a demo MERN digital solutions agency."
        path="/terms"
      />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3867FF] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <h1 className="mt-6 font-display text-3xl font-bold text-[#101828] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-[#667085]">Last updated: November 2026</p>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#475467]">
          <p>
            This website represents Nexora Digital, a fictional demo agency created to demonstrate full-stack MERN development, SMTP email integration, security practices, and technical SEO.
          </p>
          <p>
            All metrics and service descriptions shown on this site are illustrative examples. Automated abuse or excessive requests to the contact API are restricted by rate limiting.
          </p>
        </div>
      </section>
    </>
  );
}

