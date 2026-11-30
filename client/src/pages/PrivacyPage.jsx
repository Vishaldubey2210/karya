import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';

export default function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Nexora Digital"
        description="Privacy policy for Nexora Digital, a demo MERN digital solutions agency."
        path="/privacy"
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
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#667085]">Last updated: November 2026</p>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#475467]">
          <p>
            Nexora Digital is a fictional digital agency showcase built for technical demonstration. Information submitted through the contact form (name, email, phone number, company, service interest, budget, and project message) is stored securely in MongoDB and used solely to respond to your inquiry.
          </p>
          <p>
            We do not sell, rent, or publicly expose contact submissions. Access to stored inquiries is restricted to authenticated administrators via protected API keys.
          </p>
        </div>
      </section>
    </>
  );
}

