const BASE_URL = 'https://app-group.in';
const DEFAULT_IMAGE = `${BASE_URL}/fevicon.webp`;

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  productJsonLd?: {
    name: string;
    description: string;
    image: string;
    sku?: string;
    category?: string;
  };
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updatePageSeo({ title, description, path, image, productJsonLd }: PageSeoOptions) {
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalUrl = `${BASE_URL}${normalizedPath}`;
  const ogImage = image ? (image.startsWith('http') ? image : `${BASE_URL}${image}`) : DEFAULT_IMAGE;

  document.title = title;

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const existingProductLd = document.getElementById('product-jsonld');
  if (productJsonLd) {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: productJsonLd.name,
      description: productJsonLd.description,
      image: productJsonLd.image.startsWith('http') ? productJsonLd.image : `${BASE_URL}${productJsonLd.image}`,
      url: canonicalUrl,
      ...(productJsonLd.sku ? { sku: productJsonLd.sku, mpn: productJsonLd.sku } : {}),
      ...(productJsonLd.category ? { category: productJsonLd.category } : {}),
      brand: {
        '@type': 'Brand',
        name: 'ECOM',
      },
    };
    const script = existingProductLd || document.createElement('script');
    script.id = 'product-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(schema);
    if (!existingProductLd) {
      document.head.appendChild(script);
    }
  } else if (existingProductLd) {
    existingProductLd.remove();
  }
}
