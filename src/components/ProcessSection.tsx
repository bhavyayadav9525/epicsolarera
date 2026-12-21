import { useState, type MouseEvent } from 'react';
import { CheckCircle2, Compass, PenTool, Search, ShieldCheck } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/siteData';
import { SmartImage } from './SmartImage';

function StepIcon({ icon, active }: { icon: ProcessStep['icon']; active: boolean }) {
  const cls = `h-5 w-5 transition-colors duration-state-change ${
    active ? 'text-primary' : 'text-text-secondary'
  }`;
  switch (icon) {
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'check-circle':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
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

  return (
    <section
      id="process"
      className="border-b border-outline-light bg-surface py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
        <div className="mb-gutter-xl grid grid-cols-1 items-end gap-gutter-lg sm:mb-gutter-2xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm lg:col-span-7">
            <span className="font-label text-label-sm uppercase text-text-secondary">
              Five-Stage Workflow
            </span>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface">
              A defined process from discovery to delivery.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-prose font-body text-body-md text-text-secondary">
              Structured discovery, planning, CAD execution, QA review, and organized final
              delivery—built to fit smoothly alongside your team.
            </p>
          </div>
        </div>

        {/* Interactive Progressing Timeline (Horizontal on desktop, vertical on mobile) */}
        <div className="relative">
          <div
            className="absolute left-0 right-0 top-[44px] hidden h-px bg-outline-light lg:block"
            aria-hidden="true"
          >
            <div
              className="h-0.5 w-1/5 origin-left bg-primary transition-transform duration-surface-enter ease-surface-enter"
              style={{ transform: `scaleX(${activeStep})` }}
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item) => {
              const isActive = item.step === activeStep;
              return (
                <button
                  key={item.step}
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
                  className={`relative z-10 flex h-full cursor-pointer flex-col gap-4 rounded-xl bg-surface-card p-5 text-left shadow-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-6 ${
                    item.step === 5 ? 'sm:col-span-2 lg:col-span-1' : ''
                  } ${
                    isActive
                      ? 'border-2 border-primary'
                      : 'border border-outline-light hover:border-primary'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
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
                  <h3 className="font-title text-title-md xl:text-title-lg text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-text-secondary">{item.description}</p>
                </button>
              );
            })}
          </div>
        </div>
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
