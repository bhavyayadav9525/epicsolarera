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

export type ServiceCatalogueCategory =
  | 'Design & Engineering'
  | 'Permitting & Approvals'
  | 'Storage, C&I & Utility'
  | 'Site & Documentation';

export interface ServiceCatalogueItem {
  srNo: number;
  num: string;
  slug: string;
  title: string;
  category: ServiceCatalogueCategory;
  description: string;
  deliverables: string[];
  inputs: string[];
}

export const SERVICE_CATALOGUE_CATEGORIES: readonly ('All' | ServiceCatalogueCategory)[] = [
  'All',
  'Design & Engineering',
  'Permitting & Approvals',
  'Storage, C&I & Utility',
  'Site & Documentation',
];

export const SERVICE_CATALOGUE: ServiceCatalogueItem[] = [
  {
    srNo: 1,
    num: '01',
    slug: 'proposal',
    title: 'Proposal',
    category: 'Design & Engineering',
    description:
      'Solar sales proposal layouts with array placement, estimated energy production, and presentation-ready visuals.',
    deliverables: [
      'Preliminary roof or site PV array layout',
      'Estimated annual solar production & offset summary',
      'Branded visual proposal graphics & module counts',
      'Equipment overview aligned with client specs',
    ],
    inputs: [
      'Project address or aerial imagery',
      'Utility bill or target kWh offset',
      'Preferred module & inverter models',
    ],
  },
  {
    srNo: 2,
    num: '02',
    slug: 'planset-design',
    title: 'Planset Design',
    category: 'Design & Engineering',
    description:
      'Complete residential and commercial PV drawing packages including site plans, electrical schematics, and mounting details.',
    deliverables: [
      'Cover sheet, sheet index, governing codes & vicinity map',
      'Site plan, fire setbacks, roof planes & string layout',
      'Single-line diagram, 3-line diagram & wire calculations',
      'Mounting details, warning labels, placards & spec sheets',
    ],
    inputs: [
      'Site photos, roof dimensions & attic/rafter framing info',
      'Main service panel details & meter configuration',
      'Module, inverter, battery & racking specifications',
    ],
  },
  {
    srNo: 3,
    num: '03',
    slug: 'as-builts',
    title: 'As Builts',
    category: 'Site & Documentation',
    description:
      'Updated post-installation drawings reflecting field adjustments, final wiring, and project closeout documentation.',
    deliverables: [
      'Updated array layout reflecting installed module positions',
      'Revised single-line & 3-line wiring diagrams',
      'Final conduit, disconnect & equipment elevation locations',
      'Organized PDF closeout package with revision log',
    ],
    inputs: [
      'Original approved permit plan set',
      'Field redlines or installer change notes',
      'As-installed equipment photos & serial confirmations',
    ],
  },
  {
    srNo: 4,
    num: '04',
    slug: 'permit-designs',
    title: 'Permit Designs',
    category: 'Permitting & Approvals',
    description:
      'Jurisdiction-ready solar permit plan sets formatted to meet local building, electrical, and AHJ review checklists.',
    deliverables: [
      'AHJ-formatted ANSI B/D drawing set (PDF & optional CAD)',
      'NEC 690/705 compliance notes, ampacity & OCPD schedules',
      'Fire setback, rapid shutdown & warning placard sheets',
      'Compiled UL-listed equipment & racking datasheets',
    ],
    inputs: [
      'AHJ jurisdiction & utility provider name',
      'Roof survey, pitch, azimuth & structural notes',
      'Equipment BOM & interconnection method preference',
    ],
  },
  {
    srNo: 5,
    num: '05',
    slug: 'ballast-ground-mount-designs',
    title: 'Ballast & Ground Mount Designs',
    category: 'Design & Engineering',
    description:
      'Engineering layouts and attachment plans for flat-roof ballasted arrays and ground-mounted solar systems.',
    deliverables: [
      'Flat-roof ballasted racking layout & block weight schedule',
      'Ground-mount row spacing, tilt angle & foundation plan',
      'Wind/snow zone & structural loading reference notes',
      'Conduit trenching, combiner & equipment pad callouts',
    ],
    inputs: [
      'Roof membrane type / site boundary & topography',
      'Ballast or ground-mount racking vendor report',
      'Site wind speed, exposure category & snow load data',
    ],
  },
  {
    srNo: 6,
    num: '06',
    slug: 'engineering-stamps',
    title: 'Engineering Stamps',
    category: 'Design & Engineering',
    description:
      'Structural and electrical PE review and stamping coordinated through appropriately licensed professionals.',
    deliverables: [
      'Structural PE review & wet/digital stamp where available',
      'Electrical PE review & stamping coordination',
      'Supporting engineering letters & calculation packages',
      'Coordinated markup turnaround for stamp readiness',
    ],
    inputs: [
      'Completed draft permit plan set',
      'Site structural photos & framing measurements',
      'Jurisdiction & specific AHJ stamp requirements',
    ],
  },
  {
    srNo: 7,
    num: '07',
    slug: 'load-calc',
    title: 'Load Calc',
    category: 'Design & Engineering',
    description:
      'Electrical service and panel load calculations verifying busbar capacity and safe solar or storage interconnection.',
    deliverables: [
      'NEC Article 220 residential or commercial load calculation',
      'NEC 705.12 busbar 120% rule & backfeed verification',
      'Conductor ampacity, derating & voltage-drop checks',
      'Formatted calculation sheet ready for AHJ submittal',
    ],
    inputs: [
      'Square footage & existing appliance nameplate ratings',
      'Main service panel bus & main breaker ratings',
      'Proposed PV inverter & storage output ratings',
    ],
  },
  {
    srNo: 8,
    num: '08',
    slug: 'solarapp-plus-submissions',
    title: 'SolarAPP+ Submissions',
    category: 'Permitting & Approvals',
    description:
      'Automated permitting preparation and SolarAPP+ portal submission support for participating jurisdictions.',
    deliverables: [
      'System eligibility check against SolarAPP+ rules',
      'Accurate technical parameter entry & validation',
      'Portal submission package & approval document export',
      'Supporting site map & inspection checklist alignment',
    ],
    inputs: [
      'Eligible equipment model numbers & ratings',
      'Roof framing, wind speed & snow load values',
      'Existing electrical panel rating & homeowner info',
    ],
  },
  {
    srNo: 9,
    num: '09',
    slug: 'nem-applications',
    title: 'NEM (Net Energy Metering) Applications',
    category: 'Permitting & Approvals',
    description:
      'Preparation and tracking of utility Net Energy Metering applications, system documentation, and billing filings.',
    deliverables: [
      'Completed utility NEM application packet & tariff forms',
      'Coordinated system single-line diagram & site map',
      'Equipment listing & inverter certification attachments',
      'Submission status tracking & deficiency follow-up notes',
    ],
    inputs: [
      'Customer utility bill & service account number',
      'Approved or final PV permit drawing set',
      'Interconnection agreement signer contact details',
    ],
  },
  {
    srNo: 10,
    num: '10',
    slug: 'interconnection-applications',
    title: 'Interconnection Applications',
    category: 'Permitting & Approvals',
    description:
      'Utility interconnection application packages, single-line diagrams, and submittal coordination for grid tie-in.',
    deliverables: [
      'Utility-specific interconnection application forms',
      'Stamped or code-compliant single-line interconnection schematic',
      'Relay, inverter & IEEE 1547 compliance datasheet bundle',
      'Comment tracking for utility technical review responses',
    ],
    inputs: [
      'Serving electric utility & meter number',
      'Project DC/AC ratings & proposed point of tie-in',
      'Existing service gear ratings & fault-current info',
    ],
  },
  {
    srNo: 11,
    num: '11',
    slug: 'commercial-solar-permit-designs',
    title: 'Commercial Solar Permit Designs',
    category: 'Storage, C&I & Utility',
    description:
      'Full permit-ready engineering packages tailored to multi-inverter commercial rooftops, canopies, and carports.',
    deliverables: [
      'Multi-sheet commercial roof, canopy or carport layouts',
      'Three-phase string / central inverter SLDs & 3-line diagrams',
      'Switchgear, transformer, AC panel & disconnect schedules',
      'Structural attachment, fire access & labeling packages',
    ],
    inputs: [
      'Architectural CAD/PDF roof plans & structural drawings',
      'Electrical riser diagram & main switchgear ratings',
      'Commercial equipment BOM & utility service specs',
    ],
  },
  {
    srNo: 12,
    num: '12',
    slug: 'permit-revisions-ahj-corrections',
    title: 'Permit Revisions & AHJ Corrections',
    category: 'Permitting & Approvals',
    description:
      'Tracked drawing updates and engineering responses resolving AHJ redlines, utility comments, or scope changes.',
    deliverables: [
      'Clouded drawing revisions with updated revision table',
      'Point-by-point written response matrix to AHJ comments',
      'Cross-sheet sync across SLD, calcs, labels & layouts',
      'Re-submittal PDF package ready for reviewer sign-off',
    ],
    inputs: [
      'AHJ or utility correction notice / redlined PDF',
      'Latest editable CAD or prior PDF plan set',
      'Updated field findings or equipment substitutions',
    ],
  },
  {
    srNo: 13,
    num: '13',
    slug: 'site-survey',
    title: 'Site Survey',
    category: 'Site & Documentation',
    description:
      'Site data collection and review covering roof geometry, framing, electrical panels, obstructions, and shading.',
    deliverables: [
      'Structured roof plane, ridge, eave & obstruction audit',
      'Rafter/truss sizing, spacing & decking condition log',
      'Main panel, subpanel & meter wall clearance summary',
      'Clean intake package formatted directly for CAD design',
    ],
    inputs: [
      'Site access confirmation & property address',
      'Specific checklist or utility capture requirements',
      'Existing plans or prior site photos if available',
    ],
  },
  {
    srNo: 14,
    num: '14',
    slug: 'commercial-solar-microgrid',
    title: 'Commercial Solar Microgrid',
    category: 'Storage, C&I & Utility',
    description:
      'A commercial solar microgrid is a localized power system for a business, campus, factory, or hospital that pairs on-site solar panels with battery storage, optional backup generators, and smart controls—allowing it to run alongside the utility grid or disconnect and keep operating on its own during an outage.',
    deliverables: [
      'Microgrid architecture & islanding control single-line diagrams',
      'Solar + BESS + optional generator integration schematics',
      'Critical-load segregation & automatic transfer switch layouts',
      'Equipment pad, clearance, safety signage & spec packages',
    ],
    inputs: [
      'Facility one-line diagram & critical load profile',
      'Target autonomy duration & generator interface details',
      'Utility interconnection rules & site layout drawings',
    ],
  },
  {
    srNo: 15,
    num: '15',
    slug: 'battery-energy-storage-system-bess',
    title: 'Battery Energy Storage System (BESS)',
    category: 'Storage, C&I & Utility',
    description:
      'Engineering layouts, wiring diagrams, and permitting documentation for residential and commercial battery storage systems.',
    deliverables: [
      'Battery wall/pad elevations with fire & gas-vent clearances',
      'Inverter, gateway, backup switch & load-panel schematics',
      'ESS capacity, UL 9540/9540A compliance & placard sheets',
      'Thermal/heat detector & NEC 706 documentation notes',
    ],
    inputs: [
      'Battery manufacturer, model & kWh capacity',
      'Whole-home or critical-loads backup preference',
      'Wall location photos, window & property-line distances',
    ],
  },
  {
    srNo: 16,
    num: '16',
    slug: 'sgip',
    title: 'SGIP',
    category: 'Permitting & Approvals',
    description:
      'SGIP stands for the Self-Generation Incentive Program, a California state rebate program run by the California Public Utilities Commission (CPUC) that pays financial incentives for installing behind-the-meter battery energy storage and paired solar-plus-storage systems.',
    deliverables: [
      'SGIP-aligned technical drawings & system rating verification',
      'Equipment eligibility, capacity & meter documentation',
      'Paired PV + storage single-line & installation diagram review',
      'Supporting incentive-application technical packet',
    ],
    inputs: [
      'California utility territory & customer rate schedule',
      'Battery/inverter specifications & interconnection status',
      'SGIP program administrator checklist & project ID',
    ],
  },
  {
    srNo: 17,
    num: '17',
    slug: 'ci-commercial-industrial-solar',
    title: 'C&I (Commercial & Industrial) Solar',
    category: 'Storage, C&I & Utility',
    description:
      'Commercial and industrial solar engineering—distinct from utility-scale solar in the United States by federal vs. state regulation, tax structures, and how power enters the grid.',
    deliverables: [
      'Warehouse, factory & campus rooftop/carport array layouts',
      'Three-phase electrical schematics, feeder & protection sizing',
      'Utility distribution interconnection & metering packages',
      'Comprehensive permit, code & construction drawing sets',
    ],
    inputs: [
      'Building CAD drawings & facility interval load data',
      'Service voltage, transformer & main switchgear ratings',
      'Target DC/AC capacity & local AHJ code edition',
    ],
  },
  {
    srNo: 18,
    num: '18',
    slug: 'utility-scale-solar',
    title: 'Utility-scale Solar',
    category: 'Storage, C&I & Utility',
    description:
      'Large-scale utility solar drafting and layouts—distinct from C&I solar in the United States by federal vs. state regulation, tax structures, and how power enters the grid.',
    deliverables: [
      'Block-level ground-mount & single-axis tracker layouts',
      'Medium-voltage collection, combiner & substation SLDs',
      'Civil grading, access road, trenching & fence-line drafting',
      'Equipment schedules, BOM summaries & milestone drawing sets',
    ],
    inputs: [
      'GIS/DXF parcel boundary, setbacks & topo survey',
      'Tracker, module, inverter & MV transformer specs',
      'Point-of-interconnection voltage & utility standards',
    ],
  },
  {
    srNo: 19,
    num: '19',
    slug: 'fire-and-code-compliance',
    title: 'Fire & Code Compliance',
    category: 'Permitting & Approvals',
    description:
      'Designing roof setbacks, pathways, and Rapid Shutdown (NEC 690.12) compliance required by the local AHJ (Authority Having Jurisdiction) and IFC (International Fire Code).',
    deliverables: [
      'Dimensioned 18" & 36" ridge/edge fire pathways & setbacks',
      'NEC 690.12 rapid shutdown initiation & boundary layouts',
      'IFC-compliant hazard placards & 6" × 6" site directory maps',
      'Roof coverage % & emergency access point annotations',
    ],
    inputs: [
      'Adopted IFC, IRC/IBC & NEC code editions for the AHJ',
      'Exact roof outline, valleys, hips & skylight locations',
      'Module-level rapid shutdown hardware details',
    ],
  },
  {
    srNo: 20,
    num: '20',
    slug: 'om-and-utility-drafting',
    title: 'O&M & Utility Drafting',
    category: 'Site & Documentation',
    description:
      'Ongoing operations and maintenance drawing updates, redline drafting, and utility-coordination documentation.',
    deliverables: [
      'O&M manual reference schematics & zone labeling maps',
      'Inverter replacement & retrofit drawing updates',
      'Utility easement, metering & disconnect coordination sheets',
      'Maintained CAD/PDF drawing revisions for site records',
    ],
    inputs: [
      'Existing site drawings or legacy PDFs',
      'Equipment swap / repair scope & field redlines',
      'Utility coordination contact or reference comments',
    ],
  },
  {
    srNo: 21,
    num: '21',
    slug: 'mpu-designs',
    title: 'MPU Designs',
    category: 'Design & Engineering',
    description:
      "In U.S. solar installation and design outsourcing, MPU Designs refers to Main Panel Upgrade engineering drawings and load calculations—the permit-ready electrical plans created when a home or building's existing Main Service Panel (MSP) must be replaced or upgraded to safely handle solar or battery backfeed.",
    deliverables: [
      'Existing vs. proposed Main Service Panel elevation & SLD',
      'Utility meter-spot clearance & riser grounding details',
      'NEC service sizing & busbar load calculation sheet',
      'Coordinated solar/BESS interconnection breaker layout',
    ],
    inputs: [
      'Clear photos of existing MSP, deadfront & labels',
      'Service feed type (overhead/underground) & utility specs',
      'Proposed upgraded panel rating & solar breaker size',
    ],
  },
  {
    srNo: 22,
    num: '22',
    slug: 'skus',
    title: 'SKUs',
    category: 'Site & Documentation',
    description:
      'In solar engineering, hardware supply, and design outsourcing, SKUs (Stock Keeping Units) are unique alphanumeric codes assigned to individual solar equipment models—or, in a service business, standardized design packages—so teams can accurately track hardware specs, CAD blocks, and pricing.',
    deliverables: [
      'Structured SKU naming convention for hardware & design scopes',
      'Standardized CAD block & equipment spec library mapping',
      'BOM & package reference tables aligned with procurement',
      'Versioned catalog sheet for quoting & drafting consistency',
    ],
    inputs: [
      'Current equipment manufacturer & part number list',
      'Existing pricing tiers or standardized service scopes',
      'Preferred ERP / spreadsheet / CAD block naming format',
    ],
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
      'Project overview for the 24.000 kW DC / 23.000 kW AC roof-mount PV and battery system, featuring system specs, governing codes, sheet index, plot plan, satellite view, and vicinity map.',
    includes: [
      'System specs: 60 modules, 2× Powerwall 3 (27.0 kWh) & Gateway 3',
      'Utility (APS), AHJ (City of Phoenix) & roof access notes',
      'Adopted 2018 IBC/IFC/IRC & 2017 NEC governing codes',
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
      'Roof-mount site layout detailing 36" and 18" fire setbacks, roof plane sections, system legend, bill of materials, string counts, and module/array weight load calculations.',
    includes: [
      '36" & 18" fire pathways, setbacks & roof obstructions',
      'Bill of materials (60 modules, 94 hooks, 28 rails & RSDs)',
      'Roof sections #01–#03 (slopes, azimuths & truss spacing)',
      'String schedule & array weight load calcs (2.38 PSF)',
    ],
    image: {
      src: '/src/assets/permit-sheets/site-plan.webp',
      alt: 'Sheet PV 1.0 Site Plan showing fire setbacks, roof layout, bill of materials, system legend, string schedule, and load calculations',
    },
  },
  {
    id: 'structural-details',
    code: 'S 1.1',
    title: 'Mount Detail',
    category: 'Structural',
    purpose:
      'Attachment side view and enlarged mounting detail featuring K2 CrossRail 44-X, K2 Universal Standard Hooks, clamps, lag screw truss embedment, and structural design notes.',
    includes: [
      'Attachment side view & enlarged rail/clamp detail',
      'K2 CrossRail 44-X & Universal Standard Hook callouts',
      'Min. (2) 5/16" × 3" lag screws into 2"×4" truss @ 24" O.C.',
      'Design loads: 115 mph wind, exposure B & 2.38 PSF added',
    ],
    image: {
      src: '/src/assets/permit-sheets/structural-details.webp',
      alt: 'Sheet S 1.1 Mount Detail showing attachment side view, enlarged clamp and rail detail, and general structural notes',
    },
  },
  {
    id: 'equipment-elevation',
    code: 'S 1.2',
    title: 'Equipment Elevation',
    category: 'Structural',
    purpose:
      'Exterior and interior wall elevations detailing mounting heights, working clearances, 36" gas vent separation, heat detector placement, and minimum 4" spacing between equipment.',
    includes: [
      'South-West exterior wall (RSD, SES, disconnect & meter)',
      'North-East garage wall (2× Powerwall 3, combiner & Gateway 3)',
      '36" minimum gas vent clearance & dead-space callouts',
      '48"–75" / 36"–60" mounting heights & 4" equipment spacing',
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
      'Building footprint and floor-plan layout pinpointing the exact wall locations for exterior service gear, rapid shutdown switch, garage battery wall, and backup load panel.',
    includes: [
      'Street frontage & garage door orientation',
      'Exterior RSD, underground SES, disconnect & by-pass meter',
      'Interior garage wall dual Powerwall 3 & AC combiner layout',
      'Tesla Backup Gateway 3 & existing backup load panel',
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
      'Complete electrical single-line schematic linking all 7 PV strings, 21 MCI-2 rapid shutdown devices, dual Tesla Powerwall 3 units, AC combiner, Gateway 3, disconnect, and 200A service.',
    includes: [
      'Operating (Vmp) & cold-temp max (Voc) string calculations',
      'Dual Tesla Powerwall 3 (11.5 kW each) & Gateway 3 wiring',
      'Exterior 125A combiner, by-pass meter & 200A disconnect',
      '96A continuous output & 22K/10K series-rating notes',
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
      'Detailed three-line electrical diagram showing phase, neutral, and equipment grounding conductors across all 7 PV strings, NEMA 3R junction boxes, Powerwall 3 units, and service.',
    includes: [
      'Full phase, neutral & grounding conductor paths',
      '7 string home-runs routed via NEMA 3R junction boxes',
      'Backup Gateway 3 neutral/ground & grounding electrode',
      'OCPD breaker ratings, disconnects & bi-directional meter',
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
      'Equipment electrical ratings and full conductor sizing schedule covering rooftop ASHRAE temperature derating, conduit fill, ampacity, OCPD ratings, and grounding conductors.',
    includes: [
      'Powerwall 3, Panasonic 400W STC & MCI-2 RSD tables',
      'ASHRAE ambient temp (-1°C to 43°C) & roof derating',
      'Wire tags 1–4: gauge, insulation type & conduit fill',
      'Max circuit current (Isc × 1.25) & equipment ground sizes',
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
      'Required NEC warning decals, rapid shutdown signage, DC system info plaque, backfeed notices, and utility disconnect labels paired with labeling compliance notes.',
    includes: [
      '2017 NEC & 2018 IFC labeling requirements & notes',
      'Rapid shutdown switch & PV warning decals (RS, TX, TY)',
      'DC system info plaque (Voc, Vmp, Imp & Isc values)',
      'Backfeed breaker (96A / 240V), disconnect & meter labels',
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
      'Dimensioned 6" × 6" permanent multiple-sources-of-power site directory placard mapping roof arrays, Powerwall 3 units, Gateway 3, disconnects, meter, and rapid shutdown switch.',
    includes: [
      '6" × 6" scaled caution site directory layout',
      'Multiple-sources-of-power header & danger notice',
      'PV arrays, garage battery wall & exterior gear map',
      'North arrow & site address identification border',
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
      'Consolidated 2017 National Electrical Code reference sheet summarizing key installation, grounding, disconnecting, rapid shutdown, signage, and interconnection provisions.',
    includes: [
      'NEC 110, 240, 250 & 310 termination, OCPD & grounding',
      'NEC 422 & 690 disconnecting, conduit & PV marking rules',
      'NEC 705 interconnected power source & 120% bus rule',
      'NEC Tables 250.66 & 310.15(B)(16) ampacity summaries',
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
      'Compiled manufacturer technical datasheets for the Panasonic EverVolt 410HK/400HK solar modules, Tesla Powerwall 3, Solar Shutdown Device (MCI-2), and Backup Gateway 3.',
    includes: [
      'Panasonic EverVolt 410HK/400HK electrical & warranty data',
      'Tesla Powerwall 3 technical, solar & compliance specs',
      'Tesla MCI-2 / High Current shutdown device ratings',
      'Backup Gateway 3 performance, dimensions & UL listings',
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
      'K2 Systems racking technical sheets detailing CrossRail 44-X aluminum rail properties and span tables alongside the Universal Standard Hook 9" base with K2 EverSeal.',
    includes: [
      'K2 CrossRail 44-X part numbers & mechanical properties',
      'Sectional properties (Sx, Sy) & wind/snow span table',
      'Universal Standard Hook 9" base component breakdown',
      'Tile roof attachment dimensions & UL 2703 compliance',
    ],
    image: {
      src: '/src/assets/permit-sheets/racking-spec-sheet.webp',
      alt: 'Sheet DS+ 2 Racking Spec Sheet compiling K2 CrossRail 44-X and Universal Standard Hook technical datasheets',
    },
  },
  {
    id: 'pv-array-layout',
    code: 'PV 1.1',
    title: 'String Layout',
    category: 'Layout',
    purpose:
      'Color-coded PV string layout mapping all 7 DC strings across Roof #01, Roof #02, and Roof #03 planes with module counts and string-to-string routing.',
    includes: [
      'String #1 (8), #2 (10), #3–#6 (9 each) & #7 (6 modules)',
      'Total of 60 PV modules grouped by color legend',
      'Roof plane orientation markers (ROOF #01–#03)',
      'Inter-module jumper & string home-run paths',
    ],
    image: {
      src: '/src/assets/permit-sheets/pv-array-layout.webp',
      alt: 'Sheet PV 1.1 String Layout displaying color-coded DC string routing across three roof planes',
    },
  },
];

export const BLUEPRINT_RESIDENTIAL_2_SHEETS: BlueprintSheet[] = [
  {
    id: 'res2-cover-sheet',
    code: 'PV 0.0',
    title: 'Cover Sheet',
    category: 'General',
    purpose:
      'Project overview for the 13.600 kW DC / 11.500 kW AC roof-mount PV and battery system, featuring system specs, governing codes, sheet index, plot plan, satellite view, and vicinity map.',
    includes: [
      'System specs: 34 modules, 1× Powerwall 3 (13.5 kWh) & Backup Switch',
      'Utility (APS), AHJ (City of Phoenix) & SES upgrade note',
      'Adopted 2018 IBC/IFC/IRC & 2017 NEC governing codes',
      'Sheet index, dimensioned plot plan, satellite & vicinity maps',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/cover-sheet.webp',
      alt: 'Sheet PV 0.0 Cover Sheet showing 13.6 kW DC PV system specs, governing codes, sheet index, plot plan, satellite view, and vicinity map',
    },
  },
  {
    id: 'res2-site-plan',
    code: 'PV 1.0',
    title: 'Site Plan',
    category: 'Site',
    purpose:
      'Roof-mount site layout detailing 36" and 18" fire setbacks on asphalt shingles, roof plane sections, system legend, 5-string schedule, and array weight load calculations.',
    includes: [
      '36" & 18" fire setbacks, pathways & roof obstructions',
      'Roof sections #01–#03 (20° slope, azimuths & 2"×4" @ 24" O.C.)',
      'System legend with SES, RSD, disconnects & bi-directional meter',
      'String schedule (Strings #01–#05) & load calcs (2.38 PSF)',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/site-plan.webp',
      alt: 'Sheet PV 1.0 Site Plan showing roof layout, fire setbacks, system legend, string schedule, and array weight load calculations',
    },
  },
  {
    id: 'res2-mount-detail',
    code: 'S 1.1',
    title: 'Mount Detail',
    category: 'Structural',
    purpose:
      'Asphalt shingle attachment side view, enlarged racking detail, general structural notes, and project bill of materials specifying K2 CrossRail 44-X and Splice Foot XL hardware.',
    includes: [
      'Bill of materials (34 modules, 54 Splice Foot XL & 16 rails)',
      'K2 EverSeal flashing & M5×60 lag screw embedment detail',
      'K2 CrossRail 44-X rail, end/mid clamps & 2"×4" truss @ 24" O.C.',
      'Design loads: 115 mph wind, exposure B & 2.38 PSF added',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/mount-detail.webp',
      alt: 'Sheet S 1.1 Mount Detail showing asphalt shingle attachment side view, enlarged K2 Splice Foot XL detail, structural notes, and bill of materials',
    },
  },
  {
    id: 'res2-equipment-elevation',
    code: 'S 1.2',
    title: 'Equipment Elevation',
    category: 'Structural',
    purpose:
      'North exterior wall elevation detailing mounting heights, working clearances, minimum 4" spacing between electrical gear, window clearances, and Tesla Powerwall 3 placement.',
    includes: [
      'Rapid shutdown switch, underground SES & utility disconnect',
      'DER-side disconnect & bi-directional meter mounting heights',
      '48"–75" / 36"–60" NEC clearances & 4" minimum spacing',
      'Exterior Tesla Powerwall 3 inverter/battery wall location',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/equipment-elevation.webp',
      alt: 'Sheet S 1.2 Equipment Elevation showing North exterior wall service equipment, disconnects, meter, and Tesla Powerwall 3 heights',
    },
  },
  {
    id: 'res2-sld',
    code: 'E 1.1',
    title: 'Single-Line Diagram',
    category: 'Electrical',
    purpose:
      'Complete electrical single-line schematic linking all 5 PV strings, 13 MCI-2 RSDs, Tesla Powerwall 3, disconnects, bi-directional meter, Backup Switch, 200A SES, and wire tag schedule.',
    includes: [
      '5 DC strings with Vmp & cold-temp max Voc calculations',
      'Powerwall 3 (11.5 kW), 60A disconnects & bi-directional meter',
      'Inverter, Panasonic 400W, MCI-2 & ASHRAE derating tables',
      'Wire tags 1–3: PV wire, THWN-2 conduit fill & ground sizing',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/sld.webp',
      alt: 'Sheet E 1.1 Single-Line Diagram detailing 5 PV strings, Powerwall 3, Backup Switch, electrical calculations, and wire tag schedule',
    },
  },
  {
    id: 'res2-three-line-diagram',
    code: 'E 1.2',
    title: '3-Line Diagram',
    category: 'Electrical',
    purpose:
      'Detailed three-line electrical diagram showing phase, neutral, and grounding conductors, grounding electrode and cold-water bond, plus equipment rating and wire sizing tables.',
    includes: [
      'Full phase, neutral & equipment grounding conductor paths',
      'Grounding electrode (#6 AWG bare copper) & cold-water bond',
      'NEMA 3R junction box, Backup Switch & 200A service upgrade',
      'Integrated Wire Tags 1–3 ampacity, OCPD & ground schedule',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/three-line-diagram.webp',
      alt: 'Sheet E 1.2 3-Line Diagram illustrating phase, neutral, and grounding conductors, cold-water bond, and wire calculation table',
    },
  },
  {
    id: 'res2-warning-labels',
    code: 'E 1.3',
    title: 'Warning Labels',
    category: 'Safety',
    purpose:
      'Required NEC warning decals, rapid shutdown signage, DC system info plaque, backfeed notices, and disconnect labels calibrated for the 240V / 48A Powerwall 3 system.',
    includes: [
      'Backfeed breaker decals (A & D: 240 Volts, 48 Amps)',
      'Rapid shutdown switch & PV hazard warnings (C, RS, TX & TY)',
      'DC system info plaque (Voc 466.61V, Vmp 372.6V, Isc 10.40A)',
      'Utility disconnect, meter & DER-side disconnect labels (E, E2, F & O)',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/warning-labels.webp',
      alt: 'Sheet E 1.3 Warning Labels displaying NEC rapid shutdown, backfeed, disconnect, meter, and DC info plaques',
    },
  },
  {
    id: 'res2-placard',
    code: 'E 1.4',
    title: 'Placard',
    category: 'Safety',
    purpose:
      'Dimensioned 6" × 6" permanent multiple-sources-of-power site directory placard mapping all roof arrays, Tesla Powerwall 3, disconnects, meter, SES, and rapid shutdown switch.',
    includes: [
      '6" × 6" scaled caution site directory layout',
      'Multiple-sources-of-power notice & danger header',
      'Callouts for PV arrays, RSD, SES, meter & both disconnects',
      'North arrow & exterior Tesla Powerwall 3 location marker',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/placard.webp',
      alt: 'Sheet E 1.4 Placard showing a dimensioned 6 by 6 inch caution multiple sources of power site directory',
    },
  },
  {
    id: 'res2-nec-notes',
    code: 'E 1.5',
    title: 'National Electrical Code',
    category: 'Code',
    purpose:
      'Consolidated 2017 National Electrical Code reference sheet covering installation, grounding, rapid shutdown, disconnecting means, signage, and utility interconnection articles.',
    includes: [
      'NEC 110, 240, 250 & 310 termination, OCPD & grounding rules',
      'NEC 422 & 690 disconnecting, conduit & PV marking notes',
      'NEC 705 interconnected power source & 120% busbar rule',
      'NEC Tables 250.66 & 310.15(B)(16) ampacity summaries',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/nec-notes.webp',
      alt: 'Sheet E 1.5 National Electrical Code reference sheet summarizing 2017 NEC Articles 110 through 705',
    },
  },
  {
    id: 'res2-module-map',
    code: 'E 1.6',
    title: 'Module Map',
    category: 'Layout',
    purpose:
      'Roof-plane string map illustrating all 5 DC strings across Roof #01, Roof #02, and Roof #03 with module numbering and inter-module home-run jumper routing.',
    includes: [
      'Roof #01 (17 modules): Strings #1 (9) & #2 (8)',
      'Roof #02 (4 modules): String #3 (4 modules)',
      'Roof #03 (13 modules): Strings #4 (7) & #5 (6)',
      'Total of 34 modules with dashed DC routing paths',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/module-map.webp',
      alt: 'Sheet E 1.6 Module Map showing 5 DC strings routed across three roof planes totaling 34 solar modules',
    },
  },
  {
    id: 'res2-pv-module-spec',
    code: 'DS+ 1',
    title: 'PV Module Spec Sheet',
    category: 'Specification',
    purpose:
      'Manufacturer datasheet for the Panasonic EverVolt 410HK/400HK black series solar modules detailing electrical ratings, mechanical dimensions, irradiance curves, and warranties.',
    includes: [
      'EVPV400HK electrical specs (400W, Voc 48.8V, Isc 10.40A)',
      '21.6% module efficiency & -0.26%/°C temp coefficient',
      'Dimensions (71.7" × 40.0" × 1.2"), load ratings & UL listings',
      '25-year AllGuard / TripleGuard performance & warranty data',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/pv-module-spec.webp',
      alt: 'Sheet DS+ 1 PV Module Spec Sheet featuring the Panasonic EverVolt 410HK/400HK manufacturer datasheet',
    },
  },
  {
    id: 'res2-powerwall-overview',
    code: 'DS+ 2',
    title: 'Powerwall 3 Overview',
    category: 'Specification',
    purpose:
      'Tesla Powerwall 3 datasheet overview and system technical specifications covering integrated inverter output, 13.5 kWh LFP battery capacity, islanding, and protections.',
    includes: [
      'Model 1707000-xx-y: 13.5 kWh nominal battery capacity',
      'Selectable output ratings up to 11.5 kW AC / 48A continuous',
      '185 LRA load start, 97.5% CEC efficiency & revenue metering',
      'Integrated AFCI, IMI, RSD support & 10-year warranty',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/powerwall-overview.webp',
      alt: 'Sheet DS+ 2 Powerwall 3 Overview showing product overview and system technical specifications',
    },
  },
  {
    id: 'res2-powerwall-specs',
    code: 'DS+ 3',
    title: 'Powerwall 3 Specs',
    category: 'Specification',
    purpose:
      'Detailed solar input, environmental, compliance, and mechanical datasheet sheets for Tesla Powerwall 3 including MPPT limits, enclosure ratings, and unit dimensions.',
    includes: [
      '20 kW max solar STC input, 600V DC & 6 integrated MPPTs',
      'NEMA 3R outdoor/indoor enclosure (-20°C to 50°C rating)',
      'UL 1741, UL 9540 / 9540A & IEEE 1547 compliance listings',
      'Wall/floor mount dimensions (1105 × 609 × 193 mm, 291.2 lb)',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/powerwall-specs.webp',
      alt: 'Sheet DS+ 3 Powerwall 3 Specs covering solar technical, environmental, compliance, and mechanical specifications',
    },
  },
  {
    id: 'res2-rsd-backup-switch',
    code: 'DS+ 4',
    title: 'RSD & Backup Switch Specs',
    category: 'Specification',
    purpose:
      'Combined technical datasheets for the Tesla Solar Shutdown Device (MCI-1 / MCI-2) rapid shutdown module and the Tesla Backup Switch grid-isolation meter collar.',
    includes: [
      'MCI-2 ratings: 13A Imp, 17A Isc, 1000V DC max & NEMA 4X',
      'UL 1741 PVRSE / 3741 compliance & MC4 plug-in connections',
      'Backup Switch (1624171-xx-y): 200A, 22 kA SCCR & NEMA 3R',
      'ANSI Type 2S meter socket fit, dimensions & 10-yr warranty',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/rsd-backup-switch.webp',
      alt: 'Sheet DS+ 4 RSD and Backup Switch Specs compiling Tesla Solar Shutdown Device MCI-2 and Backup Switch datasheets',
    },
  },
  {
    id: 'res2-crossrail-spec',
    code: 'DS+ 5',
    title: 'CrossRail 44-X Spec Sheet',
    category: 'Specification',
    purpose:
      'K2 Systems CrossRail 44-X racking rail datasheet listing part numbers, 6000-series aluminum mechanical properties, sectional properties, and wind/snow span table.',
    includes: [
      'Mill & dark rail part numbers (166", 172", 180" & 185")',
      '6000-series aluminum, 37.7 ksi tensile & 0.47 lbs/ft weight',
      'Sectional properties (Sx, Sy & cross-sectional area)',
      'Allowable rail span chart across snow & wind speed bands',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/crossrail-spec.webp',
      alt: 'Sheet DS+ 5 CrossRail 44-X Spec Sheet showing part numbers, mechanical properties, and wind/snow span table',
    },
  },
  {
    id: 'res2-splice-foot-spec',
    code: 'DS+ 6',
    title: 'Splice Foot XL Spec Sheet',
    category: 'Specification',
    purpose:
      'Technical data sheet and dimensional drawings for the K2 Splice Foot XL roof attachment kit including EverSeal butyl flashing, M5×60 lag screws, and UL 2703 compliance.',
    includes: [
      'Part 4000162 kit: Splice Foot XL, EverSeal & T-bolt set',
      'Composition shingle, EPDM, TPO & asphalt roof compatibility',
      'Self-sealing M5×60 lag screws & CrossRail 44-X/48-X fit',
      'Detailed millimeter/inch fastener & rail slot dimensions',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/splice-foot-spec.webp',
      alt: 'Sheet DS+ 6 Splice Foot XL Spec Sheet featuring component table, compatibility data, and dimensioned drawings',
    },
  },
  {
    id: 'res2-racking-overview',
    code: 'DS+ 7',
    title: 'Racking System Overview',
    category: 'Specification',
    purpose:
      'K2 Systems CrossRail and Splice Foot assembly overview detailing rafter vs. deck attachment methods, torque specs, EverSeal flashing, and numbered racking hardware guide.',
    includes: [
      'Rafter-attached (2 screws) vs. deck-attached (4 screws)',
      'Pre-installed K2 EverSeal butyl flashing (TAS 100(A) tested)',
      'Single- and dual-rail mounting with 25.8 ft-lbs (35 Nm) torque',
      'Exploded callout guide: clamps, connectors, lugs & wire clips',
    ],
    image: {
      src: '/src/assets/permit-sheets-res-2/racking-overview.webp',
      alt: 'Sheet DS+ 7 Racking System Overview illustrating K2 CrossRail and Splice Foot assembly, torque specs, and hardware kit guide',
    },
  },
];

export interface PermitSetTab {
  id: 'residential' | 'residential-2' | 'commercial' | 'industrial';
  label: string;
  subtitle: string;
  sheets: BlueprintSheet[];
  placeholderSummary?: string;
  placeholderHeadline?: string;
  placeholderItems?: string[];
  placeholderCta?: string;
}

export const PERMIT_SET_TABS: PermitSetTab[] = [
  {
    id: 'residential',
    label: 'Residential',
    subtitle: '24.0 kW DC · 14 Sheets',
    sheets: BLUEPRINT_SHEETS,
  },
  {
    id: 'residential-2',
    label: 'Residential II',
    subtitle: '13.6 kW DC · 17 Sheets',
    sheets: BLUEPRINT_RESIDENTIAL_2_SHEETS,
  },
  {
    id: 'commercial',
    label: 'Commercial',
    subtitle: 'Sample On Request',
    sheets: [],
    placeholderHeadline: 'Commercial PV Permit-Set Sample',
    placeholderSummary:
      'Our commercial permit packages cover flat-roof, pitched-roof, and carport solar projects with multi-inverter coordination, utility interconnection details, and code-compliant signage. Request a redacted sample set tailored to your project type.',
    placeholderItems: [
      'Ballasted, attached & carport structural framing details',
      'Three-phase string / central inverter SLDs & 3-line diagrams',
      'Switchgear, transformer, metering & interconnection layouts',
      'NEC 690/705 labeling schedules, wire calcs & equipment specs',
    ],
    placeholderCta: 'Request Commercial Sample',
  },
  {
    id: 'industrial',
    label: 'Industrial',
    subtitle: 'Sample On Request',
    sheets: [],
    placeholderHeadline: 'Industrial & Utility-Scale Permit-Set Sample',
    placeholderSummary:
      'Industrial and ground-mount drawing sets address larger DC/AC plants, medium-voltage collection, civil layout, and utility review milestones. Share your project requirements to receive a relevant redacted engineering sample.',
    placeholderItems: [
      'Ground-mount / tracker block layouts & civil grading notes',
      'Medium-voltage collection, combiner & substation SLDs',
      'Foundation, trenching, fencing & equipment pad details',
      'Utility interconnection packages, protection & closeout sets',
    ],
    placeholderCta: 'Request Industrial Sample',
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
  owner: 'Customer' | 'Epic Solar Era' | 'Shared';
  description: string;
  branchNote?: string;
  icon:
    | 'inbox'
    | 'search'
    | 'pen'
    | 'shield-check'
    | 'eye'
    | 'refresh'
    | 'stamp'
    | 'check-circle';
  image: MediaAsset;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    num: '01',
    title: 'Job Intake',
    owner: 'Customer',
    description:
      'A new permit plan set job is submitted from your CRM or portal and assigned to our team.',
    icon: 'inbox',
    image: IMAGES.introInfrastructure,
  },
  {
    step: 2,
    num: '02',
    title: 'Input Review',
    owner: 'Shared',
    description:
      'We verify all site photos, panel data, and roof specs for completeness before design begins.',
    branchNote: 'Incomplete? → Quick client query',
    icon: 'search',
    image: IMAGES.serviceRoofReports,
  },
  {
    step: 3,
    num: '03',
    title: 'Design & Self-Review',
    owner: 'Epic Solar Era',
    description:
      'An assigned engineer drafts the plan set, resolves layout conflicts, and completes a self-review.',
    branchNote: 'Conflict? → Clarify with client',
    icon: 'pen',
    image: IMAGES.serviceCadDrafting,
  },
  {
    step: 4,
    num: '04',
    title: 'Quality Control (QC)',
    owner: 'Epic Solar Era',
    description:
      'A dedicated QC reviewer checks accuracy, code compliance, and completeness across every sheet.',
    branchNote: 'Not approved? → Back to design',
    icon: 'shield-check',
    image: IMAGES.servicePeStamping,
  },
  {
    step: 5,
    num: '05',
    title: 'Delivery Review',
    owner: 'Customer',
    description:
      'QC-approved drawings are delivered to your team for review prior to permitting submission.',
    icon: 'eye',
    image: IMAGES.servicePermitSets,
  },
  {
    step: 6,
    num: '06',
    title: 'Revisions & Resubmission',
    owner: 'Epic Solar Era',
    description:
      'If edits or plan changes are requested, we update the drawings and resubmit promptly.',
    branchNote: 'No changes? → Proceed to stamping',
    icon: 'refresh',
    image: IMAGES.residentialRooftop,
  },
  {
    step: 7,
    num: '07',
    title: 'PE Stamping',
    owner: 'Epic Solar Era',
    description:
      'When required by the AHJ, we coordinate structural or electrical engineering stamps before filing.',
    branchNote: 'Not required? → Ready to submit',
    icon: 'stamp',
    image: IMAGES.architecturalPv,
  },
  {
    step: 8,
    num: '08',
    title: 'Submission & Closeout',
    owner: 'Shared',
    description:
      'Submit plans to the AHJ or utility. If review comments arise, we revise until approved and closed.',
    branchNote: 'Approved → Job closed in CRM',
    icon: 'check-circle',
    image: IMAGES.commercialArray,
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
  'Proposal',
  'Planset Design',
  'As Builts',
  'Permit Designs',
  'Ballast & Ground Mount Designs',
  'Engineering Stamps',
  'Load Calc',
  'SolarAPP+ Submissions',
  'NEM (Net Energy Metering) Applications',
  'Interconnection Applications',
  'Commercial Solar Permit Designs',
  'Permit Revisions & AHJ Corrections',
  'Site Survey',
  'Commercial Solar Microgrid',
  'Battery Energy Storage System (BESS)',
  'SGIP',
  'C&I (Commercial & Industrial) Solar',
  'Utility-scale Solar',
  'Fire & Code Compliance',
  'O&M & Utility Drafting',
  'MPU Designs',
  'SKUs',
  'Multiple Services',
] as const;

export const CONTACT_INFO = {
  email: 'engineering@epicsolarera.com',
  hours: 'Mon – Fri, 8:00 AM – 6:00 PM EST',
  coverage: 'Confirm jurisdictional coverage per project',
};
