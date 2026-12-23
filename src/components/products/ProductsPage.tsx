import React, { useState, useMemo, useEffect } from 'react';
import {
  PRODUCTS_CATALOGUE,
  PRODUCT_CATEGORIES,
  type Product,
} from '../../data/products';
import { updatePageSeo } from '../../utils/seo';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Layers,
  X,
} from 'lucide-react';

interface ProductsPageProps {
  initialCategory?: string;
  initialQuery?: string;
  onNavigate: (url: string) => void;
}

function getCardSpecs(product: Product): { label: string; value: string }[] {
  if (product.specs && product.specs.length > 0) {
    return product.specs;
  }
  const extracted: { label: string; value: string }[] = [];
  const lines = (product.fullDescription || '').split('\n');
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('|') && !line.includes('---')) {
      const cells = line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.replace(/\*\*/g, '').trim());
      if (cells.length >= 3 && cells[0] && cells[1] && !/^pcs$/i.test(cells[0])) {
        extracted.push({ label: cells[2] || `Item ${cells[0]}`, value: cells[1] });
      } else if (cells.length === 2 && cells[0] && cells[1] && !/^parameter$/i.test(cells[0])) {
        extracted.push({ label: cells[0], value: cells[1] });
      }
    } else {
      const m = line.replace(/^[-•]\s*/, '').replace(/\*\*/g, '').match(/^([A-Za-z0-9\s/\-().]{3,40}?)\s*[:–]\s+(.{2,90})$/);
      if (m && !m[1].toLowerCase().startsWith('note')) {
        extracted.push({ label: m[1].trim(), value: m[2].trim() });
      }
    }
    if (extracted.length >= 4) break;
  }

  // Fallback: extract real heading/paragraph highlights from this product's own fullDescription
  if (extracted.length === 0) {
    const blocks = (product.fullDescription || '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
    for (let i = 0; i < blocks.length && extracted.length < 4; i++) {
      const b = blocks[i];
      if (b.startsWith('### ')) {
        const next = blocks[i + 1] && !blocks[i + 1].startsWith('#') ? blocks[i + 1].replace(/\*\*/g, '').trim() : '';
        extracted.push({ label: b.slice(4).replace(/\*\*/g, '').trim(), value: next || product.category });
      } else if (!b.startsWith('|') && b.length > 20) {
        const clean = b.replace(/\*\*/g, '').replace(/^[-•]\s*/, '').trim();
        extracted.push({ label: `Overview ${extracted.length + 1}`, value: clean });
      }
    }
  }
  return extracted.slice(0, 4);
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory,
  initialQuery,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || 'all'
  );
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery || '');

  useEffect(() => {
    updatePageSeo({
      title: 'Equipment Catalogue | APP Group — Chromatography & Laboratory Systems',
      description:
        'Browse our complete catalogue of ECOM analytical HPLC systems, pumps, UV-VIS detectors, column ovens, autosamplers, software, and preparative chromatography equipment.',
      path: '/products',
    });
    window.scrollTo(0, 0);
  }, []);

  // Filter products by category and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS_CATALOGUE.filter((product) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'all' || product.categorySlug === selectedCategory;

      if (!matchesCategory) return false;

      // Search match across name, modelCode, category, manufacturer, and specs
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const inName = product.name.toLowerCase().includes(q);
      const inModel = product.modelCode.toLowerCase().includes(q);
      const inCategory = product.category.toLowerCase().includes(q);
      const inManufacturer = product.manufacturer?.toLowerCase().includes(q) || false;
      const inSpecs = product.specs.some(
        (s) => s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
      );
      const inModules = product.modules.some((m) => m.toLowerCase().includes(q));
      const inDescription = product.fullDescription.toLowerCase().includes(q);

      return inName || inModel || inCategory || inManufacturer || inSpecs || inModules || inDescription;
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.slug === selectedCategory
  );

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="pt-24 lg:pt-28 pb-24 bg-[#F7F8FA] min-h-screen">
      {/* Editorial Catalogue Header Banner */}
      <section className="border-b border-slate-200 bg-white py-12 lg:py-16">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          {/* Breadcrumb path */}
          <nav aria-label="Breadcrumbs" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-500">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#176B9A] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#102A43] font-bold">Equipment Catalogue</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#176B9A] font-semibold">
                <Layers className="w-4 h-4 text-[#176B9A]" />
                <span>Preparative HPLC systems and other equipment</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#102A43] tracking-tight leading-[1.08]">
                Scientific & Laboratory Equipment Catalogue
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed">
                Explore verified analytical HPLC stacks, preparative gradient purifications, and low-pressure flash chromatography workstations directly supplied with European manufacturing certifications.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-3 font-mono text-xs text-slate-500">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-400">Total Systems Configured:</span>
                <span className="font-bold text-[#102A43]">{PRODUCTS_CATALOGUE.length} Configurations</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-400">Primary Partner:</span>
                <span className="font-bold text-[#102A43]">ECOM spol. s r.o.</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Calibration Standard:</span>
                <span className="font-bold text-[#176B9A]">ISO Factory Verification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalogue Grid & Filter Controls */}
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 py-12">
        {/* Search Bar & Category Navigation Strip */}
        <div className="space-y-6 mb-12">
          {/* Top Filter Bar: Search Input & Category Summary */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            {/* Search Input Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by model, detector, pump, or spec..."
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#176B9A] focus:border-transparent font-sans shadow-2xs"
                aria-label="Search equipment catalogue"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Results count indicator */}
            <div className="flex items-center justify-between md:justify-end gap-3 text-xs font-mono text-slate-500">
              <span>Showing {filteredProducts.length} of {PRODUCTS_CATALOGUE.length} systems</span>
              {(selectedCategory !== 'all' || searchQuery) && (
                <button
                  onClick={clearFilters}
                  className="text-[#176B9A] hover:underline font-semibold"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Clean Category Navigation Strip (horizontal scroll on mobile, wrapped on desktop) */}
          <div className="flex overflow-x-auto sm:flex-wrap items-center gap-2 pb-1 sm:pb-0">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-2 hidden sm:inline">
              Category:
            </span>
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-150 flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#0D509B] text-white font-bold shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-[#176B9A] hover:text-[#102A43]'
                  }`}
                  aria-pressed={isActive}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-xs ${
                      isActive ? 'bg-[#176B9A] text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Description Note */}
          {activeCategoryMeta && (
            <div className="text-xs font-mono text-slate-500 bg-white/60 p-3 rounded-sm border border-slate-200/80">
              <span className="font-bold text-[#102A43]">{activeCategoryMeta.name}:</span>{' '}
              {activeCategoryMeta.description}
            </div>
          )}
        </div>

        {/* Empty Search / Filter State */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-white border border-slate-200 rounded-sm p-12 space-y-4">
            <SlidersHorizontal className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-[#102A43]">No equipment configurations match your criteria</h3>
            <p className="text-xs font-mono text-slate-500 max-w-md mx-auto">
              We couldn't find any instruments matching "{searchQuery}" in {selectedCategory}. Try resetting filters or adjusting search terms.
            </p>
            <div className="pt-2">
              <button
                onClick={clearFilters}
                className="px-5 py-2.5 rounded-sm bg-[#0D509B] text-white text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#176B9A] transition-colors"
              >
                Clear all filters
              </button>
            </div>
          </div>
        ) : (
          /* Editorial Product Catalogue Listing */
          <div className="space-y-12">
            {filteredProducts.map((product: Product) => {
              const detailUrl = `/products/${product.slug}`;

              return (
                <article
                  key={product.id}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 group"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[480px]">
                    
                    {/* Left (50%): Brand Blue Stage with Top Pill & Larger Image */}
                    <div className="lg:col-span-6 relative bg-gradient-to-br from-[#0D509B] via-[#135BA8] to-[#0B3C7A] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between h-[290px] sm:h-[320px] lg:h-full">
                      <div
                        className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white font-mono text-xs font-semibold backdrop-blur-xs">
                          {product.modelCode}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-blue-100 font-mono text-xs backdrop-blur-xs truncate max-w-[60%]">
                          {product.category}
                        </span>
                      </div>

                      <div className="relative z-10 flex-1 min-h-0 pt-4 flex items-center justify-center">
                        <div className="w-full h-full min-h-0 bg-white/95 rounded-xl p-3 sm:p-4 shadow-xl flex items-center justify-center overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="max-w-full max-h-[200px] sm:max-h-[230px] lg:max-h-[380px] w-auto h-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-103"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right (50%): Product Narrative & Specs Snapshot */}
                    <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between space-y-3 lg:space-y-4 bg-white">
                      <div className="space-y-2 min-h-0">
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          {product.category} • {product.modelCode}
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight group-hover:text-[#176B9A] transition-colors">
                          <a
                            href={detailUrl}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(detailUrl);
                            }}
                          >
                            {product.name}
                          </a>
                        </h2>

                        <p className="text-xs font-mono text-slate-500 font-medium">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="font-['Inter',sans-serif] text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {product.shortDescription}
                      </p>

                      {/* 2-Column Mini Spec / Unit Cards */}
                      {getCardSpecs(product).length > 0 && (
                        <div className="pt-1 space-y-2">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                            Engineering Specifications &amp; System Units
                          </div>
                          <dl className="grid grid-cols-2 gap-2 lg:gap-2.5">
                            {getCardSpecs(product).slice(0, 4).map((spec, sIdx) => (
                              <div
                                key={sIdx}
                                className="p-2 sm:p-2.5 lg:p-3 rounded-lg bg-[#F7F9FC] border border-slate-200/80"
                              >
                                <dt className="text-[9px] lg:text-[10px] font-mono text-slate-400 uppercase tracking-wide truncate">
                                  {spec.label}
                                </dt>
                                <dd className="text-[11px] sm:text-xs lg:text-sm font-semibold text-[#102A43] mt-0.5 leading-snug line-clamp-2">
                                  {spec.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}

                      {/* Navigation Action Button */}
                      <div className="pt-2">
                        <a
                          href={detailUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(detailUrl);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D509B] text-white text-sm font-semibold rounded-lg hover:bg-[#176B9A] transition-colors shadow-xs"
                        >
                          <span>View Full Technical Specifications</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
