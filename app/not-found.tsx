import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[75vh] flex items-center justify-center bg-white px-4 pt-40 sm:pt-44 md:pt-48 pb-20">
        <div className="max-w-md w-full text-center">
          <span className="text-xs font-semibold tracking-wider uppercase text-teal-900 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
            404 Error
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-4 mb-3 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-8">
            The page or project resource you are looking for does not exist or may have been moved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white font-semibold text-xs transition-colors shadow-xs"
            >
              Back to Homepage
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold text-xs border border-slate-200 transition-colors"
            >
              Browse Services
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-left space-y-2">
            <p className="font-semibold text-slate-900">Looking for something specific?</p>
            <ul className="space-y-1 list-disc pl-4 text-slate-500 text-[11px]">
              <li><Link href="/services#academic" className="text-[#0E9E83] hover:underline">Academic & Research Support</Link></li>
              <li><Link href="/services#technical" className="text-[#0E9E83] hover:underline">Full-Stack Software Development</Link></li>
              <li><Link href="/saarthi-xpress" className="text-[#0E9E83] hover:underline">Saarthi Xpress Fast Track</Link></li>
              <li><Link href="/contact" className="text-[#0E9E83] hover:underline">Direct Technical Inquiries</Link></li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
