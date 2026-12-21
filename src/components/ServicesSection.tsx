import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPANSION_SERVICES, SERVICES } from '../data/siteData';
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
    <>
      <section
        id="services"
        ref={sectionRef}
        className="relative border-t border-outline-light bg-surface lg:h-[260vh]"
      >
        <div className="relative overflow-hidden py-section-sm lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pb-10 lg:pt-24">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-24 bottom-12 h-96 w-96 rounded-full bg-deep-green/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-page-margin">
            {/* Section Header */}
            <div className="mb-gutter-lg grid grid-cols-1 items-end gap-gutter-md lg:grid-cols-12">
              <div className="flex flex-col gap-gutter-xs lg:col-span-7">
                <span className="font-label text-label-sm uppercase text-text-secondary">
                  Service Catalogue
                </span>
                <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface">
                  Core Solar Engineering Services.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="max-w-prose font-body text-body-md text-pretty text-text-secondary">
                  An extension of your project team—providing PV permit documentation, CAD
                  drafting, roof reports, and PE engineering coordination.
                </p>
              </div>
            </div>

            {/* Compact 2-Column Interactive Layout with matched vertical height */}
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
              {/* Left Column: 4 Core Service Cards */}
              <div className="flex flex-col justify-between gap-3 lg:col-span-5">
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
                      className={`group cursor-pointer rounded-xl border p-4 backdrop-blur-md transition-[transform,background-color,border-color,color,opacity] duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:p-5 ${
                        isActive
                          ? 'border-accent/60 bg-surface-dark/95 text-on-surface-dark shadow-md'
                          : 'border-outline-light bg-surface-card/75 text-on-surface-card shadow-sm hover:border-primary'
                      }`}
                    >
                      <div className="mb-1.5 flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-baseline gap-2.5">
                          <span
                            className={`shrink-0 font-display text-title-md tabular-nums ${
                              isActive ? 'text-accent' : 'text-primary'
                            }`}
                          >
                            {service.num}
                          </span>
                          <h3
                            className={`font-headline text-title-md xl:text-title-lg ${
                              isActive ? 'text-on-surface-dark' : 'text-on-surface-card'
                            }`}
                          >
                            {service.title}
                          </h3>
                        </div>
                        <span
                          className={`hidden shrink-0 whitespace-nowrap pt-1 font-label text-label-sm uppercase xl:inline ${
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
                      {isActive && (
                        <p className="mb-3 font-body text-body-sm text-on-surface-dark/80 lg:hidden">
                          {service.deliverables.join(' · ')}
                        </p>
                      )}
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

              {/* Right Column: Rounded Image Showcase matched to left stack height */}
              <div className="lg:col-span-7">
                <div className="relative h-64 w-full overflow-hidden rounded-xl border border-outline-light bg-surface-card/70 shadow-sm backdrop-blur-md sm:h-80 md:h-[440px] lg:h-full lg:min-h-[460px]">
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
                  <div className="absolute inset-x-3 bottom-3 z-10 rounded-xl border border-outline-dark/60 bg-surface-dark/85 p-3.5 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-4">
                    <div className="mb-1 font-label text-label-sm text-accent sm:mb-1.5">
                      Example Deliverables
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-body-sm text-on-surface-dark-elevated sm:gap-x-3">
                      {activeService.deliverables.map((item, i) => (
                        <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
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

      {/* Optional Phase-2 Service Extensions (clean unboxed horizontal band) */}
      <section className="border-t border-outline-light bg-surface-subtle/50 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-label text-label-sm uppercase text-text-secondary">
                Service Extensions
              </span>
              <h3 className="mt-1 font-headline text-title-lg text-on-surface sm:text-headline-md">
                Additional capabilities available upon confirmation
              </h3>
            </div>
            <p className="font-body text-body-sm text-text-secondary">
              Optional workflow extensions — confirm scope and tool availability per project.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 border-t border-outline-light pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPANSION_SERVICES.map((item) => (
              <div key={item.title} className="flex flex-col gap-1.5">
                <h4 className="font-title text-title-md text-on-surface">{item.title}</h4>
                <p className="font-body text-body-sm text-text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
