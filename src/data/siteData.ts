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
  image: MediaAsset;
}

export const BLUEPRINT_SHEETS: BlueprintSheet[] = [
  {
    id: 'cover-sheet',
    code: 'PV 0.0',
    title: 'Cover Sheet',
    category: 'General',
    purpose:
      'Project overview for the 24.000 kW DC / 23.000 kW AC roof-mount PV and battery system, including governing codes, sheet index, plot plan, satellite view, and vicinity map.',
    includes: [
      'System summary: 60 modules, 2× Powerwall 3 & Gateway 3',
      'Utility, AHJ & general installation notes',
      'Adopted IBC, IFC, IRC & NEC code references',
      'Full sheet index, plot plan, satellite & vicinity maps',
    ],
    image: {
      src: '/src/assets/permit-sheets/cover-sheet.webp',
      alt: 'Sheet PV 0.0 Cover Sheet showing PV system specifications, notes, governing codes, sheet index, plot plan, satellite view, and vicinity map',
    },
  },
  {
    id: 'site-plan',
    code: 'PV 1.0',
    title: 'Site Plan',
    category: 'Site',
    purpose:
      'Roof-mount site layout detailing 36" and 18" fire setbacks, roof plane sections, equipment legend, bill of materials, string counts, and array weight load calculations.',
    includes: [
      'Fire pathways, 36"/18" setbacks & roof obstructions',
      'Bill of materials & racking hardware quantities',
      'Roof plane sections (module counts, slopes & azimuths)',
      'String schedule & module/array weight load calcs',
    ],
    image: {
      src: '/src/assets/permit-sheets/site-plan.webp',
      alt: 'Sheet PV 1.0 Site Plan showing fire setbacks, roof layout, bill of materials, system legend, string schedule, and load calculations',
    },
  },
  {
    id: 'pv-array-layout',
    code: 'PV 1.1',
    title: 'Array & String Layout',
    category: 'Layout',
    purpose:
      'Color-coded module placement and DC string routing across Roof #01, Roof #02, and Roof #03 planes mapping all 7 strings across 60 solar modules.',
    includes: [
      '7 color-coded DC strings totaling 60 modules',
      'String-by-string counts (6, 8, 9 & 10 modules)',
      'Roof plane orientation markers (#01–#03)',
      'Array geometry & string transition routing',
    ],
    image: {
      src: '/src/assets/permit-sheets/pv-array-layout.webp',
      alt: 'Sheet PV 1.1 Array and String Layout displaying color-coded stringing across three roof planes',
    },
  },
  {
    id: 'structural-details',
    code: 'S 1.1',
    title: 'Mount Details',
    category: 'Structural',
    purpose:
      'Structural attachment side view and enlarged mounting detail featuring K2 CrossRail 44-X, K2 Universal Standard Hooks, clamps, truss embedment, and governing design load notes.',
    includes: [
      'Attachment side view & enlarged clamp/rail detail',
      'K2 CrossRail 44-X & Universal Standard Hook callouts',
      '5/16" × 3" lag screw embedment into 2"×4" truss',
      'Wind (115 mph), exposure B, snow & roof live loads',
    ],
    image: {
      src: '/src/assets/permit-sheets/structural-details.webp',
      alt: 'Sheet S 1.1 Mount Details showing attachment side view, enlarged clamp and rail detail, and general structural notes',
    },
  },
  {
    id: 'equipment-elevation',
    code: 'S 1.2',
    title: 'Equipment Elevation',
    category: 'Structural',
    purpose:
      'Exterior and interior wall elevation drawings detailing mounting heights, working clearances, gas vent separation, heat detector placement, and spacing between solar electrical equipment.',
    includes: [
      'South-West exterior wall (SES, disconnect, meter, RSD)',
      'North-East interior garage wall (2× Powerwall 3, Gateway 3)',
      '36" minimum gas vent clearance & mounting height limits',
      '4" minimum equipment spacing & dead-space callouts',
    ],
    image: {
      src: '/src/assets/permit-sheets/equipment-elevation.webp',
      alt: 'Sheet S 1.2 Equipment Elevation showing exterior service equipment and interior garage battery wall mounting heights and clearances',
    },
  },
  {
    id: 'floor-plan',
    code: 'S 1.3',
    title: 'Floor Plan',
    category: 'Structural',
    purpose:
      'Building footprint and floor-plan layout pinpointing the exact perimeter wall locations of exterior service gear, rapid shutdown switch, garage battery wall, and load panels.',
    includes: [
      'Street frontage & garage door orientation',
      'Exterior wall RSD, SES, disconnect & meter locations',
      'Interior garage wall Powerwall 3 & combiner layout',
      'Backup Gateway 3 & backup load panel placement',
    ],
    image: {
      src: '/src/assets/permit-sheets/floor-plan.webp',
      alt: 'Sheet S 1.3 Floor Plan locating exterior utility equipment and interior garage solar and storage components',
    },
  },
  {
    id: 'sld',
    code: 'E 1.1',
    title: 'Single-Line Diagram',
    category: 'Electrical',
    purpose:
      'Complete electrical single-line schematic covering PV strings, MCI-2 rapid shutdown devices, dual Tesla Powerwall 3 units, combiner panel, Backup Gateway 3, disconnects, and service interconnection.',
    includes: [
      'Operating (Vmp) & max cold-temp (Voc) string calcs',
      'Dual Tesla Powerwall 3 & Backup Gateway 3 wiring',
      'AC combiner panel, utility meter & 200A service bus',
      'OCPD, breaker & fault-current sizing notes',
    ],
    image: {
      src: '/src/assets/permit-sheets/sld.webp',
      alt: 'Sheet E 1.1 Single-Line Diagram detailing PV strings, inverters, battery storage, gateway, disconnects, and utility interconnection',
    },
  },
  {
    id: 'three-line-diagram',
    code: 'E 1.2',
    title: '3-Line Diagram',
    category: 'Electrical',
    purpose:
      'Detailed three-line electrical diagram showing individual phase, neutral, and grounding conductors across all 7 PV strings, junction boxes, dual Powerwall 3 units, Gateway 3, and utility service.',
    includes: [
      'Individual L1/L2, neutral & grounding conductor paths',
      '7 PV string home-runs through NEMA 3R junction boxes',
      'Backup Gateway 3 neutral/ground & grounding electrode',
      'Breaker ratings, AC disconnect & utility interconnection',
    ],
    image: {
      src: '/src/assets/permit-sheets/three-line-diagram.webp',
      alt: 'Sheet E 1.2 3-Line Diagram illustrating full phase, neutral, and grounding conductor routing across the PV and battery system',
    },
  },
  {
    id: 'wiring-details',
    code: 'E 1.3',
    title: 'Wire Calculation',
    category: 'Electrical',
    purpose:
      'Electrical equipment parameters and conductor sizing schedule covering rooftop temperature derating, conduit fill, terminal ratings, ampacity, and grounding conductors.',
    includes: [
      'Inverter, PV module (STC) & MCI-2 RSD specs',
      'ASHRAE ambient temp & rooftop height derating',
      'Wire gauge, insulation type & conduit fill table',
      'OCPD ratings, max circuit current & ground sizing',
    ],
    image: {
      src: '/src/assets/permit-sheets/wiring-details.webp',
      alt: 'Sheet E 1.3 Wire Calculation sheet with inverter/module/RSD specs, derating data, and conductor ampacity schedule',
    },
  },
  {
    id: 'labels-placards',
    code: 'E 1.4',
    title: 'Warning Labels',
    category: 'Safety',
    purpose:
      'Required NEC warning decals, rapid shutdown signage, DC system info plaque, backfeed notices, and disconnect labels paired with code-compliant installation notes.',
    includes: [
      'NEC 690 & 705 labeling requirements & notes',
      'Rapid shutdown switch & PV system warning decals',
      'DC info plaque (Voc, Vmp, Imp & Isc ratings)',
      'Backfeed breaker, utility disconnect & meter labels',
    ],
    image: {
      src: '/src/assets/permit-sheets/labels-placards.webp',
      alt: 'Sheet E 1.4 Warning Labels showing rapid shutdown, DC/AC disconnect, backfeed, and electrical safety signage',
    },
  },
  {
    id: 'placard',
    code: 'E 1.5',
    title: 'Placard',
    category: 'Safety',
    purpose:
      'Full-scale 6" × 6" multiple-sources-of-power site directory placard mapping PV arrays, Powerwall 3 units, disconnects, meter, and rapid shutdown locations for emergency responders.',
    includes: [
      '6" × 6" dimensioned permanent site plaque layout',
      'Multiple-sources-of-power caution header & notice',
      'Roof array & equipment disconnect callout map',
      'North arrow & site address border strip',
    ],
    image: {
      src: '/src/assets/permit-sheets/placard.webp',
      alt: 'Sheet E 1.5 Placard showing a 6 by 6 inch caution multiple sources of power site directory map',
    },
  },
  {
    id: 'nec-notes',
    code: 'E 1.6',
    title: 'National Electrical Code',
    category: 'Code',
    purpose:
      'Consolidated 2017 National Electrical Code reference sheet listing applicable installation, grounding, disconnecting, rapid shutdown, and interconnection requirements.',
    includes: [
      'NEC 110, 240, 250 & 310 conductor & grounding rules',
      'NEC 422 & 690 PV system, disconnect & labeling rules',
      'NEC 705 interconnected power source & 120% bus rules',
      'Ampacity tables 250.66 & 310.15(B)(16) summaries',
    ],
    image: {
      src: '/src/assets/permit-sheets/nec-notes.webp',
      alt: 'Sheet E 1.6 National Electrical Code reference notes covering NEC Articles 110 through 705',
    },
  },
  {
    id: 'equipment-schedule',
    code: 'DS+ 1',
    title: 'Equipment Spec Sheet',
    category: 'Specification',
    purpose:
      'Manufacturer technical datasheets covering the Panasonic EverVolt 410HK/400HK solar modules, Tesla Powerwall 3, Solar Shutdown Device (MCI-2), and Backup Gateway 3.',
    includes: [
      'Panasonic EverVolt 410HK/400HK electrical & dimensions',
      'Tesla Powerwall 3 system, solar & compliance specs',
      'Tesla MCI-2 / High Current shutdown device ratings',
      'Backup Gateway 3 performance, enclosure & UL listings',
    ],
    image: {
      src: '/src/assets/permit-sheets/equipment-schedule.webp',
      alt: 'Sheet DS+ 1 Equipment Spec Sheet compiling manufacturer datasheets for PV modules, Powerwall 3, MCI-2 shutdown device, and Gateway 3',
    },
  },
  {
    id: 'racking-spec-sheet',
    code: 'DS+ 2',
    title: 'Racking Spec Sheet',
    category: 'Specification',
    purpose:
      'K2 Systems racking datasheets detailing CrossRail 44-X aluminum rail properties and span tables alongside the Universal Standard Hook 9" base with K2 EverSeal.',
    includes: [
      'K2 CrossRail 44-X part numbers & mechanical properties',
      'Sectional properties (Sx, Sy) & wind/snow span table',
      'Universal Standard Hook 9" base bill of components',
      'Tile roof attachment dimensions & UL 2703 compliance',
    ],
    image: {
      src: '/src/assets/permit-sheets/racking-spec-sheet.webp',
      alt: 'Sheet DS+ 2 Racking Spec Sheet compiling K2 CrossRail 44-X and Universal Standard Hook technical datasheets',
    },
  },
];

export interface PillarItem {
  num: string;
  title: string;
  description: string;
  extendedDescription: string;
  highlights: string[];
  workflowNote: string;
  icon: 'crosshair' | 'shield-check' | 'layers' | 'refresh' | 'users' | 'trending';
  image: MediaAsset;
}

export const WHY_PILLARS: PillarItem[] = [
  {
    num: '01',
    title: 'Project-Specific Precision',
    description:
      'Documentation developed around individual site conditions and project requirements.',
    extendedDescription:
      'Every drawing set is prepared from the specific roof geometry, structural framing, electrical service equipment, utility interconnection rules, and AHJ criteria supplied for that site—avoiding generic copy-paste templates that cause field confusion.',
    highlights: [
      'Site-specific array layouts, setbacks & obstruction mapping',
      'Equipment schedules matched to supplied module & inverter specs',
      'Conductor, conduit & OCPD sizing tied to project conditions',
      'Project notes aligned with stated jurisdiction & utility context',
    ],
    workflowNote:
      'Best supported when site photos, module/inverter specs, and any local AHJ checklist are provided at intake.',
    icon: 'crosshair',
    image: IMAGES.cadBlueprint,
  },
  {
    num: '02',
    title: 'Quality-Led Workflows',
    description:
      'Structured reviews focused on clarity, accuracy, and consistency across every sheet.',
    extendedDescription:
      'Before final delivery, each plan set goes through an internal coordination review checking cross-sheet consistency so module counts, stringing, wire callouts, racking hardware, labels, and datasheets match from cover sheet through equipment specs.',
    highlights: [
      'Completeness check across required drawing sheets',
      'Cross-sheet coordination of module counts & stringing',
      'Equipment model, voltage & rating consistency audit',
      'Clear callouts, line weights & legibility review for printing',
    ],
    workflowNote:
      'Reduces avoidable back-and-forth during internal team review, permitting, and field installation.',
    icon: 'shield-check',
    image: IMAGES.servicePeStamping,
  },
  {
    num: '03',
    title: 'Integrated Capabilities',
    description:
      'CAD drafting, PV documentation, and engineering coordination in one service relationship.',
    extendedDescription:
      'Instead of splitting layouts, electrical diagrams, roof documentation, and PE coordination across separate vendors, Epic Solar Era brings core solar engineering documentation together so updates ripple cleanly across the entire drawing set.',
    highlights: [
      'PV permit plan sets (cover, site, layout, electrical & labels)',
      '2D/3D CAD drafting, elevations & as-built updates',
      'Roof reports & structural analysis documentation',
      'PE review & stamping coordination where licensed and available',
    ],
    workflowNote:
      'One point of contact for coordinated packages—confirmed per project scope and jurisdiction.',
    icon: 'layers',
    image: IMAGES.commercialArray,
  },
  {
    num: '04',
    title: 'Revision Support',
    description: 'A structured approach to updates, drawing changes, and review feedback.',
    extendedDescription:
      'When field conditions change, equipment is swapped, or an AHJ issues correction comments, revisions are tracked methodically in the drawing revision table so your installation and permitting teams always work from the latest coordinated set.',
    highlights: [
      'Tracked revision numbering, dates & cloud callouts',
      'Alignment across affected electrical & structural sheets',
      'Support for AHJ & utility correction comment responses',
      'Clear scoping before major layout or equipment redesigns',
    ],
    workflowNote:
      'Minor agreed updates follow a clear revision log, while expanded scope changes are confirmed transparently upfront.',
    icon: 'refresh',
    image: IMAGES.residentialRooftop,
  },
  {
    num: '05',
    title: 'Collaborative Delivery',
    description:
      'Designed to work alongside existing installation, EPC, and engineering teams.',
    extendedDescription:
      'We act as an extension of your project team—adapting deliverables to fit your existing onboarding checklists, CAD templates, title blocks, and review checkpoints so drafting stays aligned with how your company already builds solar.',
    highlights: [
      'Alignment with client CAD templates & title blocks',
      'Clear intake checklists for smooth project handoff',
      'Direct communication for scope questions & clarifications',
      'Organized PDF & optional editable CAD file packages',
    ],
    workflowNote:
      'Share your preferred drawing standards during discovery so deliverables match your team workflow.',
    icon: 'users',
    image: IMAGES.architecturalPv,
  },
  {
    num: '06',
    title: 'Scalable Support',
    description: 'Support structured around individual projects and ongoing pipeline requirements.',
    extendedDescription:
      'Whether you need documentation for a single residential retrofit or consistent drafting capacity across a commercial EPC pipeline, engagements can be structured per project or arranged around recurring engineering volume.',
    highlights: [
      'Single-project scoping for specialized or one-off builds',
      'Repeatable workflows for multi-site commercial pipelines',
      'Support across residential, commercial & ground-mount PV',
      'Predictable deliverable organization across every submission',
    ],
    workflowNote:
      'Contact us with your project mix and schedule so we can confirm scope, capacity, and jurisdictional coverage.',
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
