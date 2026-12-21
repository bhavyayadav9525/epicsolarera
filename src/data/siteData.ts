export interface MediaAsset {
  src: string;
  alt: string;
}

export const IMAGES: Record<string, MediaAsset> = {
  residentialRooftop: {
    src: '/src/assets/images/solar_residential_rooftop_1797858189660.jpg',
    alt: 'Residential rooftop solar array on standing-seam metal roof',
  },
  cadBlueprint: {
    src: '/src/assets/images/solar_cad_workstation_1797858190234.jpg',
    alt: 'Photovoltaic CAD single-line diagram and engineering workstation',
  },
  architecturalPv: {
    src: '/src/assets/images/solar_architectural_canopy_1797858190481.jpg',
    alt: 'Architectural commercial solar louver canopy',
  },
  commercialArray: {
    src: '/src/assets/images/solar_commercial_rooftop_1797858191826.jpg',
    alt: 'Commercial flat-roof photovoltaic solar array',
  },
  industrialFarm: {
    src: '/src/assets/images/solar_utility_farm_1797858190424.jpg',
    alt: 'Utility-scale industrial solar farm with bifacial single-axis trackers',
  },
  inverterDetail: {
    src: '/src/assets/images/solar_pe_inspection_1797858192228.jpg',
    alt: 'Commercial photovoltaic combiner box, racking, and conduit inspection',
  },
  introInfrastructure: {
    src: '/src/assets/images/solar_commercial_rooftop_1797858191826.jpg',
    alt: 'Large-scale commercial solar power installation in morning light',
  },
  servicePermitSets: {
    src: '/src/assets/images/solar_residential_rooftop_1797858189660.jpg',
    alt: 'Modern residential rooftop solar layout on standing-seam metal roof',
  },
  serviceCadDrafting: {
    src: '/src/assets/images/solar_cad_workstation_1797858190234.jpg',
    alt: 'Engineering workstation displaying 3D AutoCAD photovoltaic array modeling',
  },
  servicePeStamping: {
    src: '/src/assets/images/solar_pe_inspection_1797858192228.jpg',
    alt: 'Structural solar engineer inspecting commercial roof framing and mounting hardware',
  },
  servicePvsystModeling: {
    src: '/src/assets/images/solar_utility_farm_1797858190424.jpg',
    alt: 'Panoramic view of a utility-scale single-axis solar tracker field in morning sunlight',
  },
};

export interface HeroTrackItem {
  asset: MediaAsset;
  aspectClass: string;
}

export const HERO_TRACKS: {
  id: string;
  animationClass: string;
  visibilityClass?: string;
  offsetClass?: string;
  items: HeroTrackItem[];
}[] = [
  {
    id: 'track-1',
    animationClass: 'track-roll-up-slow',
    items: [
      { asset: IMAGES.residentialRooftop, aspectClass: 'aspect-[3/4]' },
      { asset: IMAGES.cadBlueprint, aspectClass: 'aspect-[4/3]' },
      { asset: IMAGES.architecturalPv, aspectClass: 'aspect-[3/4]' },
    ],
  },
  {
    id: 'track-2',
    animationClass: 'track-roll-down-med',
    offsetClass: 'pt-6',
    items: [
      { asset: IMAGES.commercialArray, aspectClass: 'aspect-[4/3]' },
      { asset: IMAGES.industrialFarm, aspectClass: 'aspect-[3/4]' },
      { asset: IMAGES.inverterDetail, aspectClass: 'aspect-[4/3]' },
    ],
  },
  {
    id: 'track-3',
    animationClass: 'track-roll-up-fast',
    visibilityClass: 'hidden md:flex',
    items: [
      { asset: IMAGES.industrialFarm, aspectClass: 'aspect-[3/4]' },
      { asset: IMAGES.inverterDetail, aspectClass: 'aspect-[4/3]' },
      { asset: IMAGES.residentialRooftop, aspectClass: 'aspect-[3/4]' },
    ],
  },
  {
    id: 'track-4',
    animationClass: 'track-roll-down-slow',
    visibilityClass: 'hidden md:flex',
    offsetClass: 'pt-10',
    items: [
      { asset: IMAGES.architecturalPv, aspectClass: 'aspect-[3/4]' },
      { asset: IMAGES.cadBlueprint, aspectClass: 'aspect-[4/3]' },
      { asset: IMAGES.commercialArray, aspectClass: 'aspect-[4/3]' },
    ],
  },
];

export const ABOUT_SCROLL_ITEMS: { asset: MediaAsset; widthClass: string }[] = [
  { asset: IMAGES.introInfrastructure, widthClass: 'w-64 md:w-80 lg:w-96' },
  { asset: IMAGES.residentialRooftop, widthClass: 'w-56 md:w-72 lg:w-80' },
  { asset: IMAGES.servicePvsystModeling, widthClass: 'w-64 md:w-80 lg:w-96' },
  { asset: IMAGES.commercialArray, widthClass: 'w-56 md:w-72 lg:w-80' },
  { asset: IMAGES.industrialFarm, widthClass: 'w-64 md:w-80 lg:w-96' },
  { asset: IMAGES.architecturalPv, widthClass: 'w-56 md:w-72 lg:w-80' },
];

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  tag: string;
  description: string;
  ctaLabel: string;
  image: MediaAsset;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'permit-sets',
    num: '01',
    title: 'PV Permit Sets',
    tag: 'AHJ Ready',
    description:
      'High-quality residential and commercial permit sets tailored to local AHJ requirements.',
    ctaLabel: 'Request Permit Engineering',
    image: IMAGES.servicePermitSets,
    deliverables: [
      'Site Layout and Elevations',
      'Single Line Diagrams (SLD)',
      'Placards and Labels',
      'Structural Analysis',
    ],
  },
  {
    id: 'cad-drafting',
    num: '02',
    title: 'CAD Design & Drafting',
    tag: 'AutoCAD Precision',
    description: 'Precise AutoCAD drafting for all types of solar photovoltaic systems.',
    ctaLabel: 'Discuss CAD Scope',
    image: IMAGES.serviceCadDrafting,
    deliverables: [
      '2D and 3D Modeling',
      'System Layout Optimization',
      'Electrical Design',
      'As-Built Drawings',
    ],
  },
  {
    id: 'pe-stamping',
    num: '03',
    title: 'PE Structural & Electrical Stamping',
    tag: 'PE Certification',
    description: 'Professional engineering certification across most US states.',
    ctaLabel: 'Verify State Coverage',
    image: IMAGES.servicePeStamping,
    deliverables: [
      'Structural P.E. Stamping',
      'Electrical P.E. Stamping',
      'Roof Integrity Reports',
      'Wet Stamping Available',
    ],
  },
  {
    id: 'pvsyst-modeling',
    num: '04',
    title: 'PVSyst & Energy Modeling',
    tag: 'Bankable Yield',
    description: 'Advanced energy production modeling for bankable projects.',
    ctaLabel: 'Request Energy Modeling',
    image: IMAGES.servicePvsystModeling,
    deliverables: [
      'Shading Analysis',
      'Production Reports',
      'Performance Ratios',
      'Financial ROI Modeling',
    ],
  },
];

export interface PillarItem {
  num: string;
  title: string;
  description: string;
  icon: 'ruler' | 'layers' | 'sun' | 'badge-check';
  image: MediaAsset;
}

export const WHY_PILLARS: PillarItem[] = [
  {
    num: '01',
    title: 'Engineering Precision',
    description:
      'Detailed technical documentation and carefully developed engineering deliverables.',
    icon: 'ruler',
    image: IMAGES.cadBlueprint,
  },
  {
    num: '02',
    title: 'Comprehensive Expertise',
    description: 'Multiple solar engineering disciplines under one service offering.',
    icon: 'layers',
    image: IMAGES.serviceCadDrafting,
  },
  {
    num: '03',
    title: 'Project-Focused Solutions',
    description:
      'Engineering support for residential, commercial, and industrial photovoltaic projects.',
    icon: 'sun',
    image: IMAGES.commercialArray,
  },
  {
    num: '04',
    title: 'Professional Standards',
    description:
      'A commitment to technical quality and applicable professional engineering requirements.',
    icon: 'badge-check',
    image: IMAGES.servicePeStamping,
  },
];

export interface ProcessStep {
  step: number;
  num: string;
  title: string;
  description: string;
  icon: 'clipboard' | 'pen' | 'file-check' | 'check-circle';
  image: MediaAsset;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    num: '01',
    title: 'Project Requirements',
    description: 'Understand project specifications, scope, drawings, and technical requirements.',
    icon: 'clipboard',
    image: IMAGES.introInfrastructure,
  },
  {
    step: 2,
    num: '02',
    title: 'Engineering & Design',
    description: 'Develop the required layouts, drawings, and engineering documentation.',
    icon: 'pen',
    image: IMAGES.serviceCadDrafting,
  },
  {
    step: 3,
    num: '03',
    title: 'Technical Review',
    description: 'Review deliverables for accuracy and applicable project requirements.',
    icon: 'file-check',
    image: IMAGES.servicePeStamping,
  },
  {
    step: 4,
    num: '04',
    title: 'Project Delivery',
    description: 'Deliver the finalized engineering documents and reports.',
    icon: 'check-circle',
    image: IMAGES.servicePermitSets,
  },
];

export const PROJECT_TYPES = ['Residential', 'Commercial', 'Industrial', 'Other'] as const;

export const SERVICE_OPTIONS = [
  'PV Permit Sets',
  'CAD Design & Drafting',
  'PE Structural & Electrical Stamping',
  'PVSyst & Energy Modeling',
  'Multiple Services',
] as const;

export const CONTACT_INFO = {
  email: 'engineering@epicsolarera.com',
  hours: 'Mon – Fri, 8:00 AM – 6:00 PM EST',
  coverage: 'United States · Nationwide PE Support',
};
