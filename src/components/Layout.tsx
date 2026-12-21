import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { AnalyticsConsent } from './AnalyticsConsent';
import { initializeAnalytics, trackAnalyticsEvent } from '../data/analytics';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    initializeAnalytics();
  }, []);

  useEffect(() => {
    const pathname = location.pathname;
    trackAnalyticsEvent('page_view', { page_path: pathname });
    if (pathname.startsWith('/services/')) {
      trackAnalyticsEvent('service_page_view', { page_path: pathname });
    } else if (pathname.startsWith('/industries/')) {
      trackAnalyticsEvent('industry_page_view', { page_path: pathname });
    }
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:bg-[#88FF2A] focus:text-black focus:rounded-full focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#88FF2A] text-black shadow-xl flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
      <AnalyticsConsent />
    </div>
  );
}
