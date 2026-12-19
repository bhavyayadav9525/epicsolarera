import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

export function BrandPreloader() {
  const [hidden, setHidden] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [eased, setEased] = useState(0);

  useEffect(() => {
    if (hidden) return;

    let rafId = 0;
    let exitTimer: number | undefined;
    let hideTimer: number | undefined;
    let startTime: number | null = null;
    const duration = 750;

    const step = (ts: number) => {
      if (startTime === null) startTime = ts;
      const elapsed = ts - startTime;
      const rawProgress = Math.min(1, elapsed / duration);
      const easedVal = 1 - Math.pow(1 - rawProgress, 3);
      const pct = Math.round(easedVal * 100);

      setEased(easedVal);
      setPercent(pct);

      if (rawProgress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          hideTimer = window.setTimeout(() => {
            setHidden(true);
          }, 350);
        }, 60);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [hidden]);

  if (hidden) return null;

  const statusText =
    percent < 40 ? 'Initializing' : percent < 90 ? 'Calibrating PV Systems' : 'Solar-Ready';

  return (
    <div
      id="brand-preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Epic Solar Era"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-surface-dark p-gutter-xl text-on-surface-dark transition-[opacity,transform] duration-surface-enter ease-surface-enter md:p-gutter-2xl ${
        exiting ? 'pointer-events-none -translate-y-4 opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle technical solar grid lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-accent opacity-10"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M200 0V800M400 0V800M600 0V800M800 0V800M1000 0V800M0 200H1200M0 400H1200M0 600H1200"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="600" cy="400" r="220" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Top Brand Lockup */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-3 text-on-surface-dark">
          <BrandMark size={32} />
          <span className="font-display text-title-md tracking-tight">EPIC SOLAR ERA</span>
        </div>
        <span className="font-label text-label-sm text-text-secondary-dark">
          Solar Engineering
        </span>
      </div>

      {/* Center 0 to 100 Counter & Progress Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center gap-gutter-lg text-center">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-display-xl tabular-nums text-accent">
            {percent < 10 ? `0${percent}` : String(percent)}
          </span>
          <span className="font-display text-headline-md text-on-surface-dark">%</span>
        </div>
        <div className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-outline-dark">
          <div
            className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-state-change"
            style={{ transform: `scaleX(${eased.toFixed(3)})` }}
          />
        </div>
        <p className="font-body text-body-md text-text-secondary-dark">
          Engineering precision meets creative digital experiences.
        </p>
      </div>

      {/* Bottom Tagline */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-outline-dark pt-gutter-md">
        <span className="font-label text-label-sm text-accent">
          Engineering a brighter energy era.
        </span>
        <span className="font-label text-label-sm text-text-secondary-dark">{statusText}</span>
      </div>
    </div>
  );
}
