import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AboutSection } from './components/AboutSection';
import { BlueprintViewerSection } from './components/BlueprintViewerSection';
import { BrandPreloader } from './components/BrandPreloader';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { WhySection } from './components/WhySection';
import { SERVICE_CATALOGUE } from './data/siteData';

function parseServiceSlug(pathname: string): string | null {
  const match = pathname.match(/^\/services\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const lenisRef = useRef<Lenis | null>(null);
  const pendingScrollSectionRef = useRef<string | null>(null);

  const activeServiceSlug = parseServiceSlug(pathname);
  const activeService = useMemo(
    () =>
      activeServiceSlug
        ? (SERVICE_CATALOGUE.find((item) => item.slug === activeServiceSlug) ?? null)
        : null,
    [activeServiceSlug]
  );

  const scrollToTarget = useCallback((sectionId?: string) => {
    const lenis = lenisRef.current;
    if (!sectionId || sectionId === 'home') {
      if (lenis) lenis.scrollTo(0, { duration: 0.7 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const destination = document.getElementById(sectionId);
    if (!destination) return;
    if (lenis) {
      lenis.scrollTo(destination, { offset: -16, duration: 0.9 });
    } else {
      destination.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openServicePage = useCallback((slug: string) => {
    const nextPath = `/services/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    pendingScrollSectionRef.current = null;
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const targetPath = sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/';
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', targetPath);
        pendingScrollSectionRef.current = sectionId ?? 'home';
        setPathname('/');
        return;
      }
      if (sectionId && sectionId !== 'home') {
        window.history.replaceState({}, '', `/#${sectionId}`);
      } else {
        window.history.replaceState({}, '', '/');
      }
      scrollToTarget(sectionId);
    },
    [scrollToTarget]
  );

  const requestServiceFromPage = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      navigateHome('contact');
    },
    [navigateHome]
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      const hash = window.location.hash.replace(/^#/, '');
      if (window.location.pathname === '/' && hash) {
        pendingScrollSectionRef.current = hash;
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to queued home section once home route renders
  useEffect(() => {
    if (activeService) return;
    const section = pendingScrollSectionRef.current;
    if (!section) return;
    pendingScrollSectionRef.current = null;
    const timer = window.setTimeout(() => {
      scrollToTarget(section);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activeService, scrollToTarget]);

  // Keep document title updated on dedicated service pages
  useEffect(() => {
    if (activeService) {
      document.title = `${activeService.title} | Epic Solar Era`;
    } else {
      document.title = 'Solar PV Design & Engineering Services | Epic Solar Era';
    }
  }, [activeService]);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const destination = document.querySelector(href) as HTMLElement | null;
      if (!destination) return;

      e.preventDefault();
      lenis.scrollTo(destination, {
        offset: href === '#home' ? 0 : -16,
        duration: 1.15,
      });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <BrandPreloader />
      <div className="flex min-h-screen flex-col">
        <Header
          activeServiceSlug={activeService?.slug ?? null}
          onNavigateHome={navigateHome}
          onOpenServicePage={openServicePage}
        />
        <main className="flex-1">
          {activeService ? (
            <ServiceDetailPage
              service={activeService}
              onNavigateHome={navigateHome}
              onOpenServicePage={openServicePage}
              onRequestService={requestServiceFromPage}
            />
          ) : (
            <>
              <HeroSection />
              <AboutSection />
              <ServicesSection onOpenServicePage={openServicePage} />
              <BlueprintViewerSection
                onRequestPermitSet={() => setSelectedService('Permit Designs')}
              />
              <WhySection />
              <ProcessSection />
              <FaqSection />
              <ContactSection
                selectedService={selectedService}
                onServiceChange={setSelectedService}
              />
            </>
          )}
        </main>
        <Footer
          onSelectService={(serviceTitle) => {
            setSelectedService(serviceTitle);
            navigateHome('contact');
          }}
        />
      </div>
    </>
  );
}
