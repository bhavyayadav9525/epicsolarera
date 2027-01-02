import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICE_CATALOGUE, SERVICE_CATALOGUE_CATEGORIES } from '../data/siteData';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'plan-sets', label: 'Plan Sets', href: '#plan-sets' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

const GROUPED_SERVICES = SERVICE_CATALOGUE_CATEGORIES.filter((c) => c !== 'All').map(
  (category) => ({
    category,
    items: SERVICE_CATALOGUE.filter((item) => item.category === category),
  })
);

interface HeaderProps {
  activeServiceSlug: string | null;
  onNavigateHome: (sectionId?: string) => void;
  onOpenServicePage: (slug: string) => void;
}

export function Header({
  activeServiceSlug,
  onNavigateHome,
  onOpenServicePage,
}: HeaderProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeServiceSlug) {
      setActiveSection('services');
      return;
    }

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
  }, [activeServiceSlug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setServicesMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inTrigger = dropdownRef.current?.contains(target);
      const inMenu = servicesMenuRef.current?.contains(target);
      if (!inTrigger && !inMenu) {
        setServicesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleSectionLink = (e: React.MouseEvent, id: string) => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
    if (activeServiceSlug) {
      e.preventDefault();
      onNavigateHome(id);
    }
  };

  const handlePickService = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    setServicesMenuOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onOpenServicePage(slug);
  };

  return (
    <header className="pointer-events-none sticky top-2 z-40 w-full px-3 pt-2 sm:top-4 sm:px-page-margin sm:pt-4">
      <div className="pointer-events-auto relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-outline-light/80 bg-surface/90 px-4 py-2 shadow-md backdrop-blur-md sm:gap-4 sm:px-gutter-lg sm:py-2.5 xl:gap-8">
        {/* Zone 1: Brand logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            setServicesMenuOpen(false);
            onNavigateHome('home');
          }}
          className="inline-flex shrink-0 items-center rounded-full px-1 py-0.5 transition-transform duration-state-change hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Epic Solar Era Home"
        >
          <BrandMark
            surface="light"
            className="h-7 w-auto max-w-[148px] sm:h-8 sm:max-w-none md:h-9"
          />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-gutter-xs"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            if (item.id === 'services') {
              return (
                <div key={item.id} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={servicesMenuOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                    className={`nav-link inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 font-label text-label-lg transition-colors hover:bg-surface-subtle/80 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:px-4 ${
                      isActive || servicesMenuOpen ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesMenuOpen ? 'rotate-180 text-accent' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={activeServiceSlug ? `/#${item.id}` : item.href}
                onClick={(e) => handleSectionLink(e, item.id)}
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
            href={activeServiceSlug ? '/#contact' : '#contact'}
            onClick={(e) => handleSectionLink(e, 'contact')}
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

        {/* Desktop Services Mega-Dropdown anchored cleanly below the navbar pill */}
        {servicesMenuOpen && (
          <div
            ref={servicesMenuRef}
            data-lenis-prevent
            className="absolute left-1/2 top-full z-50 mt-3 hidden w-[min(860px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-2xl border border-outline-light bg-surface/98 shadow-2xl backdrop-blur-md lg:block"
          >
            <div className="flex items-center justify-between border-b border-outline-light bg-primary px-5 py-3 text-on-primary">
              <span className="font-label text-label-sm uppercase text-accent">
                Service Catalogue · All 22 Services
              </span>
              <a
                href="/#services"
                onClick={(e) => handleSectionLink(e, 'services')}
                className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-primary transition-colors hover:text-accent"
              >
                <span>View Carousel</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid max-h-[68vh] grid-cols-2 gap-x-6 gap-y-5 overflow-y-auto p-5">
              {GROUPED_SERVICES.map((group) => (
                <div key={group.category}>
                  <p className="mb-2 border-b border-outline-light pb-1.5 font-label text-label-sm uppercase text-text-secondary">
                    {group.category}
                  </p>
                  <ul className="space-y-0.5">
                    {group.items.map((service) => {
                      const current = service.slug === activeServiceSlug;
                      return (
                        <li key={service.slug}>
                          <a
                            href={`/services/${service.slug}`}
                            onClick={(e) => handlePickService(e, service.slug)}
                            className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 font-body text-body-sm transition-colors ${
                              current
                                ? 'bg-accent/15 font-bold text-primary'
                                : 'text-on-surface hover:bg-accent/12 hover:text-primary'
                            }`}
                          >
                            <span className="shrink-0 font-label text-label-sm tabular-nums text-accent">
                              {service.num}
                            </span>
                            <span className="truncate">{service.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent
          className="pointer-events-auto mx-auto mt-2 max-h-[calc(100vh-5.5rem)] max-w-6xl overflow-y-auto rounded-xl border border-outline-light bg-surface/95 px-gutter-md py-gutter-md shadow-md backdrop-blur-md sm:px-gutter-lg sm:py-gutter-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              if (item.id === 'services') {
                return (
                  <div key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex items-center justify-between rounded-full px-4 py-2.5 text-left font-title text-title-md transition-colors duration-state-change hover:bg-surface-subtle ${
                        activeSection === item.id || mobileServicesOpen
                          ? 'bg-surface-subtle/70 text-primary'
                          : 'text-on-surface'
                      }`}
                    >
                      <span>Services (22)</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180 text-accent' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mb-2 mt-1 space-y-3 rounded-xl border border-outline-light bg-surface-card p-3">
                        <a
                          href="/#services"
                          onClick={(e) => handleSectionLink(e, 'services')}
                          className="flex items-center justify-between rounded-lg bg-primary px-3 py-2 font-label text-label-sm text-on-primary"
                        >
                          <span>All Services Carousel</span>
                          <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        </a>
                        {GROUPED_SERVICES.map((group) => (
                          <div key={group.category}>
                            <p className="mb-1 px-2 font-label text-label-sm uppercase text-text-secondary">
                              {group.category}
                            </p>
                            <div className="flex flex-col gap-0.5">
                              {group.items.map((service) => (
                                <a
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={(e) => handlePickService(e, service.slug)}
                                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 font-body text-body-sm ${
                                    service.slug === activeServiceSlug
                                      ? 'bg-accent/15 font-bold text-primary'
                                      : 'text-on-surface hover:bg-accent/10'
                                  }`}
                                >
                                  <span className="font-label text-label-sm tabular-nums text-accent">
                                    {service.num}
                                  </span>
                                  <span>{service.title}</span>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={activeServiceSlug ? `/#${item.id}` : item.href}
                  onClick={(e) => handleSectionLink(e, item.id)}
                  className={`rounded-full px-4 py-2.5 font-title text-title-md transition-colors duration-state-change hover:bg-surface-subtle ${
                    activeSection === item.id
                      ? 'bg-surface-subtle/70 text-primary'
                      : 'text-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={activeServiceSlug ? '/#contact' : '#contact'}
              onClick={(e) => handleSectionLink(e, 'contact')}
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
