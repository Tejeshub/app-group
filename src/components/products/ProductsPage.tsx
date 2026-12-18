import React, { useState, useMemo, useEffect } from 'react';
import {
  PRODUCTS_CATALOGUE,
  PRODUCT_CATEGORIES,
  type Product,
} from '../../data/products';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Layers,
  X,
  Gauge,
} from 'lucide-react';

interface ProductsPageProps {
  initialCategory?: string;
  initialQuery?: string;
  onNavigate: (url: string) => void;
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
    document.title = 'Equipment Catalogue | APP Group — Chromatography & Laboratory Systems';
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
                <span>Standardized Analytical Hardware</span>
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

          {/* Clean Category Navigation Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-2 hidden sm:inline">
              Category:
            </span>
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-sm transition-all duration-150 flex items-center gap-2 ${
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
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-md transition-all duration-200 group"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    
                    {/* Left: Clean Light-Gray Rounded Image Stage */}
                    <div className="lg:col-span-5 relative">
                      <div className="w-full min-h-[300px] sm:min-h-[340px] p-6 bg-[#F7F9FC] border border-slate-200/70 rounded-xl flex flex-col items-center justify-between relative overflow-hidden">
                        <div className="flex-1 w-full flex items-center justify-center">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full max-h-[260px] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-103"
                            loading="lazy"
                          />
                        </div>
                        <div className="pt-3 text-xs font-mono text-slate-400">
                          {product.modelCode}
                        </div>
                      </div>
                    </div>

                    {/* Right: Product Narrative & Specs Snapshot */}
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF4F7] text-[#0D509B] font-mono text-xs font-semibold">
                          {product.modelCode}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          {product.category}
                        </span>
                      </div>

                      <div className="space-y-2">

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

                      <p className="text-sm text-slate-600 leading-relaxed font-sans">
                        {product.shortDescription}
                      </p>

                      {/* Key Engineering Specs Preview */}
                      <div className="bg-[#F7F8FA] border border-slate-200 rounded-sm p-4">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-200 mb-2 font-bold flex items-center gap-1.5">
                          <Gauge className="w-3.5 h-3.5 text-[#176B9A]" />
                          <span>Key Operational Parameters</span>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                          {product.specs.slice(0, 4).map((spec, sIdx) => (
                            <div key={sIdx} className="flex flex-col">
                              <dt className="text-[11px] font-mono text-slate-500">{spec.label}</dt>
                              <dd className="font-semibold text-[#102A43] font-sans text-xs mt-0.5">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      {/* Included Hardware Modules Tag Strip */}
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          Included Hardware:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {product.modules.slice(0, 4).map((mod, mIdx) => (
                            <span
                              key={mIdx}
                              className="text-[10px] font-mono bg-white border border-slate-200 text-slate-700 px-2 py-0.5 rounded-xs"
                            >
                              {mod}
                            </span>
                          ))}
                          {product.modules.length > 4 && (
                            <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-0.5 rounded-xs">
                              +{product.modules.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Navigation Action Button */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <a
                          href={detailUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(detailUrl);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D509B] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#176B9A] transition-colors"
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
