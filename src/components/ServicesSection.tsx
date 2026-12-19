import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const manualLockUntilRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      if (Date.now() < manualLockUntilRef.current) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rect.top > 0) {
        setActiveIndex(0);
        return;
      }

      const scrollableSpan = section.offsetHeight - vh;
      const progress =
        window.innerWidth >= 1024 && scrollableSpan > 40
          ? -rect.top / scrollableSpan
          : -rect.top / Math.max(1, rect.height * 0.65);

      if (progress >= 1) {
        setActiveIndex(SERVICES.length - 1);
        return;
      }

      const clamped = Math.max(0, Math.min(0.9999, progress));
      setActiveIndex(Math.floor(clamped * SERVICES.length));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activateCard = (idx: number) => {
    manualLockUntilRef.current = Date.now() + 2000;
    setActiveIndex(idx);
  };

  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative border-t border-outline-light bg-surface lg:h-[260vh]"
    >
      <div className="relative overflow-hidden py-section-sm lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-gutter-lg lg:pt-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-12 h-96 w-96 rounded-full bg-deep-green/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-page-margin">
          {/* Section Header */}
          <div className="mb-gutter-lg grid grid-cols-1 items-end gap-gutter-md lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-xs lg:col-span-7">
              <span className="font-label text-label-sm uppercase text-text-secondary">
                Our Services
              </span>
              <h2 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
                Comprehensive Solar Solutions.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-prose font-body text-body-md text-pretty text-text-secondary">
                From residential rooftops to massive industrial arrays, we provide the technical
                backbone for your solar installations.
              </p>
            </div>
          </div>

          {/* Compact 2-Column Interactive Layout */}
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            {/* Left Column: 4 Interactive Service Cards */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={service.id}
                    tabIndex={0}
                    onClick={() => activateCard(idx)}
                    onMouseEnter={() => activateCard(idx)}
                    onFocus={() => activateCard(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        activateCard(idx);
                      }
                    }}
                    className={`group cursor-pointer rounded-xl border p-4 backdrop-blur-md transition-[transform,background-color,border-color,color,opacity] duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:p-5 ${
                      isActive
                        ? 'border-accent/60 bg-surface-dark/95 text-on-surface-dark shadow-md'
                        : 'border-outline-light bg-surface-card/75 text-on-surface-card shadow-sm hover:border-primary'
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-display text-title-md tabular-nums ${
                            isActive ? 'text-accent' : 'text-primary'
                          }`}
                        >
                          {service.num}
                        </span>
                        <h3
                          className={`font-headline text-title-lg ${
                            isActive ? 'text-on-surface-dark' : 'text-on-surface-card'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 whitespace-nowrap font-label text-label-sm uppercase ${
                          isActive ? 'text-accent' : 'text-text-secondary'
                        }`}
                      >
                        {service.tag}
                      </span>
                    </div>
                    <p
                      className={`mb-3 font-body text-body-sm ${
                        isActive ? 'text-text-secondary-dark' : 'text-text-secondary'
                      }`}
                    >
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectService(service.title);
                        }}
                        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-label text-label-sm transition-[transform,background-color,color] duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 ${
                          isActive
                            ? 'bg-accent text-on-accent hover:bg-soft-white focus-visible:ring-accent'
                            : 'bg-surface-subtle text-on-surface-subtle hover:bg-primary hover:text-on-primary focus-visible:ring-primary'
                        }`}
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-state-change group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Column: Rounded Image Showcase */}
            <div className="lg:col-span-7">
              <div className="relative h-80 w-full overflow-hidden rounded-xl border border-outline-light bg-surface-card/70 shadow-sm backdrop-blur-md md:h-[460px] lg:h-[480px]">
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={service.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full transition-[opacity,transform] duration-surface-enter ease-surface-enter ${
                        isActive
                          ? 'scale-100 opacity-100'
                          : 'pointer-events-none scale-105 opacity-0'
                      }`}
                    >
                      <SmartImage
                        src={service.image.src}
                        alt={service.image.alt}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    </div>
                  );
                })}

                {/* Measured scrim + Deliverables bar */}
                <div className="absolute inset-x-4 bottom-4 z-10 rounded-xl border border-outline-dark/60 bg-surface-dark/85 p-4 backdrop-blur-md">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-label text-label-sm text-on-surface-dark-elevated">
                    {activeService.deliverables.map((item, i) => (
                      <span key={item} className="inline-flex items-center gap-3">
                        <span>{item}</span>
                        {i < activeService.deliverables.length - 1 && (
                          <span aria-hidden="true" className="text-accent">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
