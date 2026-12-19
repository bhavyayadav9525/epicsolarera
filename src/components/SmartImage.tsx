import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
  loading?: 'lazy' | 'eager';
}

export function SmartImage({
  src,
  alt,
  className = '',
  ariaHidden = false,
  loading = 'eager',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role={ariaHidden ? undefined : 'img'}
        aria-label={ariaHidden ? undefined : alt}
        aria-hidden={ariaHidden || undefined}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-deep-green via-forest-green to-outline-dark p-6 text-center text-on-surface-dark ${className}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-outline-dark bg-surface-dark/60 text-accent">
          <Sun className="h-5 w-5" aria-hidden="true" />
        </div>
        {!ariaHidden && (
          <p className="max-w-[22ch] font-body text-body-sm text-text-secondary-dark">{alt}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={ariaHidden ? '' : alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
