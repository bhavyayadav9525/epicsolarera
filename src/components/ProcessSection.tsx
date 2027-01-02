import { useState, type MouseEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Inbox,
  PenTool,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/siteData';
import { SmartImage } from './SmartImage';

function StepIcon({ icon, active }: { icon: ProcessStep['icon']; active: boolean }) {
  const cls = `h-5 w-5 transition-colors duration-state-change ${
    active ? 'text-primary' : 'text-text-secondary'
  }`;
  switch (icon) {
    case 'inbox':
      return <Inbox className={cls} aria-hidden="true" />;
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'stamp':
      return <Award className={cls} aria-hidden="true" />;
    case 'check-circle':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
}

function ownerDotClass(owner: ProcessStep['owner']) {
  if (owner === 'Customer') return 'bg-amber-400';
  if (owner === 'Epic Solar Era') return 'bg-accent';
  return 'bg-primary';
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(1);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const updateCursorPosition = (e: MouseEvent<HTMLButtonElement>) => {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const x = Math.max(12, Math.min(vw - 240, e.clientX + 20));
    const y = Math.max(12, Math.min(vh - 160, e.clientY - 72));
    setCursorPos({ x, y });
  };

  const rowOne = PROCESS_STEPS.slice(0, 4);
  const rowTwo = PROCESS_STEPS.slice(4, 8);

  const renderCard = (item: ProcessStep, showRightArrow: boolean) => {
    const isActive = item.step === activeStep;
    return (
      <div key={item.step} className="relative flex">
        <button
          type="button"
          aria-pressed={isActive}
          onMouseEnter={(e) => {
            setActiveStep(item.step);
            updateCursorPosition(e);
            setCursorVisible(true);
          }}
          onMouseMove={updateCursorPosition}
          onMouseLeave={() => setCursorVisible(false)}
          onFocus={() => setActiveStep(item.step)}
          onClick={() => setActiveStep(item.step)}
          className={`relative z-10 flex h-full w-full cursor-pointer flex-col gap-3.5 rounded-xl bg-surface-card p-5 text-left shadow-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-6 ${
            isActive
              ? 'border-2 border-primary'
              : 'border border-outline-light hover:border-primary'
          }`}
        >
          <div className="flex w-full items-center justify-between gap-2">
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-title-md tabular-nums transition-colors duration-state-change ${
                isActive
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-subtle text-on-surface-subtle'
              }`}
            >
              {item.num}
            </span>
            <StepIcon icon={item.icon} active={isActive} />
          </div>

          <div className="flex items-center gap-2 font-label text-label-sm uppercase text-text-secondary">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${ownerDotClass(item.owner)}`}
              aria-hidden="true"
            />
            <span>{item.owner}</span>
          </div>

          <h3 className="font-title text-title-md xl:text-title-lg text-on-surface">
            {item.title}
          </h3>

          <p className="flex-1 font-body text-body-sm text-text-secondary">
            {item.description}
          </p>

          {item.branchNote && (
            <p className="mt-auto border-t border-outline-light/80 pt-3 font-label text-label-sm text-primary">
              {item.branchNote}
            </p>
          )}
        </button>

        {showRightArrow && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -right-6 top-1/2 z-20 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-outline-light bg-surface shadow-sm transition-colors duration-state-change lg:flex ${
              activeStep > item.step ? 'border-primary text-primary' : 'text-text-secondary'
            }`}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    );
  };

  return (
    <section
      id="process"
      className="border-b border-outline-light bg-surface py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
        <div className="mb-gutter-lg grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm lg:col-span-7">
            <span className="font-label text-label-sm uppercase text-text-secondary">
              Permit Plan Set Workflow
            </span>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface">
              A clear path from job intake to AHJ approval.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-prose font-body text-body-md text-text-secondary">
              Eight clear steps distilled from our end-to-end rooftop permit process—keeping every
              handoff, review, and optional stamp simple to follow.
            </p>
          </div>
        </div>

        {/* Clean Owner Legend + Progress Summary */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-outline-light pb-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-label-sm uppercase text-text-secondary">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
              Customer
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
              Epic Solar Era
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
              Customer + Epic Solar Era
            </span>
          </div>

          <span className="font-label text-label-sm tabular-nums text-primary">
            Step {String(activeStep).padStart(2, '0')} / {String(PROCESS_STEPS.length).padStart(2, '0')}
          </span>
        </div>

        {/* 2 Balanced Rows of 4 Cards (exact same card settings + progress bar) */}
        <div className="flex flex-col gap-5">
          {/* Row 1: Steps 01 → 04 */}
          <div className="relative">
            <div
              className="absolute left-0 right-0 top-[44px] hidden h-px bg-outline-light lg:block"
              aria-hidden="true"
            >
              <div
                className="h-0.5 w-1/4 origin-left bg-primary transition-transform duration-surface-enter ease-surface-enter"
                style={{ transform: `scaleX(${Math.min(4, activeStep)})` }}
              />
            </div>
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {rowOne.map((item, idx) => renderCard(item, idx < rowOne.length - 1))}
            </div>
          </div>

          {/* Subtle Transition Arrow from Row 1 → Row 2 */}
          <div className="hidden items-center justify-center gap-3 py-0.5 lg:flex" aria-hidden="true">
            <span className="h-px flex-1 bg-outline-light" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-label text-label-sm transition-colors duration-state-change ${
                activeStep >= 5
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-outline-light bg-surface-card text-text-secondary'
              }`}
            >
              <ArrowDown className="h-3.5 w-3.5" />
              <span>Continues to Delivery &amp; Approval</span>
            </span>
            <span className="h-px flex-1 bg-outline-light" />
          </div>

          {/* Row 2: Steps 05 → 08 */}
          <div className="relative">
            <div
              className="absolute left-0 right-0 top-[44px] hidden h-px bg-outline-light lg:block"
              aria-hidden="true"
            >
              <div
                className="h-0.5 w-1/4 origin-left bg-primary transition-transform duration-surface-enter ease-surface-enter"
                style={{ transform: `scaleX(${Math.max(0, activeStep - 4)})` }}
              />
            </div>
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {rowTwo.map((item, idx) => renderCard(item, idx < rowTwo.length - 1))}
            </div>
          </div>
        </div>

        {/* Simple 1-line Closeout Note */}
        <p className="mt-6 text-center font-body text-body-sm text-text-secondary">
          Once approved by the AHJ and utility, the completed project returns to your CRM for closeout.
        </p>
      </div>

      {/* Floating Cursor Image Preview (desktop pointer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:block"
        style={{
          transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
        }}
      >
        <div
          className={`relative h-36 w-56 overflow-hidden rounded-xl border-2 border-primary bg-surface-card shadow-lg transition-[opacity,transform] duration-state-change ease-state-change ${
            cursorVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className={`absolute inset-0 h-full w-full transition-opacity duration-state-change ${
                item.step === activeStep ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <SmartImage
                src={item.image.src}
                alt={item.image.alt}
                ariaHidden
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
