import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Maximize2,
  X,
} from 'lucide-react';
import { PERMIT_SET_TABS } from '../data/siteData';
import { BRAND_LOGO_SRC } from './BrandMark';

interface BlueprintViewerSectionProps {
  onRequestPermitSet: () => void;
}

export function BlueprintViewerSection({ onRequestPermitSet }: BlueprintViewerSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>(PERMIT_SET_TABS[0].id);
  const [activeId, setActiveId] = useState<string>(PERMIT_SET_TABS[0].sheets[0].id);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeTab =
    PERMIT_SET_TABS.find((tab) => tab.id === activeTabId) ?? PERMIT_SET_TABS[0];
  const sheets = activeTab.sheets;
  const hasSheets = sheets.length > 0;

  const activeIndex = hasSheets
    ? Math.max(
        0,
        sheets.findIndex((sheet) => sheet.id === activeId)
      )
    : 0;
  const activeSheet = hasSheets ? (sheets[activeIndex] ?? sheets[0]) : null;

  const isFirst = activeIndex === 0;
  const isLast = activeIndex === sheets.length - 1;

  const handleTabChange = (tabId: string) => {
    const nextTab = PERMIT_SET_TABS.find((tab) => tab.id === tabId);
    if (!nextTab) return;
    setActiveTabId(nextTab.id);
    setZoomOpen(false);
    if (nextTab.sheets.length > 0) {
      setActiveId(nextTab.sheets[0].id);
    }
  };

  const goPrev = () => {
    if (!hasSheets || isFirst) return;
    setActiveId(sheets[activeIndex - 1].id);
  };

  const goNext = () => {
    if (!hasSheets || isLast) return;
    setActiveId(sheets[activeIndex + 1].id);
  };

  useEffect(() => {
    if (!zoomOpen || !hasSheets) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen, activeIndex, activeTabId]);

  return (
    <>
      <section
        id="plan-sets"
        className="border-t border-outline-light bg-surface py-section-sm lg:py-section-lg"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
          <div className="mb-gutter-md grid grid-cols-1 items-end gap-gutter-md lg:mb-gutter-lg lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-gutter-xs block font-label text-label-sm uppercase text-text-secondary">
                Interactive Permit-Set Breakdown
              </span>
              <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface">
                See what goes inside a coordinated plan set.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-prose font-body text-body-md text-text-secondary">
                Explore a configurable overview of typical drawing sheets. Final package contents
                depend on project scope, equipment, and local jurisdictional requirements.
              </p>
            </div>
          </div>

          {/* Permit-Set Category Tabs */}
          <div
            role="tablist"
            aria-label="Permit set categories"
            className="-mx-4 mb-gutter-lg flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:mb-gutter-xl"
          >
            {PERMIT_SET_TABS.map((tab) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  id={`permit-category-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`permit-category-panel-${tab.id}`}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg border px-4 py-2.5 text-left transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selected
                      ? 'border-primary bg-primary text-on-primary shadow-sm'
                      : 'border-outline-light bg-surface-card text-on-surface hover:border-primary/60 hover:bg-surface-subtle/50'
                  }`}
                >
                  <span className="font-title text-body-sm font-bold">{tab.label}</span>
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      selected ? 'text-accent' : 'text-text-secondary'
                    }`}
                  >
                    {tab.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div
            id={`permit-category-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`permit-category-tab-${activeTab.id}`}
          >
            {hasSheets && activeSheet ? (
              /* Vertical Sheet Selector (Left) + Actual Permit Sheet & Description (Right) */
              <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
                {/* Left: Vertical Sheet Selector Buttons */}
                <div
                  role="tablist"
                  aria-label={`${activeTab.label} permit plan set drawing sheets`}
                  aria-orientation="vertical"
                  data-lenis-prevent
                  className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:sticky lg:top-24 lg:col-span-4 lg:flex lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:gap-1.5 lg:overflow-y-auto lg:pr-1 xl:col-span-3"
                >
                  {sheets.map((sheet) => {
                    const selected = sheet.id === activeSheet.id;
                    return (
                      <button
                        key={sheet.id}
                        id={`sheet-tab-${sheet.id}`}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        aria-controls={`sheet-panel-${sheet.id}`}
                        onClick={() => setActiveId(sheet.id)}
                        className={`group flex shrink-0 cursor-pointer items-center justify-between gap-2.5 whitespace-nowrap rounded-lg border px-3.5 py-2.5 text-left transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:whitespace-normal lg:w-full ${
                          selected
                            ? 'border-primary bg-primary text-on-primary shadow-sm'
                            : 'border-outline-light bg-surface-card text-on-surface hover:border-primary/60 hover:bg-surface-subtle/50'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className={`shrink-0 font-label text-label-sm tabular-nums ${
                              selected
                                ? 'text-accent'
                                : 'text-text-secondary group-hover:text-primary'
                            }`}
                          >
                            {sheet.code}
                          </span>
                          <span className="truncate font-title text-body-sm font-bold lg:whitespace-normal">
                            {sheet.title}
                          </span>
                        </span>
                        <ArrowRight
                          className={`hidden h-4 w-4 shrink-0 transition-transform duration-state-change lg:block ${
                            selected
                              ? 'translate-x-0 text-accent opacity-100'
                              : '-translate-x-1 text-text-secondary opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Right: PDF Sheet Preview + Description & Contents */}
                <div
                  id={`sheet-panel-${activeSheet.id}`}
                  role="tabpanel"
                  aria-labelledby={`sheet-tab-${activeSheet.id}`}
                  className="flex flex-col gap-gutter-lg lg:col-span-8 xl:col-span-9"
                >
                  {/* Actual Permit Plan Set Sheet Image */}
                  <div className="group relative overflow-hidden rounded-xl border border-outline-light bg-soft-white shadow-md">
                    <div className="relative aspect-[2210/1430] w-full bg-soft-white">
                      <img
                        src={activeSheet.image.src}
                        alt={activeSheet.image.alt}
                        onClick={() => setZoomOpen(true)}
                        className="h-full w-full cursor-zoom-in object-contain"
                      />

                      {/* Subtle Zoom Trigger */}
                      <button
                        type="button"
                        onClick={() => setZoomOpen(true)}
                        aria-label={`Expand ${activeSheet.title} drawing`}
                        className="absolute left-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-outline-light bg-soft-white/95 px-3 py-1.5 font-label text-label-sm text-primary shadow-sm backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">View Full Sheet</span>
                      </button>

                      {/* Official Epic Solar Era Logo fitted inside the box below Sheet Number */}
                      <div className="pointer-events-none absolute left-[92.25%] top-[92.65%] flex h-[3.8%] w-[6.1%] items-center justify-center">
                        <img
                          src={BRAND_LOGO_SRC}
                          alt="Epic Solar Era"
                          className="max-h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Description & Typical Sheet Contents */}
                  <div className="rounded-xl border border-outline-light bg-surface-card p-5 shadow-sm sm:p-6 lg:p-7">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-6">
                        <div className="mb-2 flex items-center gap-2 font-label text-label-sm text-text-secondary">
                          <span className="tabular-nums text-primary">{activeSheet.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeSheet.category}</span>
                        </div>
                        <h3 className="font-headline text-headline-md text-on-surface">
                          {activeSheet.title}
                        </h3>
                        <p className="mt-3 max-w-prose font-body text-body-md text-text-secondary">
                          {activeSheet.purpose}
                        </p>
                      </div>

                      <div className="border-t border-outline-light pt-5 md:col-span-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                        <p className="mb-3 font-label text-label-sm uppercase text-text-secondary">
                          Typical Sheet Contents
                        </p>
                        <ul className="space-y-2.5">
                          {activeSheet.includes.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 font-body text-body-sm text-on-surface"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-outline-light pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-body text-body-sm text-text-secondary">
                        Sample permit-set sheet for reference only. Not for construction or
                        permitting.
                      </p>
                      <a
                        href="#contact"
                        onClick={onRequestPermitSet}
                        className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto"
                      >
                        <span>Submit Project Details</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Honest Sample-On-Request Placeholder for Commercial & Industrial Tabs */
              <div className="rounded-xl border border-outline-light bg-surface-card p-6 shadow-sm sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-outline-light bg-surface text-primary">
                      {activeTab.id === 'industrial' ? (
                        <Factory className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <Building2 className="h-6 w-6" aria-hidden="true" />
                      )}
                    </div>
                    <span className="mb-2 block font-label text-label-sm uppercase text-primary">
                      {activeTab.label} · {activeTab.subtitle}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface sm:text-[1.75rem]">
                      {activeTab.placeholderHeadline}
                    </h3>
                    <p className="mt-3 max-w-prose font-body text-body-md text-text-secondary">
                      {activeTab.placeholderSummary}
                    </p>
                  </div>

                  <div className="border-t border-outline-light pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <p className="mb-3 font-label text-label-sm uppercase text-text-secondary">
                      Typical Package Scope
                    </p>
                    <ul className="space-y-3">
                      {activeTab.placeholderItems?.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-body text-body-sm text-on-surface"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-outline-light pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-body text-body-sm text-text-secondary">
                    Redacted sample drawing packages are shared directly upon project inquiry.
                  </p>
                  <a
                    href="#contact"
                    onClick={onRequestPermitSet}
                    className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto"
                  >
                    <span>{activeTab.placeholderCta ?? 'Request Sample Permit Set'}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full-Resolution Sheet Lightbox Modal */}
      {zoomOpen && activeSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSheet.code} ${activeSheet.title} full view`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-xl border border-outline-dark bg-soft-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-outline-light bg-surface px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="shrink-0 font-label text-label-sm tabular-nums text-primary">
                  {activeSheet.code}
                </span>
                <span className="truncate font-headline text-title-md text-on-surface">
                  {activeSheet.title}
                </span>
                <span className="hidden shrink-0 font-body text-body-sm tabular-nums text-text-secondary sm:inline">
                  ({activeIndex + 1} / {sheets.length})
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {!isFirst && (
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous sheet"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-light bg-surface-card text-on-surface transition-colors hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {!isLast && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next sheet"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-light bg-surface-card text-on-surface transition-colors hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Close full sheet view"
                  className="ml-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-light bg-surface-card text-on-surface transition-colors hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="relative overflow-auto bg-soft-white p-2 sm:p-4"
            >
              <div className="relative mx-auto aspect-[2210/1430] w-full max-w-[2210px]">
                <img
                  src={activeSheet.image.src}
                  alt={activeSheet.image.alt}
                  className="h-full w-full object-contain"
                />
                <div className="pointer-events-none absolute left-[92.25%] top-[92.65%] flex h-[3.8%] w-[6.1%] items-center justify-center">
                  <img
                    src={BRAND_LOGO_SRC}
                    alt="Epic Solar Era"
                    className="max-h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
