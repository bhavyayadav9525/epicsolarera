export interface MediaAsset {
  src: string;
  alt: string;
}

export const IMAGES: Record<string, MediaAsset> = {
  residentialRooftop: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCt9ago_UYMli6GaTMDG_woLiFMCbaVrR0AbzxG40nV3VmxlL_Z-zr9XlAjPWqOWK-BF3FTbjoJt-sXC5x5eyIyAGELumOJr4FmiXoTA6gJ2YUXbRPpyxE5IXfHUwOe8WoeS43AiUje4Awg_QS1cniMu7lqj4tHVhCOP3iK5uJ3w_yNsXPs6VZDaZbyeLAcadDG5VcfsDtwuafla66pWLJGPrsEAHYt_REIi_48TzygZIgy-hRmUkszXFeEpjh5puTJYg',
    alt: 'Residential rooftop solar array on standing-seam metal roof',
  },
  cadBlueprint: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDyFnEAeTKJ0XaztnfoC8HmSAtgfwbnQbYvthMiyzquVbWgY9ljNjMAGOU0UEbdDLKoXXpS57sJzWizC_7piAse33-eRJLSLE7CjX5jOgKikT6xZm-jyvNevJiHYYYpIUT4xT1cr3CI_OCWBFQkRDu-4nBCqoVr9_CEbsowljSnQvt6gQkTQKLq1r_fr8-cJPTRDDh4QYrcur-UBHpH85wnb0Qqi5DRnJWDt5UR8NzK_F3OEvTRHHKIC2bd',
    alt: 'Photovoltaic CAD single-line diagram and engineering ruler',
  },
  architecturalPv: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB4aOCyV0sTs7tyEcIRF0nnnLeidb1MJk8MkL0IDBxynGAhiRIx_yfRNO_bdX2Bh2DOThiYHdQNf6oRU0WKq-iMJGS0ugbYvodwxn8Np57T1NPYSLbxFrjKk3jstGvG3wr3j6yg9x0GAmYTkY0pwdBZXZHipnCng6Gor9KamC6SwbakzH-TGvcpSME745IWUrpDKIL5VoyMEm90xt6Gu-KIT2nfc6LYHYErA8-ahD6FczmSCKqJbyHSPfmq31Kjzw',
    alt: 'Architectural commercial solar louver canopy',
  },
  commercialArray: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB6ooi52BbIuwUxZ4hHjBiSenJndoH0PQkhoYk2YIZbmCm0VkV_2TQAhxFZjfHrciibIGOipFcvFW2Rt4WM1F0QHkaukaDkcoU-BXevD9HSuNQDawLxfoTd99JR3o9bGmL4sNyv3qxziOnOsM4mq89bw8_bmYwJPulv0U7HmawGD9lGi7DSrnou91b7EEFlZaXgG90g9FHbxAk6iFNTjmrHsLo1UVC9jMgCpBxJK6X7qT6zuTMFKsCMgXv7KCae',
    alt: 'Commercial flat-roof photovoltaic solar array',
  },
  industrialFarm: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrArhB9HrHjEY02YB0yf1uGAv7Isb3Pi4nrKxniZ5MI2g17Mox_SMotMyREajGhfBp_QuH9jJHeOYWYj9HZ5kMjpQb5JO-xSDLk16PZS8rAqUWSzNLy5FcUEPkQAVTiGx5V3ORiAPYIy010AI9RlJLiVCEQngjDCgIbtHCaPezM7Mvc8GF0lprnVAS7f6DKOPehKktJmvBT648AVNIQrz96fXzpL4ndgxb4ostDShYXL_V6DXl9oGgNpjpOz_frA',
    alt: 'Utility-scale industrial solar farm with bifacial modules',
  },
  inverterDetail: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC3v5M03C34w-zrQa1_sxl5a3Oop2BUPl__w1QHefCJ7ciS3UynTuzFicExw6p9S_YJqn27QmBm5wLD-YF8X18VlTS3lIEJa1BSn3IWMvvL7-J1mVZXvA5btelt5f0PtJdjjHRmO4_RTNKnmw-PvjpWvVJ09f3R1-5BZxRiWnc6yx5zF8pZ5gVPaY8NGcDI132HR3cVIQyZle9bW7kUPWBDnWk-_1RPPVvQ0XxNW7BOs3qQ_laHKrPWwG1P0jYeeQZW',
    alt: 'Commercial photovoltaic combiner box and conduit installation',
  },
  introInfrastructure: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBP77wvSxp5IvlJy2Haz9nQWuPWo6QWcrF_SwjA2VoF5XAF-D5HqpiXULthKzrvFJy1jI8JJjXazJXIx8aR8VYHzmGMN3OTzDc7hePUHiv45gE31Fs09JzhEnzut51CMZPF5Vokk46tNLaOgrYJdsoM4CI9FxhiwtClwJ58cFyJLje3PWOX1wK9bsmyOvMGrEsUovdp-0Kbgllons0mnIt8U6ZbPpqLSRGQhm52Cx1mUXEWUwME3CWV9-ZWOoIFOYoJMrHD',
    alt: 'Large-scale commercial solar power installation at dawn',
  },
  servicePermitSets: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBxuciyacwCdUY6D1pDUBzo_gA95DTHYFE0lihCw8sAQ38822dq7XuSmVT0cMHkdCZkV8GVA8CvG2hfwXN8_2sHcjYR-Rz9NuYVKxuN5SlGzMFC3sEc0tWKG2_FwalRp_bnNhWd_zZM8DLVnE_zylKGcJcu-TyqMkjVancEWzeektoGmGaKAjHqv1i5bQJkbBBk6Uhf_bof8zbfZirj1KTX12dfHZ2Ifi8zosh7DCTZHDEEGJSXu9LlNXjmROk',
    alt: 'Aerial architectural view of residential and commercial rooftop solar layout',
  },
  serviceCadDrafting: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCnfatRzC5sOckeFIWW7oxnt9dkqAU43k-appNpL8yoZZJTMtY_wcQjtpmWaf4l8IATZHdvr_sgr71EXEPc6XImC0BsqLM98OwvDJ7FnvMbWhhYve2uUAYC6Um5tYVN3PMZh9I-A9E-C2HjvBpjPuBAjljmUqB16tNmkern6FoasBcDO2jkhm1OY2MplBuCIq-3brF0YaC4u100QQrTWnG7UtJSnNapvqrYDNQepqNaJNFzkBB5vsFnudzQRzlo',
    alt: 'Engineering workstation displaying 3D AutoCAD photovoltaic array modeling',
  },
  servicePeStamping: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAth4DMXtvaR6qc8Ex3RyjnKSb3A6hsvlAHTKqoeKdgHZtwSOqYk16Ykf1TLWIy9jpdGs0aCTkuCy9LWXePlJiEpjn_glB6mrvm1dnT6ZTJ2mpfbwv_FooYUwZVlmnZ_Hz0uSO3sFewXszBiSHO9M5LV_iuxqdd-joTSlIrT5IIYCaVT5FjLtPDKcHU6bgg7Q369mTyl44FKUzxkRGt5uz7XUG--SB8MhCNBBoMDg1k20TWSTarqF8BaZ8n2Wc',
    alt: 'Structural solar engineer inspecting commercial roof framing and mounting hardware',
  },
  servicePvsystModeling: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAfO-NJAjdmFbUSVCWTRCni2cuv0QLWjh7cX9TP38Tv_0RhAp4TGMz1lY5SFRmEQR4x4MTwJQjO1cz6h7VnPIdzzLknrZjkJ-n2ypGb5ndL3f7j_oCXGuzMhj8YpupI12VMm6XROhVG5VNnGl0or69opE8T0_uovoZzAeTJs7avWxLx2CG00iDmo3bdPGpS7z6x3fapu90RdJI2mhSF3j4YMC_Fhcsd1Jn3R9SAhtuER3X95i1MBSYZb516ntLg-JJ8',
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
