import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const BASE_URL = 'https://app-group.in';
const DEFAULT_IMAGE = `${BASE_URL}/fevicon.webp`;

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml({ title, description, routePath, image, extraJsonLd }) {
  const canonicalUrl = `${BASE_URL}${routePath}`;
  const ogImage = image ? (image.startsWith('http') ? image : `${BASE_URL}${image}`) : DEFAULT_IMAGE;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${ogImage}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  if (extraJsonLd && extraJsonLd.length > 0) {
    const scripts = extraJsonLd
      .map(
        ({ id, schema }) =>
          `    <script id="${id}" type="application/ld+json">${JSON.stringify(schema)}</script>`
      )
      .join('\n');
    html = html.replace('</head>', `${scripts}\n  </head>`);
  }

  const outDir = path.join(DIST_DIR, routePath.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
}

// 1. Static routes
buildRouteHtml({
  title: 'About Us | APP – BEST SERVICES ASSURED',
  description:
    'Learn about APP – BEST SERVICES ASSURED, an authorized distributor of precision chromatography instruments, analytical HPLC systems, and laboratory equipment in Mumbai, India.',
  routePath: '/about',
});

buildRouteHtml({
  title: 'Equipment Catalogue | APP – BEST SERVICES ASSURED',
  description:
    'Browse our complete catalogue of ECOM analytical HPLC systems, pumps, UV-VIS detectors, column ovens, autosamplers, software, and preparative chromatography equipment.',
  routePath: '/products',
});

buildRouteHtml({
  title: 'Contact Us | APP – BEST SERVICES ASSURED',
  description:
    'Contact APP – BEST SERVICES ASSURED in Mumbai for analytical HPLC systems, chromatography instruments, technical support, and equipment quotations.',
  routePath: '/contact',
});

// 2. Product detail routes from src/data/ecomProducts.ts
const ecomSrc = fs.readFileSync(path.resolve('src/data/ecomProducts.ts'), 'utf8');
const arrayMatch = ecomSrc.match(/export const ECOM_PRODUCTS[^=]*=\s*(\[[\s\S]*\]);?\s*$/);
if (!arrayMatch) {
  throw new Error('Could not parse ECOM_PRODUCTS from src/data/ecomProducts.ts');
}
const products = JSON.parse(arrayMatch[1]);

for (const p of products) {
  const routePath = `/products/${p.slug}`;
  const canonicalUrl = `${BASE_URL}${routePath}`;
  const desc = p.shortDescription || (p.fullDescription ? p.fullDescription.slice(0, 160) : p.name);
  const img = p.image ? (p.image.startsWith('http') ? p.image : `${BASE_URL}${p.image}`) : DEFAULT_IMAGE;

  buildRouteHtml({
    title: `${p.name} | APP – BEST SERVICES ASSURED`,
    description: desc,
    routePath,
    image: p.image,
    extraJsonLd: [
      {
        id: 'product-jsonld',
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.name,
          description: desc,
          image: img,
          url: canonicalUrl,
          ...(p.modelCode ? { sku: p.modelCode, mpn: p.modelCode } : {}),
          ...(p.category ? { category: p.category } : {}),
          brand: { '@type': 'Brand', name: 'ECOM' },
        },
      },
      {
        id: 'breadcrumb-jsonld',
        schema: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${BASE_URL}/products` },
            { '@type': 'ListItem', position: 3, name: p.name, item: canonicalUrl },
          ],
        },
      },
    ],
  });
}

console.log(`Generated static route metadata HTML for 3 static routes + ${products.length} product routes.`);
