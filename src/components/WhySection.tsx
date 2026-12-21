import { useEffect, useRef } from 'react';
import {
  Crosshair,
  Layers,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { WHY_PILLARS, type PillarItem } from '../data/siteData';
import { SmartImage } from './SmartImage';

function PillarIcon({ icon }: { icon: PillarItem['icon'] }) {
  const cls = 'h-7 w-7 text-accent';
  switch (icon) {
    case 'crosshair':
      return <Crosshair className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

const QA_CHECKS = [
  'Completeness Check',
  'Sheet Coordination',
  'Equipment Consistency',
  'Code & Site Alignment',
];

export function WhySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const update = () => {
      if (window.innerWidth < 1024) {
        track.style.transform = '';
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top > 0) {
        track.style.transform = 'translate3d(0px, 0, 0)';
        return;
      }
      const scrollableSpan = section.offsetHeight - vh;
      if (scrollableSpan <= 40) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollableSpan));
      const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      track.style.transform = `translate3d(${(-progress * maxShift).toFixed(2)}px, 0, 0)`;
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      id="why-epic-solar"
      ref={sectionRef}
      className="relative bg-surface-dark text-on-surface-dark lg:h-[300vh]"
    >
      <div className="relative overflow-hidden py-section-sm lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:pb-12 lg:pt-24">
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
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            {/* Left Column: Heading & QA Review Bar */}
            <div className="flex flex-col gap-gutter-lg lg:col-span-4">
              <div>
                <span className="mb-gutter-sm block font-label text-label-sm uppercase text-accent">
                  Why Epic Solar Era
                </span>
                <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface-dark">
                  An engineering partner built for clarity.
                </h2>
              </div>

              <div className="border-t border-outline-dark pt-5">
                <p className="mb-3 font-label text-label-sm uppercase text-accent">
                  Quality Review Focus
                </p>
                <div className="grid grid-cols-1 gap-x-4 gap-y-2 font-body text-body-sm text-text-secondary-dark sm:grid-cols-2">
                  {QA_CHECKS.map((check) => (
                    <span key={check}>{check}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Horizontal Scroll Track (6 Differentiators) */}
            <div ref={viewportRef} className="lg:col-span-8 lg:overflow-hidden">
              <div
                ref={trackRef}
                className="grid grid-cols-1 items-stretch gap-4 will-change-transform sm:grid-cols-2 lg:flex lg:flex-row lg:gap-gutter-lg"
              >
                {WHY_PILLARS.map((pillar) => (
                  <article
                    key={pillar.num}
                    className="flex w-full flex-col gap-gutter-md rounded-xl border border-outline-dark bg-surface-dark-elevated/75 p-5 text-on-surface-dark-elevated shadow-md backdrop-blur-md sm:p-6 lg:w-[360px] lg:shrink-0"
                  >
                    <div className="h-44 w-full shrink-0 overflow-hidden rounded-lg border border-outline-dark/60">
                      <SmartImage
                        src={pillar.image.src}
                        alt={pillar.image.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <PillarIcon icon={pillar.icon} />
                      <span className="font-label text-label-sm tabular-nums text-text-secondary-dark">
                        {pillar.num}
                      </span>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-lg text-on-surface-dark-elevated">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-body-md text-text-secondary-dark">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
