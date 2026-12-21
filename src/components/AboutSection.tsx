import { useEffect, useRef } from 'react';
import { ABOUT_SCROLL_ITEMS, SERVICE_STRIP_ITEMS } from '../data/siteData';
import { SmartImage } from './SmartImage';

export function AboutSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let posX = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY || 0;

    const onScroll = () => {
      const currentY = window.scrollY || 0;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollBoost = Math.max(-4, Math.min(4, scrollBoost + deltaY * 0.04));
    };

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      scrollBoost = Math.max(-4, Math.min(4, scrollBoost + delta * 0.03));
    };

    const animate = () => {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        posX -= 0.45 + scrollBoost;
        scrollBoost *= 0.9;
        if (Math.abs(scrollBoost) < 0.01) scrollBoost = 0;
        if (posX <= -halfWidth) {
          posX += halfWidth;
        } else if (posX > 0) {
          posX -= halfWidth;
        }
        track.style.transform = `translate3d(${posX.toFixed(2)}px, 0, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('wheel', onWheel, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', onScroll);
      track.removeEventListener('wheel', onWheel);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="about"
      className="overflow-hidden border-t border-outline-light bg-surface pb-section-sm lg:pb-section-lg"
    >
      {/* Service Capability Strip */}
      <div className="border-b border-outline-light bg-surface-dark py-4 text-on-surface-dark">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-2.5 px-4 text-center font-label text-label-sm uppercase tracking-wider sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-5 sm:px-page-margin">
          {SERVICE_STRIP_ITEMS.map((item, idx) => (
            <span key={item} className="inline-flex items-center justify-center gap-5 sm:whitespace-nowrap">
              <span>{item}</span>
              {idx < SERVICE_STRIP_ITEMS.length - 1 && (
                <span aria-hidden="true" className="hidden text-accent sm:inline">
                  •
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Problem / Solution Positioning Block */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-page-margin sm:py-section-sm lg:py-gutter-2xl">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-gutter-xs block font-label text-label-sm uppercase text-text-secondary">
              Built for Solar Teams
            </span>
            <h2 className="font-display text-[clamp(1.65rem,4vw,2.25rem)] font-semibold leading-[1.16] tracking-tight text-balance text-on-surface">
              Great solar projects need more than great equipment. They need great engineering.
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="max-w-prose font-body text-body-md text-pretty text-text-secondary md:text-body-lg">
              Behind every successful solar installation is a coordinated set of technical drawings,
              structural details and electrical documentation. Missing details, inconsistent layouts
              and repeated revisions can create unnecessary friction throughout a project. Epic
              Solar Era helps bridge that gap with carefully prepared solar documentation and
              engineering support, allowing your team to focus on project execution rather than
              drawing coordination.
            </p>
            <div className="grid grid-cols-1 gap-4 border-t border-outline-light pt-5 sm:grid-cols-3">
              <div>
                <h3 className="font-title text-title-md text-on-surface">Technical precision</h3>
                <p className="mt-1 font-body text-body-sm text-text-secondary">
                  Project-specific documentation with clarity and attention to detail.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-on-surface">Engineering confidence</h3>
                <p className="mt-1 font-body text-body-sm text-text-secondary">
                  PE coordination where structural or electrical review is required.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-on-surface">Operational efficiency</h3>
                <p className="mt-1 font-body text-body-sm text-text-secondary">
                  Designed to fit cleanly into installer and EPC workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panoramic Curved Horizontal Scroll */}
      <div className="relative w-full overflow-hidden py-gutter-sm">
        <svg
          className="pointer-events-none absolute left-0 top-0 z-10 h-8 w-full text-surface sm:h-12 md:h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,8 Q720,64 0,8 Z" fill="currentColor" />
        </svg>
        <svg
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-8 w-full text-surface sm:h-12 md:h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,64 L1440,64 L1440,56 Q720,0 0,56 Z" fill="currentColor" />
        </svg>

        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-surface to-transparent sm:w-16 md:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-surface to-transparent sm:w-16 md:w-24"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 py-10 sm:px-page-margin md:py-16">
          <div className="max-w-2xl rounded-xl border border-soft-white/70 bg-surface-card/90 px-5 py-5 text-center shadow-sm backdrop-blur-md sm:px-8 sm:py-7 md:px-gutter-2xl md:py-gutter-xl">
            <p className="font-headline text-body-md font-semibold text-balance text-on-surface-card sm:text-title-lg md:text-headline-md">
              &ldquo;Epic Solar Era turns complex solar project requirements into clear, coordinated
              engineering documentation.&rdquo;
            </p>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex w-max items-center gap-gutter-md will-change-transform"
        >
          {ABOUT_SCROLL_ITEMS.map((item, idx) => (
            <div
              key={`about-a-${idx}`}
              className={`${item.widthClass} shrink-0 overflow-hidden rounded-xl border border-outline-light bg-surface-card`}
            >
              <SmartImage
                src={item.asset.src}
                alt={item.asset.alt}
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
          ))}
          {ABOUT_SCROLL_ITEMS.map((item, idx) => (
            <div
              key={`about-b-${idx}`}
              aria-hidden="true"
              className={`${item.widthClass} shrink-0 overflow-hidden rounded-xl border border-outline-light bg-surface-card`}
            >
              <SmartImage
                src={item.asset.src}
                alt={item.asset.alt}
                ariaHidden
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
