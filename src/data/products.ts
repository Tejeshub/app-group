export interface TechnicalSpec {
  label: string;
  value: string;
  group?: 'Fluidics & Pressure' | 'Detection & Optics' | 'Injection & Autosampling' | 'System & Control';
}

export interface TechnicalFeature {
  index: string;
  title: string;
  description: string;
  originX: number; // Percentage coordinate on product image (0-100)
  originY: number;
  side: 'left' | 'right';
}

export interface Product {
  id: string;
  slug: string;
  modelCode: string;
  name: string;
  category: string;
  categorySlug: 'analytical-hplc' | 'preparative-chromatography' | 'flash-purification';
  manufacturer?: string;
  countryOfOrigin?: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  galleryImages?: string[];
  specs: TechnicalSpec[];
  modules: string[];
  features?: TechnicalFeature[];
  applications?: string[];
  featured?: boolean;
}

export const PRODUCTS_CATALOGUE: Product[] = [
  {
    id: 'analytical-hplc-system',
    slug: 'analytical-hplc-high-pressure-system-60mpa',
    modelCode: 'SYS-60MPA-H',
    name: 'Analytical HPLC High-Pressure System (60 MPa)',
    category: 'Analytical Chromatography',
    categorySlug: 'analytical-hplc',
    manufacturer: 'ECOM spol. s r.o.',
    countryOfOrigin: 'Czech Republic',
    tagline: 'Precision 600 bar fluidics with automated Peltier-stabilized injection',
    shortDescription:
      'High-performance liquid chromatography platform engineered for exacting analytical separations up to 60 MPa (8702 psi).',
    fullDescription:
      'Highly effective HPLC system with UV-VIS / UV-VIS PDA detector, a column oven with heating and cooling, an analytical pump, a gradient box with degasser, and an AS96 autosampler with or without heating and cooling. Rated to 60 MPa (8702 psi / 600 bar) for high-resolution analytical separation of complex chemical and biochemical mixtures.',
    image: '/products/analytical-hplc-system.jpg',
    galleryImages: ['/products/analytical-hplc-system.jpg'],
    specs: [
      { label: 'System Type', value: 'HPLC High-Pressure Analytical', group: 'System & Control' },
      { label: 'Max Pressure', value: '600 bar (60 MPa / 8702 psi)', group: 'Fluidics & Pressure' },
      { label: 'Pump Type', value: 'Analytical gradient pump', group: 'Fluidics & Pressure' },
      { label: 'Flow Rate Range', value: '0.01 to 10 mL/min', group: 'Fluidics & Pressure' },
      { label: 'Detector Options', value: 'UV-VIS or UV-VIS PDA (ECDA2801 / ECD2800)', group: 'Detection & Optics' },
      { label: 'Autosampler Unit', value: 'AS96 (Variants with or without cooling & heating)', group: 'Injection & Autosampling' },
      { label: 'Column Oven', value: 'ECO2080L Peltier Heating and Cooling', group: 'Fluidics & Pressure' },
      { label: 'Gradient & Degasser', value: 'ECB2004B Gradient Box with Degasser', group: 'Fluidics & Pressure' },
      { label: 'Software Station', value: 'Clarity Chromatography Software', group: 'System & Control' },
    ],
    modules: [
      'ECDA2801 UV-VIS PDA DETECTOR',
      'ECD2800 Analytical UV-VIS DETECTOR',
      'ECO2080L COLUMN OVEN WITH HEATING AND COOLING',
      'ECP2010H ANALYTICAL HPLC PUMP',
      'ECB2004B GRADIENT BOX WITH DEGASSER',
      'AUTOSAMPLER AS96',
      'CLARITY CHROMATOGRAPHY SOFTWARE',
    ],
    features: [
      {
        index: '01',
        title: 'AS96 Thermostatted Autosampler',
        description: 'Automated 96-well injection compartment with integrated Peltier cooling and heating.',
        originX: 25,
        originY: 55,
        side: 'left',
      },
      {
        index: '02',
        title: 'ECO2080L Peltier Column Oven',
        description: 'Precise thermal stabilization ensuring reproducible chromatographic retention indices.',
        originX: 74,
        originY: 62,
        side: 'right',
      },
      {
        index: '03',
        title: 'ECDA2801 Photodiode Array',
        description: 'Full-spectrum UV-VIS acquisition and real-time peak purity verification.',
        originX: 74,
        originY: 82,
        side: 'right',
      },
    ],
    applications: [
      'Pharmaceutical purity testing and API stability assays',
      'Biochemical peptide and protein retention mapping',
      'Industrial chemical quality assurance and impurity quantification',
      'Environmental trace contaminant and residue profiling',
    ],
    featured: true,
  },
  {
    id: 'low-pressure-flash-system',
    slug: 'low-pressure-flash-chromatography-system',
    modelCode: 'ECS38F-FLASH',
    name: 'Low Pressure Flash Chromatography System',
    category: 'Flash Purification',
    categorySlug: 'flash-purification',
    manufacturer: 'ECOM spol. s r.o.',
    countryOfOrigin: 'Czech Republic',
    tagline: 'Touchscreen-driven modular flash system up to 300 mL/min and 750 g columns',
    shortDescription:
      'Compact flash purification workstation featuring a UV-VIS DAD detector, low-pressure gradient pump with pulsation suppression, and integrated ECF2096 fraction collector.',
    fullDescription:
      'This highly effective, compact flash system contains a UV-VIS DAD detector (TOY18DAD 800L), a flash gradient pump with pulsation suppression, and an ECF2096 fraction collector. The system can measure at four wavelengths simultaneously and scan the entire spectrum with live 3D data mapping. Solvents are delivered through a built-in ECP2303 low-pressure gradient pump with three heads (ECS38F20 two-component or ECS38F40 four-component gradient). Operated via an industrial quad-core Linux PC with a 12.1" touchscreen (1024 x 768) and QUEEN control software.',
    image: '/products/low-pressure-flash-system.png',
    galleryImages: ['/products/low-pressure-flash-system.png'],
    specs: [
      { label: 'System Type', value: 'Low pressure flash', group: 'System & Control' },
      { label: 'Flow Rate Range', value: '1 to 300 mL/min', group: 'Fluidics & Pressure' },
      { label: 'Max Pressure', value: '50 bar', group: 'Fluidics & Pressure' },
      { label: 'Gradient Architecture', value: 'Quaternary low-pressure gradient (ECP2303 3-head)', group: 'Fluidics & Pressure' },
      { label: 'Max Column Size', value: 'Cartridges up to 750 g', group: 'Fluidics & Pressure' },
      { label: 'Detector Type', value: 'UV-VIS DAD diode array (TOY18DAD 800L)', group: 'Detection & Optics' },
      { label: 'Wavelength Range', value: '200 – 800 nm (4 wavelengths simultaneously + 3D scan)', group: 'Detection & Optics' },
      { label: 'Standard Flow Cell', value: 'PFC cell with 0.3 mm optical path length', group: 'Detection & Optics' },
      { label: 'Fraction Collector', value: 'ECF2096 (Racks for 8, 21, 40, 60 mL tubes or 12 funnels)', group: 'Injection & Autosampling' },
      { label: 'Control & Hardware', value: 'Industrial 4-core PC, Linux OS, 12.1" Touchscreen (1024x768)', group: 'System & Control' },
      { label: 'Control Software', value: 'QUEEN Software with remote administration', group: 'System & Control' },
    ],
    modules: [
      'TOY18DAD 800L UV-VIS DIODE ARRAY DETECTOR',
      'ECP2303 LOW-PRESSURE GRADIENT PUMP (THREE HEADS)',
      'ECF2096 FRACTION COLLECTOR',
      '12.1" INDUSTRIAL QUAD-CORE TOUCHSCREEN CONTROLLER',
      'QUEEN AUTOMATED CONTROL SOFTWARE',
    ],
    features: [
      {
        index: '01',
        title: '12.1" Industrial Linux Controller',
        description: 'Quad-core embedded station running QUEEN software with live 3D chromatograms.',
        originX: 49,
        originY: 29,
        side: 'left',
      },
      {
        index: '02',
        title: 'ECF2096 Multi-Rack Collector',
        description: 'Flexible automated fraction collection supporting 8, 21, 40, 60 mL tubes or funnels.',
        originX: 38,
        originY: 65,
        side: 'left',
      },
      {
        index: '03',
        title: 'ECP2303 3-Head Gradient Pump',
        description: 'Specially constructed triple-head fluid path for pulsation-free delivery up to 300 mL/min.',
        originX: 54,
        originY: 82,
        side: 'right',
      },
    ],
    applications: [
      'Rapid synthetic organic reaction mixture fractionation',
      'Natural product isolation and crude extract cleanup',
      'Flash purification on silica or reverse-phase cartridges up to 750 g',
      'Preparative fraction enrichment for NMR/MS structural elucidation',
    ],
    featured: true,
  },
  {
    id: 'compact-preparative-gradient',
    slug: 'compact-preparative-gradient-chromatography-system',
    modelCode: 'ECP2050-PREP',
    name: 'Compact Preparative Gradient Chromatography System',
    category: 'Preparative Chromatography',
    categorySlug: 'preparative-chromatography',
    manufacturer: 'ECOM spol. s r.o.',
    countryOfOrigin: 'Czech Republic',
    tagline: '300 bar sapphire-plunger preparative gradient system with automatic inject valve',
    shortDescription:
      'High-performance compact preparative system containing a UV-VIS DAD detector, preparative gradient pump, automatic inject valve, and fraction collector.',
    fullDescription:
      'Highly effective compact preparative system containing a UV-VIS DAD detector, a preparative gradient pump, an automatic inject valve, and a fraction collector. The detector allows absorbance measuring at four wavelengths simultaneously or scanning through the entire 200 – 800 nm spectrum. Engineered with sapphire plungers and inert wetted materials (PEEK and 316L Stainless Steel) for high-pressure preparative runs up to 300 bar and flow rates up to 50 mL/min.',
    image: '/products/compact-preparative-gradient.jpg',
    galleryImages: ['/products/compact-preparative-gradient.jpg'],
    specs: [
      { label: 'System Architecture', value: 'Compact Preparative Gradient System', group: 'System & Control' },
      { label: 'Pump Type', value: 'Preparative Gradient Pump (ECP2050)', group: 'Fluidics & Pressure' },
      { label: 'Max Pressure', value: '300 bar', group: 'Fluidics & Pressure' },
      { label: 'Flow Range', value: 'Up to 50 mL/min (0.1 mL/min step increments)', group: 'Fluidics & Pressure' },
      { label: 'Plunger Material', value: 'Pure Sapphire', group: 'Fluidics & Pressure' },
      { label: 'Wetted Materials', value: 'PEEK, 316L Stainless Steel', group: 'Fluidics & Pressure' },
      { label: 'Detector Type', value: 'UV-VIS DAD (TOY18DAD 800L)', group: 'Detection & Optics' },
      { label: 'Wavelength Range', value: '200 – 800 nm (4 channels simultaneously + scan)', group: 'Detection & Optics' },
      { label: 'Sample Injection', value: 'Automatic Electric Inject Valve', group: 'Injection & Autosampling' },
      { label: 'Fraction Collector', value: 'ECF2096 Automated Fraction Collector', group: 'Injection & Autosampling' },
      { label: 'Control Terminal', value: 'Built-in PC and Touchscreen Interface', group: 'System & Control' },
    ],
    modules: [
      'TOY18DAD 800L DETECTOR',
      'ECF2096 FRACTION COLLECTOR',
      'AUTOMATIC INJECT VALVE',
      'SYSTEM PC INFO & EMBEDDED TOUCHSCREEN',
      'ECP2050 PREPARATIVE GRADIENT PUMP',
    ],
    features: [
      {
        index: '01',
        title: 'Automatic Inject Valve',
        description: 'Direct high-pressure sample loading without manual valve cycling.',
        originX: 38,
        originY: 79,
        side: 'left',
      },
      {
        index: '02',
        title: 'Sapphire Plunger Head (300 Bar)',
        description: 'Dual sapphire pistons in inert PEEK/SS fluidic path for preparative durability.',
        originX: 58,
        originY: 79,
        side: 'right',
      },
    ],
    applications: [
      'Target compound isolation from milligram to gram scale',
      'Peptide and oligonucleotide semi-preparative purification',
      'Impurity isolation for analytical reference standards',
      'Multi-wavelength fractionation based on real-time peak thresholds',
    ],
    featured: true,
  },
  {
    id: 'isocratic-preparative-hplc',
    slug: 'isocratic-preparative-hplc-system',
    modelCode: 'ECP2200-ISO',
    name: 'Isocratic Preparative HPLC System',
    category: 'Preparative Chromatography',
    categorySlug: 'preparative-chromatography',
    manufacturer: 'ECOM spol. s r.o.',
    countryOfOrigin: 'Czech Republic',
    tagline: 'High-yield preparative isolation with multi-wavelength DAD detection',
    shortDescription:
      'A highly effective preparative system containing a UV DAD detector, a preparative pump, a fraction collector, and a box for mobile phase bottles.',
    fullDescription:
      'A highly effective preparative system containing a UV DAD detector, a preparative pump, a fraction collector, and a box for bottles. The detector allows measuring at four wavelengths at the same time or an informative scan. Communication is through RS232 or Ethernet (LAN). An additional PC A/D converter card is not required for this system. The system contains a manual injector and ECOMAC software which includes drivers for all ECOM units.',
    image: '/products/isocratic-preparative-hplc.jpg',
    galleryImages: ['/products/isocratic-preparative-hplc.jpg'],
    specs: [
      { label: 'System Type', value: 'Isocratic HPLC Preparative', group: 'System & Control' },
      { label: 'Pump Type', value: 'Isocratic preparative pump (ECP2200)', group: 'Fluidics & Pressure' },
      { label: 'Max Pressure', value: '250 bar', group: 'Fluidics & Pressure' },
      { label: 'Autosampler / Injection', value: 'Manual Injection Valve', group: 'Injection & Autosampling' },
      { label: 'Detector Type', value: 'UV DAD (TOY18DAD H 400)', group: 'Detection & Optics' },
      { label: 'Measurement Channels', value: 'Four wavelengths simultaneously or informative scan', group: 'Detection & Optics' },
      { label: 'Communication Protocol', value: 'RS232 or Ethernet (LAN) — No extra A/D card needed', group: 'System & Control' },
      { label: 'Software Suite', value: 'ECOMAC Chromatography Software with unit drivers', group: 'System & Control' },
      { label: 'Accessories Supported', value: 'Optional wireless keyboard/mouse (EPC-0028), PC (EPC-0026), monitor (EPC-0027)', group: 'System & Control' },
    ],
    modules: [
      'TOY18DAD H 400 DETECTOR',
      'ECP2200 PREPARATIVE PUMP',
      'ECV2010 FRACTION COLLECTOR',
      'ECB2006 BOX FOR MOBILE PHASE BOTTLES',
      'ECOMAC CHROMATOGRAPHY SOFTWARE',
    ],
    features: [
      {
        index: '01',
        title: 'ECP2200 High-Volume Pump',
        description: 'Preparative pumping unit rated for continuous duty at 250 bar.',
        originX: 42,
        originY: 36,
        side: 'left',
      },
      {
        index: '02',
        title: 'TOY18DAD Multi-Channel Optics',
        description: 'Four simultaneous measurement wavelengths with real-time spectrum scanning.',
        originX: 62,
        originY: 62,
        side: 'right',
      },
    ],
    applications: [
      'Routine preparative batch isolation of synthetic intermediates',
      'Cost-effective fractionation without complex gradient programming',
      'High-throughput purification where isocratic conditions suffice',
      'Educational and industrial training on preparative chromatography',
    ],
    featured: true,
  },
];

export interface ProductCategory {
  slug: string;
  name: string;
  description: string;
  count: number;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'all',
    name: 'All Equipment',
    description: 'Complete range of verified analytical and preparative chromatography systems.',
    count: PRODUCTS_CATALOGUE.length,
  },
  {
    slug: 'analytical-hplc',
    name: 'Analytical Chromatography',
    description: 'High-pressure 60 MPa analytical systems with autosamplers and multi-wavelength detectors.',
    count: PRODUCTS_CATALOGUE.filter((p) => p.categorySlug === 'analytical-hplc').length,
  },
  {
    slug: 'preparative-chromatography',
    name: 'Preparative Chromatography',
    description: 'High-throughput preparative gradient and isocratic systems with automated fraction collectors.',
    count: PRODUCTS_CATALOGUE.filter((p) => p.categorySlug === 'preparative-chromatography').length,
  },
  {
    slug: 'flash-purification',
    name: 'Flash Purification',
    description: 'Touchscreen workstations and low-pressure gradient systems for rapid compound isolation.',
    count: PRODUCTS_CATALOGUE.filter((p) => p.categorySlug === 'flash-purification').length,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS_CATALOGUE.find((p) => p.slug === slug || p.id === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 2): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return [];

  const sameCategory = PRODUCTS_CATALOGUE.filter(
    (p) => p.slug !== current.slug && p.categorySlug === current.categorySlug
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const otherProducts = PRODUCTS_CATALOGUE.filter(
    (p) => p.slug !== current.slug && p.categorySlug !== current.categorySlug
  );

  return [...sameCategory, ...otherProducts].slice(0, limit);
}
