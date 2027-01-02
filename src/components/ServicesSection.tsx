import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SERVICE_CATALOGUE,
  SERVICE_CATALOGUE_CATEGORIES,
  type ServiceCatalogueCategory,
} from '../data/siteData';
import { ServiceCardDoodle, ServiceCatalogueBackdropDoodles } from './ServiceDoodles';

interface ServicesSectionProps {
  onOpenServicePage: (slug: string) => void;
}

export function ServicesSection({ onOpenServicePage }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCatalogueCategory>('All');
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICE_CATALOGUE;
    return SERVICE_CATALOGUE.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: SERVICE_CATALOGUE.length };
    for (const item of SERVICE_CATALOGUE) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const updateNavState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    const raf = window.requestAnimationFrame(updateNavState);
    return () => window.cancelAnimationFrame(raf);
  }, [activeCategory, updateNavState]);

  useEffect(() => {
    updateNavState();
    window.addEventListener('resize', updateNavState, { passive: true });
    return () => window.removeEventListener('resize', updateNavState);
  }, [updateNavState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-service-card]');
    const step = firstCard ? firstCard.offsetWidth + 20 : Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-outline-light bg-surface py-section-sm lg:py-section-lg"
    >
      {/* Subtle Solar & Engineering Ambient Doodles */}
      <ServiceCatalogueBackdropDoodles />

      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-12 h-96 w-96 rounded-full bg-deep-green/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-page-margin">
        {/* Section Header */}
        <div className="mb-gutter-lg grid grid-cols-1 items-end gap-gutter-md lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-xs lg:col-span-7">
            <span className="font-label text-label-sm uppercase text-text-secondary">
              Service Catalogue
            </span>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface">
              22 Solar Engineering &amp; Permitting Services.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-prose font-body text-body-md text-pretty text-text-secondary">
              Browse every engineering, permitting, utility interconnection, storage, C&amp;I, and
              utility-scale service. Select any card to open its full service page.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs + Horizontal Carousel Controls */}
        <div className="mb-6 flex flex-col gap-4 border-b border-outline-light pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter service catalogue by discipline"
            className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {SERVICE_CATALOGUE_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 py-2 font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selected
                      ? 'border-primary bg-primary text-on-primary shadow-sm'
                      : 'border-outline-light bg-surface-card text-on-surface hover:border-primary/60 hover:bg-surface-subtle/60'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-nums ${selected ? 'text-accent' : 'text-text-secondary'}`}
                  >
                    {categoryCounts[category] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="shrink-0 font-label text-label-sm tabular-nums text-text-secondary">
              {filteredServices.length} of {SERVICE_CATALOGUE.length} services
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollLeft}
                aria-label="Previous services"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-outline-light bg-surface-card text-on-surface shadow-sm transition-all duration-state-change hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-outline-light disabled:hover:bg-surface-card disabled:hover:text-on-surface"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollRight}
                aria-label="Next services"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-outline-light bg-surface-card text-on-surface shadow-sm transition-all duration-state-change hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-outline-light disabled:hover:bg-surface-card disabled:hover:text-on-surface"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Service Cards */}
        <div
          ref={scrollerRef}
          onScroll={updateNavState}
          data-lenis-prevent
          className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-2 scroll-smooth sm:mx-0 sm:px-0 [scrollbar-color:#00BE64_transparent] [scrollbar-width:thin]"
        >
          {filteredServices.map((service) => (
            <a
              key={service.slug}
              data-service-card
              href={`/services/${service.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenServicePage(service.slug);
              }}
              className="group relative flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-outline-light bg-surface-card shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent hover:bg-soft-white hover:shadow-[0_18px_38px_-14px_rgba(0,190,100,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-[330px] lg:w-[355px]"
            >
              {/* Subtle top highlight strip on hover */}
              <div
                aria-hidden="true"
                className="h-1 w-full bg-outline-light/50 transition-colors duration-300 group-hover:bg-accent"
              />

              {/* Top Doodle & Number Vignette */}
              <div className="relative flex items-center justify-between border-b border-outline-light/80 bg-surface-subtle/50 px-5 py-4 transition-colors duration-300 group-hover:bg-accent/[0.09]">
                <div className="flex flex-col gap-1">
                  <span className="font-display text-headline-sm font-bold leading-none tabular-nums text-primary transition-colors duration-300 group-hover:text-accent">
                    {service.num}
                  </span>
                  <span className="font-label text-label-sm uppercase text-text-secondary">
                    {service.category}
                  </span>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-outline-light bg-surface-card text-primary transition-all duration-300 group-hover:scale-105 group-hover:border-accent/60 group-hover:bg-primary group-hover:text-accent">
                  <ServiceCardDoodle srNo={service.srNo} className="h-12 w-12" />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                <div>
                  <h3 className="font-headline text-title-lg font-bold leading-snug text-on-surface transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-4 font-body text-body-sm leading-relaxed text-text-secondary">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-outline-light/70 pt-4">
                  <span className="font-label text-label-sm text-primary transition-colors duration-300 group-hover:text-accent">
                    View Service Page
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-outline-light bg-surface text-primary transition-all duration-300 group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
