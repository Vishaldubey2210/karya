import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import BackToTop from './components/BackToTop.jsx';
import HomePage from './pages/HomePage.jsx';

const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

export default function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <ToastProvider>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                <BrowserRouter>
                  <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#111827]">
                    <a
                      href="#main-content"
                      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#111827] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
                    >
                      Skip to main content
                    </a>
                    <Navbar />
                    <CartDrawer />
                    <main id="main-content" className="flex-1">
                      <Suspense
                        fallback={
                          <div className="flex min-h-[50vh] items-center justify-center text-sm text-[#667085]">
                            Loading...
                          </div>
                        }
                      >
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/product/:slug" element={<ProductDetailPage />} />
                          <Route path="/login" element={<AuthPage initialMode="login" />} />
                          <Route path="/signup" element={<AuthPage initialMode="signup" />} />
                          <Route path="/forgot-password" element={<AuthPage initialMode="forgot" />} />
                          <Route path="/auth" element={<AuthPage initialMode="login" />} />
                          <Route path="/admin" element={<AdminPage />} />
                          <Route path="/privacy" element={<PrivacyPage />} />
                          <Route path="/terms" element={<TermsPage />} />
                          <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                      </Suspense>
                    </main>
                    <Footer />
                    <BackToTop />
                  </div>
                </BrowserRouter>
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ToastProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}
