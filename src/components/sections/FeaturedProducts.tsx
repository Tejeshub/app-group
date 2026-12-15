import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sliders, CheckSquare, Layers } from 'lucide-react';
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
          {PRODUCTS_CATALOGUE.slice(0, 4).map((product, pIdx) => {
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
                  - Left: Perfectly proportioned hardware diagram (h-[440px] - h-[480px]) with leaders extending to clean floating callouts
                  - Right: Full engineering specifications & modules fitting naturally without vertical gaps
                */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-sm border border-slate-200 shadow-xs">
                  
                  {/* Left Column (7 cols on lg, 6 cols on xl): Hardware Diagram with External Callouts */}
                  <div className="lg:col-span-7 xl:col-span-6 relative h-[420px] sm:h-[480px] w-full flex items-center justify-center p-4 sm:p-6 bg-slate-50/70 border border-slate-200/80 rounded-sm overflow-hidden select-none">
                    {/* Background grid */}
                    <div 
                      className="absolute inset-0 opacity-20 bg-[radial-gradient(#176B9A_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Centered High-Resolution Hardware Image */}
                    <div className="relative z-10 w-[55%] h-[82%] flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-contain transition-all duration-700 ease-out cursor-pointer ${
                          isVisible
                            ? 'opacity-100 scale-100'
                            : 'opacity-70 scale-98'
                        }`}
                        loading="lazy"
                        onClick={() => handleProductClick(product)}
                      />
                    </div>

                    {/* Precise SVG Pinpoint Markers & Connecting Rays */}
                    {features.length > 0 && (
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none z-20 hidden sm:block"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >
                        {features.map((feat) => {
                          const isLeft = feat.side === 'left';
                          // Image is centered horizontally at 22.5% to 77.5% (width 55%), vertically at 9% to 91% (height 82%)
                          const actualPinX = 22.5 + (feat.originX * 0.55);
                          const actualPinY = 9 + (feat.originY * 0.82);
                          const targetX = isLeft ? 1.5 : 98.5;

                          return (
                            <g key={feat.index} className="transition-opacity duration-700">
                              {/* Pulsing indicator halo */}
                              <circle
                                cx={actualPinX}
                                cy={actualPinY}
                                r="2.2"
                                fill="#49B8D6"
                                opacity="0.3"
                                className="animate-pulse"
                              />
                              {/* Sub-assembly target pin node on hardware */}
                              <circle
                                cx={actualPinX}
                                cy={actualPinY}
                                r="1.3"
                                fill="#102A43"
                                stroke="#49B8D6"
                                strokeWidth="0.6"
                              />
                              <circle
                                cx={actualPinX}
                                cy={actualPinY}
                                r="0.5"
                                fill="#E8C84A"
                              />
                              {/* Connector line extending out to side callout */}
                              <path
                                d={`M ${actualPinX} ${actualPinY} L ${targetX} ${actualPinY}`}
                                fill="none"
                                stroke="#176B9A"
                                strokeWidth="0.4"
                                strokeDasharray="2 1.5"
                                className={`transition-all duration-700 ease-out ${
                                  isVisible ? 'opacity-85' : 'opacity-0'
                                }`}
                              />
                              {/* Terminal dot at edge */}
                              <circle
                                cx={targetX}
                                cy={actualPinY}
                                r="0.9"
                                fill="#176B9A"
                              />
                            </g>
                          );
                        })}
                      </svg>
                    )}

                    {/* HTML Callout Cards completely outside the equipment image */}
                    <div className="absolute inset-0 pointer-events-none z-30 hidden sm:block">
                      {features.map((feat) => {
                        const isLeft = feat.side === 'left';
                        const actualPinY = 9 + (feat.originY * 0.82);

                        return (
                          <div
                            key={`callout-${feat.index}`}
                            style={{
                              left: isLeft ? '2%' : '98%',
                              top: `${actualPinY}%`,
                              transform: `translate(${isLeft ? '0%' : '-100%'}, -50%)`,
                            }}
                            className="absolute pointer-events-auto max-w-[160px] lg:max-w-[190px]"
                          >
                            <div
                              className={`p-2 rounded bg-white/95 border border-slate-300 shadow-xs hover:border-[#176B9A] transition-colors ${
                                isLeft ? 'text-left' : 'text-right'
                              }`}
                            >
                              <div
                                className={`flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#102A43] ${
                                  isLeft ? 'justify-start' : 'justify-end'
                                }`}
                              >
                                {isLeft && (
                                  <span className="px-1 py-0.2 bg-[#102A43] text-[#49B8D6] text-[9px] rounded-2xs font-bold">
                                    {feat.index}
                                  </span>
                                )}
                                <span className="leading-tight">{feat.title}</span>
                                {!isLeft && (
                                  <span className="px-1 py-0.2 bg-[#102A43] text-[#49B8D6] text-[9px] rounded-2xs font-bold">
                                    {feat.index}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[10px] text-slate-600 font-sans leading-relaxed line-clamp-2">
                                {feat.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Mobile Callout Summary List */}
                    <div className="absolute bottom-2 left-2 right-2 sm:hidden z-30 flex flex-col gap-1.5 pointer-events-auto">
                      {features.map((feat) => (
                        <div
                          key={`mobile-callout-${feat.index}`}
                          className="p-1.5 bg-white/95 border border-slate-200 rounded text-left shadow-xs"
                        >
                          <div className="flex items-center gap-1.5 font-bold text-[11px] text-[#102A43]">
                            <span className="font-mono text-[9px] px-1 bg-[#102A43] text-white rounded-2xs">
                              {feat.index}
                            </span>
                            <span>{feat.title}</span>
                          </div>
                          <p className="text-[10px] text-slate-600 mt-0.5 line-clamp-1">{feat.description}</p>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Right Column (5 cols on lg, 6 cols on xl): Well-proportioned Specs & Hardware Details */}
                  <div className="lg:col-span-5 xl:col-span-6 flex flex-col space-y-5">
                    {/* Operational Engineering Parameters */}
                    <div className="bg-[#F7F8FA] border border-slate-200 rounded-xs p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs font-mono uppercase tracking-wider text-[#102A43] font-bold">
                        <div className="flex items-center gap-2">
                          <Sliders className="w-4 h-4 text-[#176B9A]" />
                          <span>Engineering Specifications</span>
                        </div>
                        <span className="text-[10px] font-normal text-slate-400">SI Units</span>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                        {getHomepageSpecs(product).map((spec, sIdx) => (
                          <div key={sIdx} className="flex flex-col py-0.5 border-b border-slate-200/50 last:border-none">
                            <dt className="text-slate-500 font-mono text-[10px] uppercase tracking-wide">{spec.label}</dt>
                            <dd className="font-semibold text-[#102A43] font-sans mt-0.5 leading-snug">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Included Hardware Modules & Navigation Action */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                        <CheckSquare className="w-3.5 h-3.5 text-[#176B9A]" />
                        <span>Included System Units & Software</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.modules.map((mod, mIdx) => (
                          <span
                            key={mIdx}
                            className="text-[10px] font-mono bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-xs shadow-2xs"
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
                          className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#0D509B] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#176B9A] transition-colors shadow-xs"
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
