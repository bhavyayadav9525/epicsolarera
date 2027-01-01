import { ArrowRight } from 'lucide-react';
import { HERO_TRACKS } from '../data/siteData';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface pb-section-sm pt-gutter-md lg:py-gutter-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
        <div className="hero-tracks-container relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-xl border border-outline-light bg-surface-subtle/50 px-3 py-10 sm:min-h-[540px] sm:px-6 sm:py-14 md:min-h-[620px] md:px-8 md:py-16">
          {/* Soft top/bottom fade masks */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-surface to-transparent sm:h-16 md:h-20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-surface to-transparent sm:h-16 md:h-20"
            aria-hidden="true"
          />

          {/* Centered Frosted Dark Overlay with Blueprint Positioning & CTAs */}
          <div className="hero-title-fade relative z-20 w-full max-w-3xl rounded-xl border border-outline-dark/70 bg-surface-dark/80 px-5 py-6 text-center shadow-lg backdrop-blur-md sm:px-8 sm:py-8 md:px-12 md:py-10">
            <p className="mb-2.5 font-label text-label-sm uppercase text-accent sm:mb-3">
              Engineered clarity. Solar momentum.
            </p>
            <h1 className="font-display text-[clamp(1.75rem,5.2vw,4rem)] font-bold leading-[1.08] tracking-tight text-balance text-on-surface-dark">
              Solar Permit Design for Approval. Detailed for Installation.
            </h1>
            <p className="mx-auto mt-3.5 max-w-2xl font-body text-body-sm text-pretty text-text-secondary-dark sm:mt-4 sm:text-body-md md:text-body-lg">
              Epic Solar Era delivers precision-driven solar PV design, permit documentation and
              engineering support that helps solar professionals move projects forward with
              confidence.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#contact"
                className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3 font-label text-label-lg text-on-accent transition-colors duration-state-change hover:bg-soft-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
              >
                <span>Discuss a Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#services"
                className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-outline-dark bg-surface-dark/60 px-6 py-3 font-label text-label-lg text-on-surface-dark transition-colors duration-state-change hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="absolute inset-0 grid h-full grid-cols-2 items-start gap-3 p-3 md:grid-cols-4 md:p-4">
            {HERO_TRACKS.map((track) => (
              <div
                key={track.id}
                className={`${track.visibilityClass ?? 'flex'} ${track.animationClass} ${
                  track.offsetClass ?? ''
                } flex-col gap-3 pb-3`}
              >
                {/* Set 1 */}
                {track.items.map((item, idx) => (
                  <div
                    key={`${track.id}-a-${idx}`}
                    className="group overflow-hidden rounded-lg border border-outline-light bg-surface-card"
                  >
                    <SmartImage
                      src={item.asset.src}
                      alt={item.asset.alt}
                      className={`w-full ${item.aspectClass} object-cover transition-transform duration-card-hover group-hover:scale-105`}
                    />
                  </div>
                ))}
                {/* Set 2 duplicate for seamless infinite loop */}
                {track.items.map((item, idx) => (
                  <div
                    key={`${track.id}-b-${idx}`}
                    aria-hidden="true"
                    className="overflow-hidden rounded-lg border border-outline-light bg-surface-card"
                  >
                    <SmartImage
                      src={item.asset.src}
                      alt={item.asset.alt}
                      ariaHidden
                      className={`w-full ${item.aspectClass} object-cover`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
