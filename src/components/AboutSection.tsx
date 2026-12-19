import { useEffect, useRef } from 'react';
import { ABOUT_SCROLL_ITEMS } from '../data/siteData';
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
      className="overflow-hidden border-t border-outline-light bg-surface py-section-sm lg:py-section-lg"
    >
      <div className="relative w-full overflow-hidden py-gutter-sm">
        {/* Top & Bottom Concave Panoramic Curve Masks */}
        <svg
          className="pointer-events-none absolute left-0 top-0 z-10 h-10 w-full text-surface md:h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,8 Q720,64 0,8 Z" fill="currentColor" />
        </svg>
        <svg
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-10 w-full text-surface md:h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,64 L1440,64 L1440,56 Q720,0 0,56 Z" fill="currentColor" />
        </svg>

        {/* Soft edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent md:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent md:w-24"
          aria-hidden="true"
        />

        {/* Centered Frosted Glass Quote Overlay */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-page-margin">
          <div className="max-w-2xl rounded-xl border border-soft-white/70 bg-surface-card/85 px-gutter-xl py-gutter-xl text-center shadow-sm backdrop-blur-md md:px-gutter-2xl md:py-gutter-2xl">
            <p className="font-headline text-title-lg text-balance text-on-surface-card md:text-headline-md">
              &ldquo;From the first drawing to the final engineering document, precision
              matters.&rdquo;
            </p>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex w-max items-center gap-gutter-md will-change-transform"
        >
          {/* Set 1 */}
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
          {/* Set 2 duplicate for seamless loop */}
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
