import { useEffect, useState } from 'react';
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
import { ServicesSection } from './components/ServicesSection';
import { WhySection } from './components/WhySection';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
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
    };
  }, []);

  return (
    <>
      <BrandPreloader />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectService={setSelectedService} />
          <BlueprintViewerSection
            onRequestPermitSet={() => setSelectedService('Solar PV Permit Plan Sets')}
          />
          <WhySection />
          <ProcessSection />
          <FaqSection />
          <ContactSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>
        <Footer onSelectService={setSelectedService} />
      </div>
    </>
  );
}
