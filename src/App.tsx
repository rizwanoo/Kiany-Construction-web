import React, { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { PageRoute } from './data/brandData';
import { HandymanPage } from './pages/HandymanPage';
import { HomePage } from './pages/HomePage';
import { RemodelingPage } from './pages/RemodelingPage';
import { WorkAboutContactPage } from './pages/WorkAboutContactPage';

const ROUTE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Kiany Construction — Remodeling & Handyman Services in Orange County, CA',
    description:
      'Professional remodeling and handyman services serving Orange County, California. Bring your next home improvement project to life with Kiany Construction.',
  },
  '/remodeling': {
    title: 'Home Remodeling in Orange County, CA | Kiany Construction',
    description:
      'Kitchen remodeling, bathroom renovations, custom millwork, and interior transformations for Orange County homes by Kiany Construction.',
  },
  '/handyman': {
    title: 'Handyman Services & Property Improvements | Kiany Construction',
    description:
      'Finish carpentry, drywall repair, interior painting, cabinet hardware, and practical home improvements across Orange County, CA.',
  },
  '/work': {
    title: 'Our Work, About & Contact | Kiany Construction Orange County',
    description:
      'Explore Kiany Construction architectural showcases, learn about our Orange County service area, and request your project estimate.',
  },
};

function normalizeRoute(pathname: string): PageRoute {
  if (pathname === '/remodeling') return '/remodeling';
  if (pathname === '/handyman') return '/handyman';
  if (pathname === '/work') return '/work';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );

  const scrollToTarget = useCallback((hash?: string) => {
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, hash?: string) => {
      const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setRoute(nextRoute);
      scrollToTarget(hash);
    },
    [scrollToTarget]
  );

  useEffect(() => {
    const onPopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setRoute(next);
      const hash = window.location.hash.replace(/^#/, '') || undefined;
      scrollToTarget(hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTarget]);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
      scrollToTarget(initialHash);
    }
  }, [scrollToTarget]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#28353B]">
      <Navbar currentRoute={route} onNavigate={navigate} overDarkHero />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/remodeling' && <RemodelingPage onNavigate={navigate} />}
        {route === '/handyman' && <HandymanPage onNavigate={navigate} />}
        {route === '/work' && <WorkAboutContactPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
