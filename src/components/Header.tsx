import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'plan-sets', label: 'Plan Sets', href: '#plan-sets' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export function Header() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!('IntersectionObserver' in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="pointer-events-none sticky top-2 z-40 w-full px-3 pt-2 sm:top-4 sm:px-page-margin sm:pt-4">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-outline-light/80 bg-surface/90 px-4 py-2 shadow-md backdrop-blur-md sm:gap-4 sm:px-gutter-lg sm:py-2.5 xl:gap-8">
        {/* Zone 1: Brand logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="inline-flex shrink-0 items-center rounded-full px-1 py-0.5 transition-transform duration-state-change hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Epic Solar Era Home"
        >
          <BrandMark surface="light" className="h-7 w-auto max-w-[148px] sm:h-8 sm:max-w-none md:h-9" />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className="nav-link shrink-0 whitespace-nowrap rounded-full px-3 py-2 font-label text-label-lg text-on-surface hover:bg-surface-subtle/80 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:px-4"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-gutter-sm">
          <a
            href="#contact"
            className="nav-cta-btn group hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-on-primary shadow-sm hover:bg-accent hover:text-on-accent hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:inline-flex md:px-5"
          >
            <span className="font-label text-label-lg">Discuss a Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-light bg-surface-card text-on-surface-card transition-colors duration-state-change hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent
          className="pointer-events-auto mx-auto mt-2 max-h-[calc(100vh-5.5rem)] max-w-6xl overflow-y-auto rounded-xl border border-outline-light bg-surface/95 px-gutter-md py-gutter-md shadow-md backdrop-blur-md sm:px-gutter-lg sm:py-gutter-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-full px-4 py-2.5 font-title text-title-md transition-colors duration-state-change hover:bg-surface-subtle ${
                  activeSection === item.id ? 'bg-surface-subtle/70 text-primary' : 'text-on-surface'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="nav-cta-btn group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-lg text-on-primary hover:bg-accent hover:text-on-accent"
            >
              <span>Discuss a Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
