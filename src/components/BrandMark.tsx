export const BRAND_LOGO_SRC = '/assets/aistudio/epic-solar-era.jfif_66dcbf6e.png';

interface BrandMarkProps {
  className?: string;
  surface?: 'light' | 'dark';
}

export function BrandMark({ className = 'h-8 w-auto', surface = 'light' }: BrandMarkProps) {
  if (surface === 'dark') {
    return (
      <span className="inline-flex shrink-0 items-center rounded-xl bg-soft-white px-3.5 py-2 shadow-sm">
        <img
          src={BRAND_LOGO_SRC}
          alt="Epic Solar Era"
          className={`block object-contain ${className}`}
        />
      </span>
    );
  }

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt="Epic Solar Era"
      className={`block shrink-0 object-contain ${className}`}
    />
  );
}
