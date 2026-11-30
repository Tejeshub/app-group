import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sliders, CheckSquare, Layers } from 'lucide-react';
import { PRODUCTS_CATALOGUE, type Product } from '../../data/products';

interface FeaturedProductsProps {
  onNavigate?: (url: string) => void;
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
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#102A43] tracking-tight">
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
          {PRODUCTS_CATALOGUE.map((product, pIdx) => {
            const isVisible = inViewMap[product.id] || false;
            const features = product.features || [];
            const detailUrl = `/products/${product.slug}`;

            return (
              <article
                key={product.id}
                ref={(el) => {
                  sectionRefs.current[product.id] = el;
                }}
                className="scroll-mt-24 space-y-6"
              >
                {/* Product Title Bar with Model Reference */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-3 border-b border-slate-200 gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#176B9A] bg-[#176B9A]/10 px-2.5 py-1 rounded-xs">
                      {product.modelCode}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      {product.category}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    System #{String(pIdx + 1).padStart(2, '0')} of {String(PRODUCTS_CATALOGUE.length).padStart(2, '0')}
                  </div>
                </div>

                {/* Main Product Headline */}
                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight hover:text-[#176B9A] transition-colors">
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
                  <p className="text-sm text-slate-600 font-normal leading-relaxed max-w-4xl">
                    {product.shortDescription}
                  </p>
                </div>

                {/* 
                  Refined Showcase Layout:
                  - Left: High-resolution hardware image with integrated SVG connector lines and pinpoint target nodes
                  - Right: Detailed sub-assembly callouts, engineering specifications, and included units
                  - Full-width composition with optimal aspect ratio, perfectly aligned pins, and no awkward horizontal gaps
                */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white p-6 sm:p-8 lg:p-10 rounded-sm border border-slate-200 shadow-xs">
                  
                  {/* Left Column: Real Hardware Image with SVG Overlay */}
                  <div className="lg:col-span-6 relative aspect-square w-full max-w-[620px] mx-auto flex items-center justify-center p-6 bg-slate-50/70 border border-slate-200/80 rounded-sm overflow-hidden">
                    {/* Background grid */}
                    <div 
                      className="absolute inset-0 opacity-20 bg-[radial-gradient(#176B9A_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* High-Resolution Actual Product Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`relative z-10 w-full h-full object-contain transition-all duration-700 ease-out cursor-pointer ${
                        isVisible
                          ? 'opacity-100 scale-100'
                          : 'opacity-70 scale-98'
                      }`}
                      loading="lazy"
                      onClick={() => handleProductClick(product)}
                    />

                    {/* Precise SVG Pinpoint Markers and Dynamic Anchor Rays */}
                    {features.length > 0 && (
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none z-20"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >
                        {features.map((feat) => {
                          return (
                            <g key={feat.index} className="transition-opacity duration-700">
                              {/* Pulsing indicator circle */}
                              <circle
                                cx={feat.originX}
                                cy={feat.originY}
                                r="3"
                                fill="#49B8D6"
                                opacity="0.25"
                                className="animate-pulse"
                              />
                              {/* Sub-assembly target pin node */}
                              <circle
                                cx={feat.originX}
                                cy={feat.originY}
                                r="1.6"
                                fill="#102A43"
                                stroke="#49B8D6"
                                strokeWidth="0.8"
                              />
                              <circle
                                cx={feat.originX}
                                cy={feat.originY}
                                r="0.6"
                                fill="#E8C84A"
                              />
                              {/* Connector Ray to edge anchor */}
                              <path
                                d={`M ${feat.originX} ${feat.originY} L ${feat.side === 'left' ? 4 : 96} ${feat.originY}`}
                                fill="none"
                                stroke="#176B9A"
                                strokeWidth="0.4"
                                strokeDasharray="2 1.5"
                                className={`transition-all duration-1000 ease-out ${
                                  isVisible ? 'opacity-80' : 'opacity-0'
                                }`}
                              />
                              {/* Small feature index node at edge */}
                              <circle
                                cx={feat.side === 'left' ? 4 : 96}
                                cy={feat.originY}
                                r="1.2"
                                fill="#176B9A"
                              />
                            </g>
                          );
                        })}
                      </svg>
                    )}
                  </div>

                  {/* Right Column: Sub-Assembly Annotations & Integrated Specs */}
                  <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                    {/* Sub-Assembly Features Detail Cards */}
                    <div className="space-y-3">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#102A43] font-bold flex items-center justify-between pb-2 border-b border-slate-200">
                        <span>Key Sub-Assemblies & Fluidics</span>
                        <span className="text-[11px] font-mono text-slate-400 font-normal">Indexed on hardware visual</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {features.map((feat) => (
                          <div
                            key={feat.index}
                            className="p-3.5 bg-slate-50 border border-slate-200/90 rounded-xs space-y-1 hover:border-[#176B9A] transition-colors"
                          >
                            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#102A43]">
                              <span className="px-1.5 py-0.2 bg-[#102A43] text-[#49B8D6] text-[10px] rounded-xs font-bold">
                                {feat.index}
                              </span>
                              <span className="leading-tight">{feat.title}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                              {feat.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Operational Engineering Parameters */}
                    <div className="bg-[#F7F8FA] border border-slate-200 rounded-xs p-4 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs font-mono uppercase tracking-wider text-[#102A43] font-bold">
                        <div className="flex items-center gap-1.5">
                          <Sliders className="w-3.5 h-3.5 text-[#176B9A]" />
                          <span>Engineering Specifications</span>
                        </div>
                        <span className="text-[10px] font-normal text-slate-400">SI Units</span>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                        {product.specs.slice(0, 6).map((spec, sIdx) => (
                          <div key={sIdx} className="flex flex-col py-0.5 border-b border-slate-200/50 last:border-none">
                            <dt className="text-slate-500 font-mono text-[10px]">{spec.label}</dt>
                            <dd className="font-semibold text-[#102A43] font-sans mt-0.5">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Included Hardware Modules & Navigation Action */}
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                        <CheckSquare className="w-3.5 h-3.5 text-[#176B9A]" />
                        <span>Included System Units & Software</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.modules.map((mod, mIdx) => (
                          <span
                            key={mIdx}
                            className="text-[10px] font-mono bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-xs shadow-2xs"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <a
                          href={detailUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            handleProductClick(product);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#102A43] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#176B9A] transition-colors"
                        >
                          <span>View Full Technical Specifications</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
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
