import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const FOOTER_NAV = [
  { label: 'Home', href: '/#home' },
  { label: 'Shop', href: '/#shop' },
  { label: 'Collections', href: '/#categories' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

const FOOTER_CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home & Living',
  'Accessories',
  'Digital Products',
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111827] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="font-editorial text-2xl font-bold tracking-[0.06em] text-white">
              NEXORA
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400 sm:text-sm">
              Curated electronics, apparel, home essentials, and digital goods delivered with speed and care across India.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexora Store on GitHub"
                className="flex h-8 w-8 items-center justify-center border border-slate-700 text-slate-400 transition-colors hover:border-white hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexora Store on LinkedIn"
                className="flex h-8 w-8 items-center justify-center border border-slate-700 text-slate-400 transition-colors hover:border-white hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexora Store on X"
                className="flex h-8 w-8 items-center justify-center border border-slate-700 text-slate-400 transition-colors hover:border-white hover:text-white"
              >
                <Twitter className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
              Store Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-slate-400 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              {FOOTER_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <a href="/#shop" className="text-slate-400 transition-colors hover:text-white">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
              Customer Care
            </h2>
            <ul className="mt-4 space-y-3 text-xs text-slate-400 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>support@nexorastore.example.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>+91 80 4123 9876</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>24, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Nexora Store. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-slate-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
