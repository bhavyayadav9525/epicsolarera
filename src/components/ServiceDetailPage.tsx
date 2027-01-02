import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { SERVICE_CATALOGUE, type ServiceCatalogueItem } from '../data/siteData';
import { ServiceCardDoodle, ServiceCatalogueBackdropDoodles } from './ServiceDoodles';

interface ServiceDetailPageProps {
  service: ServiceCatalogueItem;
  onNavigateHome: (sectionId?: string) => void;
  onOpenServicePage: (slug: string) => void;
  onRequestService: (serviceTitle: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigateHome,
  onOpenServicePage,
  onRequestService,
}: ServiceDetailPageProps) {
  const index = SERVICE_CATALOGUE.findIndex((s) => s.slug === service.slug);
  const prevService = index > 0 ? SERVICE_CATALOGUE[index - 1] : null;
  const nextService = index < SERVICE_CATALOGUE.length - 1 ? SERVICE_CATALOGUE[index + 1] : null;
  const relatedServices = SERVICE_CATALOGUE.filter(
    (item) => item.category === service.category && item.slug !== service.slug
  ).slice(0, 3);

  return (
    <div className="relative overflow-hidden bg-surface">
      {/* Hero Banner for Dedicated Service Page */}
      <section className="relative border-b border-outline-light bg-surface pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20">
        <ServiceCatalogueBackdropDoodles />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-page-margin">
          <button
            type="button"
            onClick={() => onNavigateHome('services')}
            className="mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline-light bg-surface-card px-4 py-2 font-label text-label-sm text-on-surface shadow-sm transition-colors duration-state-change hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Service Catalogue</span>
          </button>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="font-display text-title-lg font-bold tabular-nums text-accent">
                  {service.num}
                </span>
                <span className="text-outline-light" aria-hidden="true">
                  /
                </span>
                <span className="font-label text-label-sm uppercase text-text-secondary">
                  {service.category}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-balance text-on-surface">
                {service.title}
              </h1>

              <p className="mt-5 max-w-prose font-body text-body-lg leading-relaxed text-text-secondary">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestService(service.title)}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Request This Service</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('plan-sets')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline-light bg-surface-card px-5 py-3.5 font-label text-label-lg text-on-surface transition-colors duration-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>View Sample Plan Sets</span>
                </button>
              </div>
            </div>

            {/* Framed Engineering Doodle Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-outline-dark bg-surface-dark p-8 text-accent shadow-lg sm:p-10">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 280"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-10"
                >
                  <path
                    d="M40 0v280M120 0v280M200 0v280M280 0v280M360 0v280M0 70h400M0 140h400M0 210h400"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center justify-center py-4 text-center">
                  <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-accent/40 bg-surface-dark-elevated/90 shadow-md sm:h-40 sm:w-40">
                    <ServiceCardDoodle srNo={service.srNo} className="h-24 w-24 sm:h-28 sm:w-28" />
                  </div>
                  <p className="mt-6 font-label text-label-sm uppercase text-accent">
                    Service {service.num} of {SERVICE_CATALOGUE.length}
                  </p>
                  <p className="mt-1 font-body text-body-sm text-text-secondary-dark">
                    Tailored to project scope, equipment &amp; local AHJ requirements
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Typical Inputs */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-page-margin sm:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-2xl border border-outline-light bg-surface-card p-6 shadow-sm sm:p-8 lg:col-span-7">
            <span className="font-label text-label-sm uppercase text-primary">
              Typical Deliverables
            </span>
            <h2 className="mt-2 font-headline text-headline-sm font-bold text-on-surface">
              What&apos;s included in this scope
            </h2>
            <ul className="mt-6 space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-body-md text-on-surface">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-outline-light bg-surface-subtle/50 p-6 shadow-sm sm:p-8 lg:col-span-5">
            <span className="font-label text-label-sm uppercase text-primary">
              Project Intake
            </span>
            <h2 className="mt-2 font-headline text-headline-sm font-bold text-on-surface">
              Information needed to start
            </h2>
            <ul className="mt-6 space-y-4">
              {service.inputs.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-body-md text-on-surface">
                  <FileText
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Simple 3-Step Workflow Strip */}
        <div className="mt-8 rounded-2xl border border-outline-light bg-surface-card p-6 shadow-sm sm:p-8">
          <p className="mb-6 font-label text-label-sm uppercase text-text-secondary">
            How Delivery Works
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Share Project Scope',
                text: 'Send your site inputs, equipment list, and jurisdiction requirements through our inquiry form.',
              },
              {
                step: '02',
                title: 'Engineering & Drafting',
                text: 'Our team prepares coordinated documentation aligned with applicable utility and AHJ rules.',
              },
              {
                step: '03',
                title: 'Quality Check & Delivery',
                text: 'Review cross-sheet accuracy, receive final deliverables, and manage any agreed revisions.',
              },
            ].map((item) => (
              <div key={item.step} className="border-t border-outline-light pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0 first:md:border-l-0 first:md:pl-0">
                <span className="font-display text-title-md font-bold tabular-nums text-accent">
                  {item.step}
                </span>
                <h3 className="mt-1 font-title text-title-md font-bold text-on-surface">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-body text-body-sm text-text-secondary">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Services in Same Category */}
        {relatedServices.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-text-secondary">
                  Related Services
                </span>
                <h2 className="mt-1 font-headline text-headline-sm font-bold text-on-surface">
                  More in {service.category}
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenServicePage(rel.slug);
                  }}
                  className="group flex flex-col justify-between gap-4 rounded-xl border border-outline-light bg-surface-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_28px_-14px_rgba(0,190,100,0.4)]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="font-display text-title-md font-bold tabular-nums text-primary group-hover:text-accent">
                        {rel.num}
                      </span>
                      <div className="text-primary transition-colors group-hover:text-accent">
                        <ServiceCardDoodle srNo={rel.srNo} className="h-9 w-9" />
                      </div>
                    </div>
                    <h3 className="font-title text-title-md font-bold text-on-surface group-hover:text-primary">
                      {rel.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-body text-body-sm text-text-secondary">
                      {rel.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary group-hover:text-accent">
                    <span>Open Page</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Previous / Next Service Navigation */}
        <div className="mt-14 flex flex-col gap-4 border-t border-outline-light pt-8 sm:flex-row sm:items-center sm:justify-between">
          {prevService ? (
            <a
              href={`/services/${prevService.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenServicePage(prevService.slug);
              }}
              className="group flex items-center gap-3 rounded-xl border border-outline-light bg-surface-card px-4 py-3 transition-colors hover:border-accent hover:bg-surface-subtle/50 sm:max-w-[46%]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-x-1 group-hover:text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block font-label text-label-sm uppercase text-text-secondary">
                  Previous · {prevService.num}
                </span>
                <span className="block truncate font-title text-body-md font-bold text-on-surface">
                  {prevService.title}
                </span>
              </div>
            </a>
          ) : (
            <div />
          )}

          {nextService && (
            <a
              href={`/services/${nextService.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenServicePage(nextService.slug);
              }}
              className="group flex items-center justify-end gap-3 rounded-xl border border-outline-light bg-surface-card px-4 py-3 text-right transition-colors hover:border-accent hover:bg-surface-subtle/50 sm:max-w-[46%]"
            >
              <div className="min-w-0">
                <span className="block font-label text-label-sm uppercase text-text-secondary">
                  Next · {nextService.num}
                </span>
                <span className="block truncate font-title text-body-md font-bold text-on-surface">
                  {nextService.title}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
