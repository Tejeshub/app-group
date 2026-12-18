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
                className="scroll-mt-24 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-shadow hover:shadow-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left Column: Clean Light-Gray Rounded Image Stage */}
                  <div className="lg:col-span-5 bg-[#F7F9FC] border border-slate-200/70 rounded-xl p-6 sm:p-8 flex flex-col items-center justify-between min-h-[340px] sm:min-h-[400px]">
                    <div className="flex-1 w-full flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full max-h-[290px] object-contain mix-blend-multiply transition-all duration-700 ease-out cursor-pointer ${
                          isVisible ? 'opacity-100 scale-100' : 'opacity-70 scale-98'
                        }`}
                        loading="lazy"
                        onClick={() => handleProductClick(product)}
                      />
                    </div>
                    <div className="pt-4 text-xs font-mono text-slate-400">
                      System #{String(pIdx + 1).padStart(2, '0')} of {String(PRODUCTS_CATALOGUE.length).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Right Column: Clean Editorial Info, Specs & CTA */}
                  <div className="lg:col-span-7 flex flex-col space-y-6">
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF4F7] text-[#0D509B] font-mono text-xs font-semibold">
                        {product.modelCode}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        {product.category} • System #{String(pIdx + 1).padStart(2, '0')} of {String(PRODUCTS_CATALOGUE.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2.5">
                      <h3 className="font-['Manrope',sans-serif] text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight hover:text-[#0D509B] transition-colors">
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
                      <p className="font-['Inter',sans-serif] text-sm sm:text-base text-slate-600 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="border-t border-slate-200" />

                    {/* Specifications / System Units Grid */}
                    <div className="space-y-3">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                        Engineering Specifications &amp; System Units
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                        {getHomepageSpecs(product).map((spec, sIdx) => (
                          <div key={sIdx} className="pb-2 border-b border-slate-100">
                            <dt className="text-[11px] font-mono text-slate-400 uppercase tracking-wide">
                              {spec.label}
                            </dt>
                            <dd className="text-sm font-semibold text-[#102A43] mt-0.5 leading-snug">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Primary CTA */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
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
