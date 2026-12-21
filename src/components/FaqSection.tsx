import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-outline-light bg-surface py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
        <div className="grid grid-cols-1 items-start gap-gutter-xl sm:gap-gutter-2xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:sticky lg:top-28 lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-text-secondary">
              Frequently Asked Questions
            </span>
            <h2 className="font-display text-[clamp(1.65rem,4vw,2.25rem)] font-bold leading-[1.14] tracking-tight text-balance text-on-surface">
              Answers before you submit a project.
            </h2>
            <p className="max-w-prose font-body text-body-md text-text-secondary">
              Practical details on intake inputs, CAD templates, PE coordination, revisions, and
              deliverable formats.
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 font-label text-label-lg text-primary underline decoration-outline-light underline-offset-4 transition-colors duration-state-change hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Discuss a Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              const numLabel = idx + 1 < 10 ? `0${idx + 1}` : String(idx + 1);

              return (
                <div
                  key={item.question}
                  className={`group overflow-hidden rounded-xl border transition-[background-color,border-color,box-shadow,transform] duration-300 ease-surface-enter motion-reduce:transition-none ${
                    isOpen
                      ? 'border-primary/40 bg-surface-card shadow-md'
                      : 'border-outline-light bg-surface-card/75 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface-card hover:shadow-md'
                  }`}
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:gap-4 sm:px-5 sm:py-5 md:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <span
                        className={`shrink-0 font-display text-label-lg tabular-nums transition-colors duration-200 ${
                          isOpen
                            ? 'text-primary'
                            : 'text-text-secondary group-hover:text-primary'
                        }`}
                      >
                        {numLabel}
                      </span>
                      <span
                        className={`font-title text-body-md font-semibold transition-[color,transform] duration-200 ease-surface-enter motion-reduce:transition-none sm:text-title-md ${
                          isOpen
                            ? 'text-primary'
                            : 'text-on-surface group-hover:translate-x-0.5 group-hover:text-primary'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 ease-surface-enter motion-reduce:transition-none ${
                        isOpen
                          ? 'rotate-45 border-primary bg-primary text-accent'
                          : 'border-outline-light bg-surface text-text-secondary group-hover:border-primary group-hover:bg-accent group-hover:text-on-accent'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Smooth CSS grid-row accordion expansion */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-surface-enter motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`border-t border-outline-light/70 px-4 pb-4 pt-3.5 transition-transform duration-350 ease-surface-enter motion-reduce:transition-none sm:px-5 sm:pb-5 sm:pt-4 md:px-6 md:pl-[3.75rem] ${
                          isOpen ? 'translate-y-0' : '-translate-y-1.5'
                        }`}
                      >
                        <p className="max-w-prose font-body text-body-md text-text-secondary">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
