import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, LogOut, Search, Globe } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const NAV_LINKS = [
  { label: 'SHOP', href: '#shop' },
  { label: 'COLLECTIONS', href: '#categories' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

const TRENDING_TAGS = ['Headphones', 'Watch', 'Lamp', 'Hoodie', 'Keyboard', 'Tote'];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate(`/${href}`);
    }
  };

  const applySearch = (term) => {
    setSearchModalOpen(false);
    setMobileOpen(false);
    const cleaned = term.trim();
    const targetUrl = cleaned ? `/?search=${encodeURIComponent(cleaned)}#shop` : '/#shop';
    navigate(targetUrl);
    // Sync input directly if already on homepage
    setTimeout(() => {
      const input = document.getElementById('store-search-input');
      if (input) {
        const nativeSetter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        )?.set;
        nativeSetter?.call(input, cleaned);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <>
      {/* Minimal Top Announcement Bar */}
      <div className="bg-[#111827] px-4 py-1.5 text-center text-[11px] tracking-[0.06em] text-slate-200">
        Complimentary express shipping across India on orders over ₹1,999.
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-[#E5E5E0] bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_4px_24px_-8px_rgba(17,24,39,0.08)]' : ''
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-15 max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:h-[4.5rem] lg:grid-cols-3 lg:px-8"
        >
          {/* Left: Minimal Navigation Links (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center gap-4 lg:gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="-ml-2 inline-flex h-10 w-10 items-center justify-center text-[#111827] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>

            <div className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[11px] font-medium tracking-[0.14em] text-[#4B5563] transition-colors hover:text-[#111827]"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/admin"
                className={`text-[11px] font-medium tracking-[0.14em] transition-colors ${
                  location.pathname === '/admin'
                    ? 'text-[#16386D]'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                ADMIN
              </Link>
            </div>
          </div>

          {/* Center: Editorial Serif Brand Wordmark */}
          <div className="flex justify-center">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="font-editorial text-xl font-bold tracking-[0.06em] text-[#111827] sm:text-2xl lg:text-[1.7rem]"
            >
              NEXORA
            </Link>
          </div>

          {/* Right: Region, Search, Account, Bag */}
          <div className="flex items-center justify-end gap-2 sm:gap-4 lg:gap-5">
            <span className="hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-[#6B7280] md:inline-flex">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              IN / INR
            </span>

            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Open product search"
              className="inline-flex h-8 w-8 items-center justify-center text-[#111827] transition-opacity hover:opacity-65"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
            </button>

            {user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-[11px] font-medium tracking-[0.06em] text-[#111827]">
                  {user.name.split(' ')[0].toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Log out"
                  className="text-[#6B7280] hover:text-red-600"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                aria-label="Sign in"
                className="hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#111827] transition-opacity hover:opacity-65 sm:inline-flex"
              >
                <User className="h-[17px] w-[17px] stroke-[1.75]" aria-hidden="true" />
                <span className="hidden xl:inline">SIGN IN</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111827] transition-opacity hover:opacity-65"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
              <span className="tabular-nums text-[11px] font-semibold">({cartCount})</span>
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="animate-fade-in border-t border-[#E5E5E0] bg-white px-6 py-5 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-1.5 text-xs font-medium tracking-[0.14em] text-[#111827]"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-xs font-medium tracking-[0.14em] text-[#16386D]"
              >
                ADMIN PORTAL
              </Link>
              <div className="my-1 border-t border-[#E5E5E0]" />
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="py-1.5 text-left text-xs font-medium tracking-[0.1em] text-red-600"
                >
                  LOG OUT ({user.name.split(' ')[0].toUpperCase()})
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-xs font-medium tracking-[0.14em] text-[#111827]"
                >
                  SIGN IN / ACCOUNT
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Minimalist Search Overlay (Inspired by nodusworks reference) */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#111827]/35 px-4 pt-24 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Search store catalog"
        >
          <div className="animate-fade-in-up w-full max-w-lg rounded-2xl border border-[#E5E5E0] bg-white p-6 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-[#E5E5E0] pb-3">
              <Search className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  applySearch(searchText);
                }}
                className="flex-1"
              >
                <input
                  type="search"
                  autoFocus
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search curated products..."
                  className="w-full text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
                />
              </form>
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1 text-[#6B7280] hover:bg-[#F6F6F4] hover:text-[#111827]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                Trending Tags
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TRENDING_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => applySearch(tag)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F6F6F4] px-3.5 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827]"
                  >
                    <Search className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
