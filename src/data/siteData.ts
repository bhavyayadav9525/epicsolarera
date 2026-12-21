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
  serviceRoofReports: {
    src: '/src/assets/images/solar_utility_farm_1797858190424.jpg',
    alt: 'Commercial and utility-scale solar structural layout in morning sunlight',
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
  { asset: IMAGES.serviceRoofReports, widthClass: 'w-64 md:w-80 lg:w-96' },
  { asset: IMAGES.commercialArray, widthClass: 'w-56 md:w-72 lg:w-80' },
  { asset: IMAGES.industrialFarm, widthClass: 'w-64 md:w-80 lg:w-96' },
  { asset: IMAGES.architecturalPv, widthClass: 'w-56 md:w-72 lg:w-80' },
];

export const SERVICE_STRIP_ITEMS = [
  'PV Permit Sets',
  'CAD Design',
  'PE Engineering Coordination',
  'Roof Reports',
] as const;

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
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
    title: 'Solar PV Permit Plan Sets',
    shortTitle: 'PV Permit Sets',
    tag: 'Permit Packages',
    description:
      'Complete, coordinated solar plan documentation built around project-specific jurisdictional and utility requirements.',
    ctaLabel: 'Discuss Permit Scope',
    image: IMAGES.servicePermitSets,
    deliverables: [
      'Site Plans',
      'PV Array Layouts',
      'Single-Line Diagrams',
      'Mounting Details',
      'Placards',
      'Equipment Schedules',
    ],
  },
  {
    id: 'cad-drafting',
    num: '02',
    title: 'CAD Drafting & Design',
    shortTitle: 'CAD Drafting',
    tag: '2D & 3D CAD',
    description:
      'Clear technical drawings, 2D and 3D drafting, and as-built documentation that turn project inputs into coordinated plans.',
    ctaLabel: 'Discuss CAD Scope',
    image: IMAGES.serviceCadDrafting,
    deliverables: [
      '2D Drafting',
      '3D Modeling',
      'Elevations',
      'Electrical Layouts',
      'As-Builts',
      'CAD Revisions',
    ],
  },
  {
    id: 'pe-stamping',
    num: '03',
    title: 'Structural & Electrical PE Stamping',
    shortTitle: 'PE Engineering',
    tag: 'PE Coordination',
    description:
      'Structural and electrical engineering review and stamping coordination through qualified, appropriately licensed professionals.',
    ctaLabel: 'Verify Coverage',
    image: IMAGES.servicePeStamping,
    deliverables: [
      'Structural Review',
      'Electrical Review',
      'Engineering Certifications',
      'PE Documentation',
      'Wet Stamping Where Available',
    ],
  },
  {
    id: 'roof-reports',
    num: '04',
    title: 'Roof Reports & Structural Analysis',
    shortTitle: 'Roof Reports',
    tag: 'Structural Analysis',
    description:
      'Supporting roof assessments and structural analysis documentation to evaluate solar installation requirements.',
    ctaLabel: 'Request Roof Report',
    image: IMAGES.serviceRoofReports,
    deliverables: [
      'Roof Reports',
      'Load Analysis',
      'Structural Adequacy Documentation',
      'Mounting Details',
    ],
  },
];

export interface ExpansionService {
  title: string;
  description: string;
}

export const EXPANSION_SERVICES: ExpansionService[] = [
  {
    title: 'Solar Sales Proposal Design',
    description: 'Branded proposals, system layouts, production estimates, and presentations.',
  },
  {
    title: 'Solar Energy Yield Analysis',
    description: 'Production simulations, shading analysis, and energy performance studies.',
  },
  {
    title: 'Permit Submission Management',
    description: 'AHJ identification, application preparation, and submission tracking.',
  },
  {
    title: 'As-Built & Closeout Documentation',
    description: 'Updated drawings reflecting installation changes and project closeout sets.',
  },
];

export interface BlueprintSheet {
  id: string;
  code: string;
  title: string;
  category: string;
  purpose: string;
  includes: string[];
  schematic:
    | 'cover'
    | 'site'
    | 'array'
    | 'sld'
    | 'wiring'
    | 'structural'
    | 'labels'
    | 'equipment';
}

export const BLUEPRINT_SHEETS: BlueprintSheet[] = [
  {
    id: 'cover-sheet',
    code: 'PV-00',
    title: 'Cover Sheet',
    category: 'General',
    purpose: 'Project information, applicable codes, scope summary, and drawing index.',
    includes: [
      'Project address & parcel reference',
      'System capacity & DC/AC summary',
      'Sheet index & revision table',
      'Applicable code references',
    ],
    schematic: 'cover',
  },
  {
    id: 'site-plan',
    code: 'PV-01',
    title: 'Site Plan',
    category: 'Site',
    purpose: 'Property context, building footprint, equipment locations, and access routes.',
    includes: [
      'Property boundaries & north arrow',
      'Utility meter & main service panel',
      'Inverter, disconnect & ESS placement',
      'Firefighter access pathways',
    ],
    schematic: 'site',
  },
  {
    id: 'pv-array-layout',
    code: 'PV-02',
    title: 'PV Array Layout',
    category: 'Layout',
    purpose: 'Module placement, roof planes, dimensions, fire setbacks, and layout details.',
    includes: [
      'Exact module count & orientation',
      'Ridge, eave & valley setbacks',
      'Roof obstructions & vents mapped',
      'Racking rail & attachment spacing',
    ],
    schematic: 'array',
  },
  {
    id: 'sld',
    code: 'E-01',
    title: 'Electrical Single-Line Diagram',
    category: 'Electrical',
    purpose: 'Electrical connections, protection devices, and complete system configuration.',
    includes: [
      'Module stringing & inverter sizing',
      'AC/DC disconnects & OCPD ratings',
      'Point of interconnection detail',
      'Utility meter & service bus rating',
    ],
    schematic: 'sld',
  },
  {
    id: 'wiring-details',
    code: 'E-02',
    title: 'Wiring Details',
    category: 'Electrical',
    purpose: 'Conductors, conduit routing, grounding electrodes, and circuit specifications.',
    includes: [
      'Wire gauge, insulation & conduit fill',
      'Temperature & derating calculations',
      'Equipment grounding & bonding path',
      'Junction & combiner box schedules',
    ],
    schematic: 'wiring',
  },
  {
    id: 'structural-details',
    code: 'S-01',
    title: 'Structural Details',
    category: 'Structural',
    purpose: 'Mounting systems, flashing attachments, framing layout, and structural notes.',
    includes: [
      'Roof rafter & framing callouts',
      'Attachment lag & flashing profile',
      'Rail cantilever & span limits',
      'Dead, wind & snow load criteria',
    ],
    schematic: 'structural',
  },
  {
    id: 'labels-placards',
    code: 'L-01',
    title: 'Labels & Placards',
    category: 'Safety',
    purpose: 'Required safety, warning, rapid shutdown, and equipment identification labels.',
    includes: [
      'Rapid shutdown signage placement',
      'AC/DC disconnect warning decals',
      'Interconnection directory plaque',
      'Conduit voltage markers',
    ],
    schematic: 'labels',
  },
  {
    id: 'equipment-schedule',
    code: 'EQ-01',
    title: 'Equipment Schedule',
    category: 'Specification',
    purpose: 'Modules, inverters, batteries, racking, and balance-of-system specifications.',
    includes: [
      'Module manufacturer & electrical ratings',
      'Inverter / microinverter model & qty',
      'Battery storage & ATS details',
      'Racking system & UL listing references',
    ],
    schematic: 'equipment',
  },
];

export interface PillarItem {
  num: string;
  title: string;
  description: string;
  icon: 'crosshair' | 'shield-check' | 'layers' | 'refresh' | 'users' | 'trending';
  image: MediaAsset;
}

export const WHY_PILLARS: PillarItem[] = [
  {
    num: '01',
    title: 'Project-Specific Precision',
    description:
      'Documentation developed around individual site conditions and project requirements.',
    icon: 'crosshair',
    image: IMAGES.cadBlueprint,
  },
  {
    num: '02',
    title: 'Quality-Led Workflows',
    description:
      'Structured reviews focused on clarity, accuracy, and consistency across every sheet.',
    icon: 'shield-check',
    image: IMAGES.servicePeStamping,
  },
  {
    num: '03',
    title: 'Integrated Capabilities',
    description:
      'CAD drafting, PV documentation, and engineering coordination in one service relationship.',
    icon: 'layers',
    image: IMAGES.commercialArray,
  },
  {
    num: '04',
    title: 'Revision Support',
    description: 'A structured approach to updates, drawing changes, and review feedback.',
    icon: 'refresh',
    image: IMAGES.residentialRooftop,
  },
  {
    num: '05',
    title: 'Collaborative Delivery',
    description:
      'Designed to work alongside existing installation, EPC, and engineering teams.',
    icon: 'users',
    image: IMAGES.architecturalPv,
  },
  {
    num: '06',
    title: 'Scalable Support',
    description: 'Support structured around individual projects and ongoing pipeline requirements.',
    icon: 'trending',
    image: IMAGES.industrialFarm,
  },
];

export interface ProcessStep {
  step: number;
  num: string;
  title: string;
  description: string;
  icon: 'search' | 'compass' | 'pen' | 'shield-check' | 'check-circle';
  image: MediaAsset;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    num: '01',
    title: 'Project Discovery',
    description: 'Understand scope, location, requirements, equipment, and technical inputs.',
    icon: 'search',
    image: IMAGES.introInfrastructure,
  },
  {
    step: 2,
    num: '02',
    title: 'Design Planning',
    description: 'Establish drawing requirements, applicable standards, specs, and deliverables.',
    icon: 'compass',
    image: IMAGES.architecturalPv,
  },
  {
    step: 3,
    num: '03',
    title: 'Technical Execution',
    description: 'Prepare CAD drawings, PV layouts, and supporting engineering documentation.',
    icon: 'pen',
    image: IMAGES.serviceCadDrafting,
  },
  {
    step: 4,
    num: '04',
    title: 'Quality Review',
    description: 'Review coordination, completeness, consistency, and project-specific rules.',
    icon: 'shield-check',
    image: IMAGES.servicePeStamping,
  },
  {
    step: 5,
    num: '05',
    title: 'Final Delivery',
    description: 'Deliver organized documentation and manage agreed revisions or PE coordination.',
    icon: 'check-circle',
    image: IMAGES.servicePermitSets,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What information is required to start a solar permit plan?',
    answer:
      'Typically we need the project location, site details, equipment specifications (modules, inverters, racking, and any storage), target system size, roof or mounting information, and any existing reference drawings or site photos. We confirm the exact intake checklist for each service during project discovery.',
  },
  {
    question: 'Which residential and commercial solar projects do you support?',
    answer:
      'We support residential rooftop, commercial flat-roof and pitched-roof, carport/canopy, and ground-mount photovoltaic documentation tailored to the system scope, project requirements, and confirmed engineering coverage.',
  },
  {
    question: 'Can you work with our existing CAD templates?',
    answer:
      'Yes — when project templates and title blocks are provided during onboarding, we can align deliverables to your drawing standards. Let us know your preferred file formats and layering conventions in the project inquiry form.',
  },
  {
    question: 'Do you provide structural and electrical PE stamps?',
    answer:
      'Structural and electrical PE review and stamping are coordinated through appropriately licensed professional engineers in applicable jurisdictions. No stamp is issued without proper engineering review, and state/jurisdictional availability is confirmed before starting each project.',
  },
  {
    question: 'Can you accommodate AHJ-specific drawing requirements?',
    answer:
      'During project discovery and design planning, we review the stated project location, utility context, and any AHJ checklists or correction notices supplied by your team so drawings address those requirements accurately.',
  },
  {
    question: 'How are drawing revisions handled?',
    answer:
      'Revisions are managed through a structured feedback workflow. Minor coordination updates agreed within the original scope are tracked cleanly, while design changes involving new layouts, equipment swaps, or expanded scope are quoted transparently before execution.',
  },
  {
    question: 'What file formats do you deliver?',
    answer:
      'Final deliverables are organized in standard permit-ready PDF packages, with editable CAD drawing formats available when included in the agreed project scope.',
  },
  {
    question: 'How can we submit a new project?',
    answer:
      'Use the project inquiry form below to share your service selection, project type, location, scope details, and reference file names. You can save, copy, download, or send your prepared engineering brief directly by email to start scoping.',
  },
];

export const PROJECT_TYPES = ['Residential', 'Commercial', 'Industrial', 'Other'] as const;

export const SERVICE_OPTIONS = [
  'Solar PV Permit Plan Sets',
  'CAD Drafting & Design',
  'Structural & Electrical PE Stamping',
  'Roof Reports & Structural Analysis',
  'Multiple Services',
] as const;

export const CONTACT_INFO = {
  email: 'engineering@epicsolarera.com',
  hours: 'Mon – Fri, 8:00 AM – 6:00 PM EST',
  coverage: 'Confirm jurisdictional coverage per project',
};
