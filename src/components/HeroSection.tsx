import { HERO_TRACKS } from '../data/siteData';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface pb-section-sm pt-gutter-md lg:py-gutter-lg"
    >
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="hero-tracks-container relative h-[480px] overflow-hidden rounded-xl border border-outline-light bg-surface-subtle/50 p-3 md:h-[620px] md:p-4">
          {/* Soft top/bottom fade masks */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-surface to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-surface to-transparent"
            aria-hidden="true"
          />

          {/* Centered Fade-In Title Overlay */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-gutter-lg">
            <div className="hero-title-fade max-w-3xl rounded-xl border border-outline-dark/60 bg-surface-dark/70 px-6 py-6 text-center shadow-sm backdrop-blur-md md:px-12 md:py-10">
              <h1 className="font-display text-display-xl-mobile text-balance text-on-surface-dark md:text-display-xl">
                Engineering the Energy Behind Tomorrow.
              </h1>
            </div>
          </div>

          <div className="grid h-full grid-cols-2 items-start gap-3 md:grid-cols-4">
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
