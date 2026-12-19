interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 28, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="2" width="24" height="24" rx="6" stroke="currentColor" strokeWidth="2" />
      <path d="M8 19L14 9L20 19H8Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="2" fill="#C5F36A" />
    </svg>
  );
}
