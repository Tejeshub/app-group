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

export interface ProductDocument {
  title: string;
  url: string;
  filename: string;
  pages?: number | null;
}

export interface Product {
  id: string;
  slug: string;
  modelCode: string;
  name: string;
  category: string;
  categorySlug: string;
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
  documents?: ProductDocument[];
  sourceUrl?: string;
  canonicalUrl?: string;
  redirectNote?: string;
  featured?: boolean;
}

import { ECOM_PRODUCTS } from './ecomProducts';

export const PRODUCTS_CATALOGUE: Product[] = [...ECOM_PRODUCTS];

export interface ProductCategory {
  slug: string;
  name: string;
  description: string;
  count: number;
}

const ECOM_CATEGORY_DEFS: { slug: string; name: string; description: string }[] = [
  { slug: 'systems', name: 'SYSTEMS', description: 'Complete analytical and preparative HPLC systems.' },
  { slug: 'amino-acid-analyzer', name: 'AMINO ACID ANALYZER', description: 'Dedicated amino acid analysis instrumentation.' },
  { slug: 'pumps', name: 'PUMPS', description: 'Analytical and preparative HPLC pumps.' },
  { slug: 'gradient-boxes', name: 'GRADIENT BOXES AND ANALYTICAL BOX WITH DEGASSER', description: 'Gradient boxes and degassing modules.' },
  { slug: 'detectors-uv-vis', name: 'DETECTORS UV-VIS', description: 'UV-VIS, PDA, and variable wavelength detectors.' },
  { slug: 'refractive-index', name: 'REFRACTIVE INDEX', description: 'Analytical refractive index detectors.' },
  { slug: 'optical-cables', name: 'OPTICAL CABLES', description: 'Fiber-optic cables for optical detection.' },
  { slug: 'autosamplers', name: 'AUTOSAMPLERS', description: 'Autosamplers, fraction collectors, injection valves, and actuators.' },
  { slug: 'column-ovens', name: 'COLUMN OVENS', description: 'Peltier-controlled column ovens.' },
  { slug: 'washing-of-columns', name: 'WASHING OF COLUMNS', description: 'HPLC column washing systems.' },
  { slug: 'ecomac-software', name: 'ECOMAC SOFTWARE', description: 'ECOMAC unit control and data collection software.' },
  { slug: 'clarity', name: 'CLARITY', description: 'Clarity chromatography software modules.' },
  { slug: 'preparative-columns', name: 'PREPARATIVE COLUMNS', description: 'Compact preparative systems and columns.' },
  { slug: 'others', name: 'OTHERS', description: 'Spare parts, lamps, and other laboratory accessories.' },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'all',
    name: 'All Equipment',
    description: 'Complete range of verified analytical and preparative chromatography systems.',
    count: PRODUCTS_CATALOGUE.length,
  },
  ...ECOM_CATEGORY_DEFS.map((c) => ({
    ...c,
    count: PRODUCTS_CATALOGUE.filter((p) => p.categorySlug === c.slug).length,
  })),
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
