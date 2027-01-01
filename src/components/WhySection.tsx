import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Layers,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { WHY_PILLARS, type PillarItem } from '../data/siteData';
import { SmartImage } from './SmartImage';

function PillarIcon({ icon, className = 'h-7 w-7 text-accent' }: { icon: PillarItem['icon']; className?: string }) {
  switch (icon) {
    case 'crosshair':
      return <Crosshair className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}

const QA_CHECKS = [
  'Completeness Check',
  'Sheet Coordination',
  'Equipment Consistency',
  'Code & Site Alignment',
];

export function WhySection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPillar = selectedIndex !== null ? WHY_PILLARS[selectedIndex] : null;
  const isFirstModal = selectedIndex === 0;
  const isLastModal = selectedIndex === WHY_PILLARS.length - 1;

  const updateNavState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    updateNavState();
    window.addEventListener('resize', updateNavState, { passive: true });
    return () => window.removeEventListener('resize', updateNavState);
  }, [updateNavState]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      else if (e.key === 'ArrowLeft' && selectedIndex > 0) setSelectedIndex(selectedIndex - 1);
      else if (e.key === 'ArrowRight' && selectedIndex < WHY_PILLARS.length - 1) {
        setSelectedIndex(selectedIndex + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('button[data-pillar-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : Math.max(300, el.clientWidth * 0.8);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="why-epic-solar"
        className="relative overflow-hidden bg-surface-dark py-section-sm text-on-surface-dark lg:py-section-lg"
      >
        {/* Subtle technical grid line graphic */}
        <svg
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2 text-accent opacity-10"
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M100 0V600M250 0V600M400 0V600M550 0V600M0 150H600M0 300H600M0 450H600"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="400" cy="300" r="140" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-page-margin">
          {/* Centered Header & Quality Review Focus */}
          <div className="mx-auto mb-gutter-xl max-w-3xl text-center">
            <span className="mb-gutter-sm block font-label text-label-sm uppercase text-accent">
              Why Epic Solar Era
            </span>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface-dark">
              An engineering partner built for clarity.
            </h2>

            <div className="mt-6 border-t border-outline-dark pt-5">
              <p className="mb-3 font-label text-label-sm uppercase text-accent">
                Quality Review Focus
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-body-sm text-text-secondary-dark">
                {QA_CHECKS.map((check) => (
                  <span key={check}>{check}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Clickable Cards Row with Left / Right Navigation Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous pillar cards"
              tabIndex={canPrev ? 0 : -1}
              className={`hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark-elevated text-on-surface-dark shadow-md transition-[opacity,background-color,border-color,color] duration-state-change hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex ${
                canPrev ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              ref={scrollerRef}
              onScroll={updateNavState}
              data-lenis-prevent
              className="flex w-full min-w-0 flex-1 snap-x snap-mandatory gap-gutter-lg overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {WHY_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.num}
                  type="button"
                  data-pillar-card
                  onClick={() => setSelectedIndex(idx)}
                  className="group flex w-[86%] shrink-0 cursor-pointer snap-start flex-col gap-gutter-md rounded-xl border border-outline-dark bg-surface-dark-elevated/80 p-5 text-left text-on-surface-dark-elevated shadow-md backdrop-blur-md transition-[transform,border-color,background-color,box-shadow] duration-state-change hover:-translate-y-1 hover:border-accent hover:bg-surface-dark-elevated hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-[calc(50%-0.75rem)] sm:p-6 lg:w-[calc(33.333%-1rem)]"
                >
                  <div className="h-44 w-full shrink-0 overflow-hidden rounded-lg border border-outline-dark/60">
                    <SmartImage
                      src={pillar.image.src}
                      alt={pillar.image.alt}
                      className="h-full w-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                    />
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <PillarIcon icon={pillar.icon} />
                    <span className="font-label text-label-sm tabular-nums text-text-secondary-dark">
                      {pillar.num}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg text-on-surface-dark-elevated transition-colors group-hover:text-accent">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-md text-text-secondary-dark">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-auto flex w-full items-center gap-1.5 border-t border-outline-dark/70 pt-3 font-label text-label-sm text-accent">
                    <span>View Details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next pillar cards"
              tabIndex={canNext ? 0 : -1}
              className={`hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark-elevated text-on-surface-dark shadow-md transition-[opacity,background-color,border-color,color] duration-state-change hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex ${
                canNext ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Left / Right Navigation Buttons */}
          <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
            {canPrev && (
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous pillar cards"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark-elevated text-on-surface-dark shadow-md transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            {canNext && (
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next pillar cards"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark-elevated text-on-surface-dark shadow-md transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Pillar Detail Modal */}
      {selectedPillar && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pillar-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            data-lenis-prevent
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-outline-dark bg-surface-dark-elevated text-on-surface-dark shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-outline-dark bg-surface-dark/60 px-5 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="font-label text-label-sm tabular-nums text-accent">
                  {selectedPillar.num}
                </span>
                <span aria-hidden="true" className="text-text-secondary-dark">
                  ·
                </span>
                <span className="truncate font-label text-label-sm uppercase text-text-secondary-dark">
                  Why Epic Solar Era
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {!isFirstModal && (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(selectedIndex - 1)}
                    aria-label="Previous pillar detail"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark text-on-surface-dark transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {!isLastModal && (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(selectedIndex + 1)}
                    aria-label="Next pillar detail"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark text-on-surface-dark transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close detail view"
                  className="ml-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-dark bg-surface-dark text-on-surface-dark transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-6">
              <div className="mb-5 h-48 w-full overflow-hidden rounded-lg border border-outline-dark sm:h-56">
                <SmartImage
                  src={selectedPillar.image.src}
                  alt={selectedPillar.image.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-center gap-3">
                <PillarIcon icon={selectedPillar.icon} className="h-6 w-6 shrink-0 text-accent" />
                <h3
                  id="pillar-modal-title"
                  className="font-headline text-headline-md text-on-surface-dark"
                >
                  {selectedPillar.title}
                </h3>
              </div>

              <p className="mt-3 font-body text-body-md text-on-surface-dark/95">
                {selectedPillar.description}
              </p>
              <p className="mt-3 font-body text-body-sm leading-relaxed text-text-secondary-dark sm:text-body-md">
                {selectedPillar.extendedDescription}
              </p>

              <div className="mt-6 border-t border-outline-dark pt-5">
                <p className="mb-3 font-label text-label-sm uppercase text-accent">
                  Key Practices &amp; Scope
                </p>
                <ul className="space-y-2.5">
                  {selectedPillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-sm text-on-surface-dark"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-outline-dark pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm font-body text-body-sm text-text-secondary-dark">
                  {selectedPillar.workflowNote}
                </p>
                <a
                  href="#contact"
                  onClick={() => setSelectedIndex(null)}
                  className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 font-label text-label-lg text-on-accent transition-colors hover:bg-soft-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
