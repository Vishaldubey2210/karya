import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead.jsx';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Nexora Digital"
        description="The requested page could not be found."
        path="/404"
        robots="noindex, follow"
      />
      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="font-display text-sm font-semibold text-[#3867FF]">404 Error</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#101828] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-base text-[#475467]">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3867FF]"
        >
          Return Home
        </Link>
      </section>
    </>
  );
}

