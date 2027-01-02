import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface CustomSelectProps {
  id: string;
  label: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function CustomSelect({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (opt: string) => {
    onChange(opt);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-2">
      <span id={labelId} className="font-label text-label-lg text-on-surface-dark">
        {label}
      </span>
      <div className="relative">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          aria-labelledby={labelId}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          onClick={() => setOpen((prev) => !prev)}
          className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md leading-6 transition-[border-color,background-color,color] duration-state-change hover:border-accent hover:bg-surface-dark-elevated/80 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
            error ? 'border-error-dark' : 'border-outline-dark'
          } ${value ? 'text-on-surface-dark' : 'text-text-secondary-dark'}`}
        >
          <span className="truncate">{value || placeholder}</span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-text-secondary-dark transition-transform duration-state-change group-hover:text-accent ${
              open ? 'rotate-180 text-accent' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {open && (
          <ul
            role="listbox"
            aria-labelledby={labelId}
            data-lenis-prevent
            className="absolute left-0 right-0 z-40 mt-2 flex max-h-72 flex-col gap-1 overflow-y-auto rounded-xl border border-outline-dark bg-surface-dark-elevated/95 p-1.5 shadow-lg backdrop-blur-md"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li
                  key={opt}
                  role="option"
                  aria-selected={selected}
                  tabIndex={0}
                  onClick={() => handleSelect(opt)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(opt);
                    }
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 font-body text-body-md transition-colors duration-state-change hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent focus-visible:outline-none ${
                    selected
                      ? 'bg-surface-dark/60 text-accent'
                      : 'text-on-surface-dark-elevated'
                  }`}
                >
                  <span>{opt}</span>
                  <Check
                    className={`h-4 w-4 shrink-0 ${selected ? 'opacity-100' : 'opacity-0'}`}
                    aria-hidden="true"
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && (
        <span id={errorId} role="alert" className="font-body text-body-sm text-error-dark">
          {error}
        </span>
      )}
    </div>
  );
}
