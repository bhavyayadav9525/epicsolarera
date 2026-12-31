import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import { BRAND_LOGO_SRC } from './BrandMark';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

type LegalModal = 'privacy' | 'terms' | null;

export function Footer({ onSelectService }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModal>(null);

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
        <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
          <div className="grid grid-cols-1 gap-gutter-xl border-b border-outline-dark pb-gutter-2xl md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Summary Column */}
            <div className="flex flex-col justify-between gap-gutter-md lg:col-span-4">
              <p className="max-w-xs font-body text-body-md text-text-secondary-dark">
                Precision-driven PV design, permit documentation and engineering support for solar
                installers, EPCs and renewable energy professionals.
              </p>
              <p className="pt-2 font-label text-label-sm uppercase text-accent">
                Engineered clarity. Solar momentum.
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
                href="#services"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Services
              </a>
              <a
                href="#plan-sets"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Plan Sets
              </a>
              <a
                href="#process"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Process
              </a>
              <a
                href="#faq"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                FAQ
              </a>
              <a
                href="#contact"
                className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
              >
                Submit Project
              </a>
            </div>

            {/* Services */}
            <div className="flex flex-col gap-gutter-sm lg:col-span-3">
              <h3 className="mb-1 font-label text-label-sm uppercase text-text-secondary-dark">
                Services
              </h3>
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent"
                >
                  {service.shortTitle}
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
                  className="break-all font-body text-body-sm text-on-surface-dark transition-colors hover:text-accent sm:break-normal"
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

          {/* Screen-Fitted Oversized Official Brand Logo (no background box) */}
          <div className="border-b border-outline-dark py-gutter-xl sm:py-gutter-2xl">
            <a
              href="#home"
              className="group flex w-full items-center justify-center rounded-md py-2 transition-transform duration-state-change hover:scale-[1.005] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:py-4"
              aria-label="Epic Solar Era Home"
            >
              <img
                src={BRAND_LOGO_SRC}
                alt="Epic Solar Era"
                className="h-auto w-full max-w-full object-contain sm:max-w-2xl lg:max-w-5xl"
              />
            </a>
          </div>

          {/* Compliance Note & Bottom Bar */}
          <div className="flex flex-col gap-4 pt-gutter-lg">
            <p className="font-body text-body-sm text-text-secondary-dark">
              Professional engineering review and stamping are coordinated only through
              appropriately licensed professionals in applicable jurisdictions. Epic Solar Era does
              not guarantee permit or utility approval.
            </p>
            <div className="flex flex-col items-start justify-between gap-gutter-md sm:flex-row sm:items-center">
              <p className="font-body text-body-sm text-text-secondary-dark">
                © {new Date().getFullYear()} Epic Solar Era. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-2">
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
        </div>
      </footer>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/80 p-4 backdrop-blur-sm sm:p-page-margin"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-outline-dark bg-surface-dark-elevated p-5 text-on-surface-dark shadow-lg sm:p-gutter-xl"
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
                  Project inquiries submitted through this site are sent securely to our project
                  database for engineering review and also saved locally in your browser so you can
                  revisit, copy, download, or email your brief directly. Selected reference files
                  remain on your device until you attach them to your email.
                </p>
                <p>
                  We do not sell, rent, or share project specifications, contact information, or
                  site documentation with third-party advertisers.
                </p>
              </div>
            ) : (
              <div className="space-y-3 font-body text-body-sm text-text-secondary-dark">
                <p>
                  All PV permit plan sets, CAD drawings, roof reports, and PE engineering
                  coordination services are scoped per individual project engagement and applicable
                  local AHJ codes.
                </p>
                <p>
                  No engineering stamp is issued without review by an appropriately licensed
                  professional in the relevant jurisdiction, and permit approval is subject to the
                  applicable authority having jurisdiction.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
