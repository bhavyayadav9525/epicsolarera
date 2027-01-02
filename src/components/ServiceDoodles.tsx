import React from 'react';

/**
 * Subtle decorative solar & engineering line-art doodles layered softly behind
 * the Service Catalogue section so the copy and cards stay crisp and scannable.
 */
export function ServiceCatalogueBackdropDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden text-primary"
    >
      {/* Top-right tilted solar panel array + sun rays doodle */}
      <svg
        viewBox="0 0 220 150"
        fill="none"
        className="absolute -right-6 top-6 hidden w-56 opacity-[0.11] md:block lg:right-6 lg:top-8 lg:w-64"
      >
        <circle cx="170" cy="36" r="16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <path
          d="M170 8v8M170 56v8M142 36h8M190 36h8M150 16l6 6M184 50l6 6M190 16l-6 6M156 50l-6 6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M28 118 58 64h108l-30 54H28Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M64 64 34 118M100 64 70 118M136 64 106 118M44 90h108M36 104h108"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path d="M84 118v18M68 136h32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Top-left blueprint crosshair & drafting arc doodle */}
      <svg
        viewBox="0 0 180 140"
        fill="none"
        className="absolute -left-6 top-20 hidden w-44 opacity-[0.10] lg:block"
      >
        <path d="M20 70h140M90 12v116" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="90" cy="70" r="42" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="90" cy="70" r="6" stroke="currentColor" strokeWidth="1.4" />
        <path d="M56 36l68 68" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="130" y="20" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      {/* Bottom-left house roof + PV array doodle */}
      <svg
        viewBox="0 0 210 130"
        fill="none"
        className="absolute -left-4 bottom-8 hidden w-52 opacity-[0.11] md:block"
      >
        <path
          d="M18 68 104 18l88 50"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 58v54h136V58"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="m64 46 38-22 36 21-38 22-36-21Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="m82 35 36 21M81 56l38-22" stroke="currentColor" strokeWidth="1.1" />
        <rect x="92" y="80" width="24" height="32" rx="2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M128 84h24v16h-24z" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      {/* Bottom-right battery + sine wave electrical doodle */}
      <svg
        viewBox="0 0 220 120"
        fill="none"
        className="absolute -right-4 bottom-6 hidden w-56 opacity-[0.11] md:block lg:right-8"
      >
        <rect x="24" y="28" width="46" height="68" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M38 22h18v6H38z" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="m51 46-11 16h9l-4 18 12-18h-9l3-16Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M70 62h22c8-18 18-18 26 0s18 18 26 0 18-18 26 0h26"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="198" cy="62" r="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M90 96h104" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
    </div>
  );
}

interface ServiceCardDoodleProps {
  srNo: number;
  className?: string;
}

/**
 * Clean line-art engineering & solar mini-illustration tailored to each of the 22 services.
 */
export function ServiceCardDoodle({ srNo, className = 'h-12 w-12' }: ServiceCardDoodleProps) {
  const common = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (srNo) {
    case 1: // Proposal
      return (
        <svg {...common}>
          <rect x="10" y="10" width="36" height="44" rx="4" />
          <path d="M18 22h20M18 30h12" />
          <circle cx="44" cy="40" r="10" className="fill-surface-card" />
          <path d="M40 44V39M44 44v-7M48 44v-4" />
          <path d="M18 42h10M18 47h14" />
        </svg>
      );
    case 2: // Planset Design
      return (
        <svg {...common}>
          <path d="M10 18h36a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V18Z" />
          <path d="M16 18v-4a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v28h-4" />
          <path d="m19 42 7-14h18l-7 14H19Z" />
          <path d="M28 28l-7 14M37 28l-7 14M22 35h18" strokeWidth="1.4" />
        </svg>
      );
    case 3: // As Builts
      return (
        <svg {...common}>
          <rect x="10" y="12" width="38" height="40" rx="4" />
          <path d="M18 24h22M18 32h16M18 40h10" />
          <circle cx="45" cy="45" r="11" className="fill-surface-card" />
          <path d="m40 45 3.5 3.5L51 41" />
        </svg>
      );
    case 4: // Permit Designs
      return (
        <svg {...common}>
          <rect x="12" y="10" width="34" height="44" rx="4" />
          <path d="M22 10v-2a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2" />
          <path d="M20 24h18M20 32h18M20 40h11" />
          <path d="m40 41 4 4 9-10" />
        </svg>
      );
    case 5: // Ballast & Ground Mount Designs
      return (
        <svg {...common}>
          <path d="m10 38 12-18h30l-12 18H10Z" />
          <path d="M20 38 32 20M30 38 42 20M16 29h30" strokeWidth="1.4" />
          <path d="M18 38v10M40 38v10" />
          <rect x="12" y="48" width="12" height="5" rx="1" />
          <rect x="34" y="48" width="12" height="5" rx="1" />
          <path d="M6 53h52" />
        </svg>
      );
    case 6: // Engineering Stamps
      return (
        <svg {...common}>
          <circle cx="32" cy="24" r="14" />
          <circle cx="32" cy="24" r="9" strokeDasharray="3 2.5" strokeWidth="1.4" />
          <path d="m28 24 3 3 6-6" />
          <path d="m24 36-4 18 12-6 12 6-4-18" />
        </svg>
      );
    case 7: // Load Calc
      return (
        <svg {...common}>
          <rect x="12" y="10" width="40" height="44" rx="5" />
          <rect x="20" y="18" width="24" height="10" rx="2" />
          <path d="m34 34-6 9h7l-3 7 8-10h-7l1-6Z" />
          <path d="M20 36h3M20 44h3M42 36h2" />
        </svg>
      );
    case 8: // SolarAPP+ Submissions
      return (
        <svg {...common}>
          <rect x="8" y="14" width="48" height="36" rx="4" />
          <path d="M8 24h48" />
          <circle cx="15" cy="19" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="21" cy="19" r="1.5" fill="currentColor" stroke="none" />
          <path d="M32 32v12M27 37l5-5 5 5" />
          <path d="M44 35h6M47 32v6" />
        </svg>
      );
    case 9: // NEM Applications
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="20" />
          <path d="M20 27h22l-4-4M44 37H22l4 4" />
          <circle cx="32" cy="19" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 10: // Interconnection Applications
      return (
        <svg {...common}>
          <path d="M32 52V14M20 22h24M24 32h16M18 52h28" />
          <path d="m22 14-8 16M42 14l8 16M14 30l18-16 18 16" strokeWidth="1.4" />
          <path d="M8 42h12M44 42h12" strokeDasharray="3 3" />
        </svg>
      );
    case 11: // Commercial Solar Permit Designs
      return (
        <svg {...common}>
          <rect x="8" y="28" width="48" height="26" rx="2" />
          <path d="m14 28 6-12h24l6 12" />
          <path d="M20 22h24M26 16v12M38 16v12" strokeWidth="1.4" />
          <path d="M18 38h6v6h-6zM29 38h6v6h-6zM40 38h6v6h-6z" />
        </svg>
      );
    case 12: // Permit Revisions & AHJ Corrections
      return (
        <svg {...common}>
          <path d="M18 42h24a10 10 0 0 0 2-19.8A13 13 0 0 0 19 20a9 9 0 0 0-1 22Z" />
          <path d="m25 48 16-16 5 5-16 16-6 1 1-6Z" className="fill-surface-card" />
        </svg>
      );
    case 13: // Site Survey
      return (
        <svg {...common}>
          <path d="M32 54s16-14.5 16-28a16 16 0 1 0-32 0c0 13.5 16 28 16 28Z" />
          <path d="m23 28 9-7 9 7v9H23v-9Z" />
          <path d="M29 37v-5h6v5" strokeWidth="1.4" />
        </svg>
      );
    case 14: // Commercial Solar Microgrid
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="8" />
          <circle cx="14" cy="14" r="5" />
          <circle cx="50" cy="14" r="5" />
          <circle cx="14" cy="50" r="5" />
          <circle cx="50" cy="50" r="5" />
          <path d="m18 18 8 8M46 18l-8 8M18 46l8-8M46 46l-8-8" />
          <path d="m32 28-3 4h4l-2 4" strokeWidth="1.5" />
        </svg>
      );
    case 15: // Battery Energy Storage System (BESS)
      return (
        <svg {...common}>
          <rect x="18" y="14" width="28" height="40" rx="4" />
          <path d="M26 14v-4h12v4" />
          <path d="m34 24-7 11h6l-3 11 8-12h-6l2-10Z" />
          <path d="M24 50h16" strokeWidth="1.4" />
        </svg>
      );
    case 16: // SGIP
      return (
        <svg {...common}>
          <path d="M32 8 14 16v14c0 12 7.5 21 18 26 10.5-5 18-14 18-26V16L32 8Z" />
          <path d="m32 21-6 10h6l-2 10 8-12h-6l2-8Z" />
        </svg>
      );
    case 17: // C&I Solar
      return (
        <svg {...common}>
          <path d="M10 52V28l14 8V28l14 8V16h16v36H10Z" />
          <path d="M44 26h4v4h-4zM44 36h4v4h-4zM18 44h6v8h-6z" />
          <path d="m14 22 6-8 6 8" strokeWidth="1.4" />
        </svg>
      );
    case 18: // Utility-scale Solar
      return (
        <svg {...common}>
          <circle cx="48" cy="14" r="6" />
          <path d="m8 34 10-12h14l-10 12H8ZM28 34 38 22h14l-10 12H28Z" />
          <path d="m12 48 10-12h14l-10 12H12ZM32 48 42 36h14l-10 12H32Z" />
          <path d="M6 54h52" />
        </svg>
      );
    case 19: // Fire & Code Compliance
      return (
        <svg {...common}>
          <path d="M32 10c4 7 14 12 14 24a14 14 0 1 1-28 0c0-5 2.5-9.5 6-13 0 4 2 6 4 7 0-6 1.5-12 4-18Z" />
          <path d="M27 40a5 5 0 0 0 10 0c0-4-3-6-5-9-2 3-5 5-5 9Z" strokeWidth="1.4" />
          <path d="M12 52h40" strokeDasharray="3 3" />
        </svg>
      );
    case 20: // O&M & Utility Drafting
      return (
        <svg {...common}>
          <path d="M38 14a11 11 0 0 0-12 15L12 43a5 5 0 0 0 7 7l14-14a11 11 0 0 0 15-12l-6 6-6-2-2-6 6-6Z" />
          <path d="M40 42h14M40 48h10" />
        </svg>
      );
    case 21: // MPU Designs
      return (
        <svg {...common}>
          <rect x="14" y="10" width="36" height="44" rx="4" />
          <rect x="20" y="16" width="24" height="10" rx="1.5" />
          <path d="M22 33h8v4h-8zM34 33h8v4h-8zM22 41h8v4h-8zM34 41h8v4h-8z" />
          <path d="m33 18-3 4h4l-2 3" strokeWidth="1.4" />
        </svg>
      );
    case 22: // SKUs
    default:
      return (
        <svg {...common}>
          <path d="M10 34V14a4 4 0 0 1 4-4h20l20 20-20 20L14 38a4 4 0 0 1-4-4Z" />
          <circle cx="22" cy="22" r="3" />
          <path d="m30 34 8-8M34 38l8-8" strokeWidth="1.5" />
        </svg>
      );
  }
}
