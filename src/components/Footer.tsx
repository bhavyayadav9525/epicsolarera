import { useEffect, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

const TARGET_BRAND_TEXT = 'EPIC SOLAR ERA';
const ASCII_FRAMES = ['6980 73678 379', '7665 82698 265', '0698 07367 837'];

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

type LegalModal = 'privacy' | 'terms' | null;

export function Footer({ onSelectService }: FooterProps) {
  const logoRef = useRef<HTMLAnchorElement>(null);
  const [wordmarkText, setWordmarkText] = useState(TARGET_BRAND_TEXT);
  const [wordmarkAccent, setWordmarkAccent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModal>(null);

  useEffect(() => {
    const logo = logoRef.current;
    if (!logo || !('IntersectionObserver' in window)) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let intervalId: number | undefined;
    let timerId: number | undefined;

    const clearTimers = () => {
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            clearTimers();
            let frameIdx = 0;
            setWordmarkText(ASCII_FRAMES[0]);
            setWordmarkAccent(true);

            intervalId = window.setInterval(() => {
              frameIdx = (frameIdx + 1) % ASCII_FRAMES.length;
              setWordmarkText(ASCII_FRAMES[frameIdx]);
            }, 220);

            timerId = window.setTimeout(() => {
              if (intervalId !== undefined) window.clearInterval(intervalId);
              setWordmarkText(TARGET_BRAND_TEXT);
              setWordmarkAccent(false);
            }, 1500);
          } else {
            clearTimers();
            setWordmarkText(TARGET_BRAND_TEXT);
            setWordmarkAccent(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(logo);
    return () => {
      clearTimers();
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!legalModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalModal]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  };

  return (
    <>
      <footer
        id="footer-contact"
        className="border-t border-outline-dark bg-surface-dark pb-gutter-xl pt-section-sm text-on-surface-dark"
      >
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 gap-gutter-xl border-b border-outline-dark pb-gutter-2xl md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Summary Column */}
            <div className="flex flex-col justify-between gap-gutter-md lg:col-span-4">
              <p className="max-w-xs font-body text-body-md text-text-secondary-dark">
                Solar engineering services for residential, commercial, and industrial photovoltaic
                projects.
              </p>
              <p className="pt-2 font-label text-label-sm uppercase text-accent">
                Engineering a brighter energy era.
              </p>
            </div>

            {/* Navigation */}
            <div className="flex flex-col gap-gutter-sm lg:col-span-2">
              <h3 className="mb-1 font-label text-label-sm uppercase text-text-secondary-dark">
                Navigation
              </h3>
              <a
                href="#home"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Home
              </a>
              <a
                href="#about"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                About
              </a>
              <a
                href="#services"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Services
              </a>
              <a
                href="#process"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Our Process
              </a>
              <a
                href="#contact"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Contact
              </a>
            </div>

            {/* Services */}
            <div className="flex flex-col gap-gutter-sm lg:col-span-3">
              <h3 className="mb-1 font-label text-label-sm uppercase text-text-secondary-dark">
                Services
              </h3>
              {[
                { label: 'PV Permit Sets', value: 'PV Permit Sets' },
                { label: 'CAD Design & Drafting', value: 'CAD Design & Drafting' },
                { label: 'PE Stamping', value: 'PE Structural & Electrical Stamping' },
                { label: 'PVSyst & Energy Modeling', value: 'PVSyst & Energy Modeling' },
              ].map((item) => (
                <a
                  key={item.value}
                  href="#contact"
                  onClick={() => onSelectService(item.value)}
                  className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-gutter-sm lg:col-span-3">
              <h3 className="mb-1 font-label text-label-sm uppercase text-text-secondary-dark">
                Contact
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
                >
                  {CONTACT_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center justify-center rounded-md p-1 text-text-secondary-dark transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <span className="font-body text-body-sm text-text-secondary-dark">
                {CONTACT_INFO.coverage}
              </span>
              <span className="font-body text-body-sm text-text-secondary-dark">
                {CONTACT_INFO.hours}
              </span>
            </div>
          </div>

          {/* Screen-Fitted Oversized Brand Logo */}
          <div className="border-b border-outline-dark py-gutter-2xl">
            <a
              ref={logoRef}
              href="#home"
              className="group block w-full rounded-md text-on-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Epic Solar Era Home"
            >
              <svg viewBox="0 0 1200 140" className="h-auto w-full" role="img" aria-label="EPIC SOLAR ERA">
                <rect
                  x="8"
                  y="20"
                  width="100"
                  height="100"
                  rx="22"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                />
                <path
                  d="M33 95L58 45L83 95H33Z"
                  stroke="currentColor"
                  strokeWidth="5.5"
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle cx="58" cy="70" r="8" fill="#C5F36A" />
                <text
                  x="142"
                  y="106"
                  fontFamily="'Space Grotesk', sans-serif"
                  fontSize="108"
                  fontWeight="700"
                  letterSpacing="-2"
                  fill={wordmarkAccent ? '#C5F36A' : 'currentColor'}
                >
                  {wordmarkText}
                </text>
              </svg>
            </a>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col items-start justify-between gap-gutter-md pt-gutter-lg sm:flex-row sm:items-center">
            <p className="font-body text-body-sm text-text-secondary-dark">
              © {new Date().getFullYear()} Epic Solar Era. All rights reserved.
            </p>
            <div className="flex items-center gap-gutter-lg">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer font-body text-body-sm text-text-secondary-dark transition-colors hover:text-on-surface-dark"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer font-body text-body-sm text-text-secondary-dark transition-colors hover:text-on-surface-dark"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/80 p-page-margin backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-outline-dark bg-surface-dark-elevated p-gutter-xl text-on-surface-dark shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-outline-dark pb-3">
              <h3 id="legal-modal-title" className="font-headline text-title-lg">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="cursor-pointer rounded-full p-1.5 text-text-secondary-dark hover:bg-surface-dark hover:text-on-surface-dark"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {legalModal === 'privacy' ? (
              <div className="space-y-3 font-body text-body-sm text-text-secondary-dark">
                <p>
                  Project inquiries submitted through this site are stored locally in your browser
                  so you can review, copy, download, or send your engineering brief directly.
                </p>
                <p>
                  We do not sell, rent, or share project specifications, contact information, or
                  site documentation with third-party advertisers.
                </p>
              </div>
            ) : (
              <div className="space-y-3 font-body text-body-sm text-text-secondary-dark">
                <p>
                  All PV permit sets, CAD drawings, PE structural and electrical stamps, and PVSyst
                  energy yield reports are scoped per individual project engagement and applicable
                  local AHJ codes.
                </p>
                <p>
                  Submitting an inquiry brief initiates a scoping conversation and does not
                  constitute a stamped engineering deliverable or binding service contract.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
