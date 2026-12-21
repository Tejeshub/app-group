import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { PRODUCTS_CATALOGUE, type Product } from '../../data/products';

interface FeaturedProductsProps {
  onNavigate?: (url: string) => void;
}

function getHomepageSpecs(product: Product): { label: string; value: string }[] {
  if (product.specs && product.specs.length > 0) {
    return product.specs;
  }
  const extracted: { label: string; value: string }[] = [];
  const lines = (product.fullDescription || '').split('\n');
  for (const raw of lines) {
    const line = raw.trim();
    // Parse Markdown table rows (skip header separator)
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
    if (extracted.length >= 6) break;
  }
  return extracted;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onNavigate,
}) => {
  const [inViewMap, setInViewMap] = useState<Record<string, boolean>>({});
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    PRODUCTS_CATALOGUE.forEach((product) => {
      const el = sectionRefs.current[product.id];
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInViewMap((prev) => ({ ...prev, [product.id]: true }));
          }
        },
        { threshold: 0.15 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleProductClick = (product: Product) => {
    const url = `/products/${product.slug}`;
    if (onNavigate) {
      onNavigate(url);
    } else {
      window.location.href = url;
    }
  };

  return (
    <section
      id="products"
      className="py-16 lg:py-24 bg-[#F7F8FA] border-b border-slate-200"
      aria-label="Verified Scientific Equipment"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-6 mb-12 border-b border-slate-300 gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#176B9A] font-semibold">
              <Layers className="w-4 h-4 text-[#176B9A]" />
              <span>Verified Scientific Instrumentation</span>
            </div>
            <h2 className="font-['Manrope',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102A43] tracking-tight">
              High-performance chromatography & analytical platforms.
            </h2>
          </div>

          <div className="lg:max-w-md space-y-3">
            <p className="text-sm text-slate-600 font-mono leading-relaxed">
              Authentic laboratory equipment supplied by APP Group. Built with modular pump architectures, high-pressure fluidics, and multi-wavelength UV-VIS diode array detection.
            </p>
            <div>
              <button
                onClick={() => onNavigate && onNavigate('/products')}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#176B9A] hover:text-[#102A43] transition-colors"
              >
                <span>Open Complete Equipment Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Showcase Sections */}
        <div className="space-y-24">
          {PRODUCTS_CATALOGUE.slice(0, 4).map((product, pIdx) => {
            const isVisible = inViewMap[product.id] || false;
            const detailUrl = `/products/${product.slug}`;

            return (
              <article
                key={product.id}
                ref={(el) => {
                  sectionRefs.current[product.id] = el;
                }}
                className="scroll-mt-24 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[480px]">
                  {/* Left Column (50%): Brand Blue Stage with Top Pills & Centered Product */}
                  <div className="lg:col-span-6 relative bg-gradient-to-br from-[#0D509B] via-[#135BA8] to-[#0B3C7A] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between h-[290px] sm:h-[320px] lg:h-full">
                    <div
                      className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Top Pill Badges */}
                    <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white font-mono text-xs font-semibold backdrop-blur-xs">
                        {product.modelCode}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-blue-100 font-mono text-xs backdrop-blur-xs">
                        System #{String(pIdx + 1).padStart(2, '0')} of {String(PRODUCTS_CATALOGUE.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Centered Product Image (Fits Blue Box without cropping) */}
                    <div className="relative z-10 flex-1 min-h-0 pt-4 flex items-center justify-center">
                      <div className="w-full h-full min-h-0 bg-white/95 rounded-xl p-3 sm:p-4 shadow-xl flex items-center justify-center overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`max-w-full max-h-[200px] sm:max-h-[230px] lg:max-h-[380px] w-auto h-auto object-contain mix-blend-multiply transition-all duration-700 ease-out cursor-pointer ${
                            isVisible ? 'opacity-100 scale-100' : 'opacity-75 scale-98'
                          }`}
                          loading="lazy"
                          onClick={() => handleProductClick(product)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column (50%): Clean White Info & 2-Col Spec Cards */}
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between space-y-3 lg:space-y-4 bg-white">
                    <div className="space-y-2 lg:space-y-3 min-h-0">
                      <div className="text-[11px] lg:text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                        {product.category} • {product.modelCode}
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-['Manrope',sans-serif] text-xl sm:text-2xl lg:text-3xl font-bold text-[#102A43] tracking-tight hover:text-[#0D509B] transition-colors line-clamp-2">
                          <a
                            href={detailUrl}
                            onClick={(e) => {
                              e.preventDefault();
                              handleProductClick(product);
                            }}
                          >
                            {product.name}
                          </a>
                        </h3>
                        <p className="font-['Inter',sans-serif] text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {product.shortDescription}
                        </p>
                      </div>

                      {/* 2-Column Mini Spec / Unit Cards */}
                      <div className="pt-0.5 space-y-1.5 lg:space-y-2">
                        <div className="text-[10px] lg:text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Engineering Specifications &amp; System Units
                        </div>
                        <dl className="grid grid-cols-2 gap-2 lg:gap-2.5">
                          {getHomepageSpecs(product).slice(0, 4).map((spec, sIdx) => (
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
                    </div>

                    {/* Bottom CTA */}
                    <div className="pt-2">
                      <a
                        href={detailUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          handleProductClick(product);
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
      </div>
    </section>
  );
};
