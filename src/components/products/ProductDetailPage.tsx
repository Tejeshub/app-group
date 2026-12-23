import React, { useState, useEffect } from 'react';
import {
  getProductBySlug,
  getRelatedProducts,
} from '../../data/products';
import { updatePageSeo } from '../../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sliders,
  Cpu,
  Layers,
  HelpCircle,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (url: string) => void;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#102A43]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const MarkdownDescription: React.FC<{ content: string }> = ({ content }) => {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
      {blocks.map((block, bIdx) => {
        if (block.startsWith('### ')) {
          return (
            <h3 key={bIdx} className="text-base sm:text-lg font-bold text-[#102A43] pt-2">
              {renderInlineMarkdown(block.slice(4))}
            </h3>
          );
        }

        if (block.startsWith('|') && block.includes('\n|')) {
          const lines = block.split('\n').filter((l) => l.trim().startsWith('|'));
          const parseRow = (line: string) =>
            line
              .trim()
              .replace(/^\|/, '')
              .replace(/\|$/, '')
              .split('|')
              .map((c) => c.trim());

          const headers = parseRow(lines[0]);
          const bodyRows = lines.slice(2).map(parseRow);

          return (
            <div key={bIdx} className="overflow-x-auto border border-slate-200 rounded-xs my-3">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-[#102A43] font-mono">
                  <tr>
                    {headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-3 py-2 font-semibold whitespace-nowrap">
                        {renderInlineMarkdown(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bodyRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/50">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 text-slate-700">
                          {renderInlineMarkdown(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.split('\n').every((l) => l.trim().startsWith('- '))) {
          const items = block.split('\n').map((l) => l.trim().slice(2));
          return (
            <ul key={bIdx} className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              {items.map((item, iIdx) => (
                <li key={iIdx}>{renderInlineMarkdown(item)}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInlineMarkdown(block)}
          </p>
        );
      })}
    </div>
  );
};

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const product = getProductBySlug(slug);
  const [activeImage, setActiveImage] = useState<string>(product?.image || '');

  // Reset active image whenever slug/product changes
  const [lastProductSlug, setLastProductSlug] = useState(slug);
  if (product && product.slug !== lastProductSlug) {
    setLastProductSlug(product.slug);
    setActiveImage(product.image);
  }

  useEffect(() => {
    if (product) {
      // Dynamic SEO document title, canonical, meta tags, and Product JSON-LD
      updatePageSeo({
        title: `${product.name} | APP Group Laboratory Equipment`,
        description: product.shortDescription || product.fullDescription.slice(0, 160),
        path: `/products/${product.slug}`,
        image: product.image,
        productJsonLd: {
          name: product.name,
          description: product.shortDescription || product.fullDescription.slice(0, 300),
          image: product.image,
          sku: product.modelCode,
          category: product.category,
        },
      });
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] bg-[#F7F8FA] flex items-center justify-center">
        <div className="w-full max-w-xl mx-auto px-4 text-center bg-white p-12 border border-slate-200 rounded-sm space-y-4">
          <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h1 className="text-2xl font-bold text-[#102A43]">Product Configuration Not Found</h1>
          <p className="text-sm text-slate-600 font-mono">
            The requested equipment slug "{slug}" does not match an active configuration in the verified catalogue.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D509B] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#176B9A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Equipment Catalogue</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.slug, 2);

  // Group specs by group category
  const specGroups = product.specs.reduce<Record<string, typeof product.specs>>(
    (acc, spec) => {
      const g = spec.group || 'System & Control';
      if (!acc[g]) acc[g] = [];
      acc[g].push(spec);
      return acc;
    },
    {}
  );

  return (
    <div className="pt-24 lg:pt-28 pb-10 bg-[#F7F8FA] min-h-screen">
      {/* Editorial Header & Breadcrumb Nav */}
      <section className="bg-white border-b border-slate-200 py-8 lg:py-12">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb path" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#176B9A] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <button
              onClick={() => onNavigate('/products')}
              className="hover:text-[#176B9A] transition-colors"
            >
              Equipment Catalogue
            </button>
            <span>/</span>
            <span className="text-[#176B9A]">{product.category}</span>
            <span>/</span>
            <span className="text-[#102A43] font-bold truncate max-w-xs sm:max-w-md">
              {product.modelCode}
            </span>
          </nav>

          {/* Model Tag & Main Title */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#102A43] text-white text-xs font-mono font-bold px-2.5 py-1 rounded-xs">
                  {product.modelCode}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#176B9A] font-semibold">
                  {product.category}
                </span>
                {product.manufacturer && (
                  <span className="text-xs font-mono text-slate-400">
                    • Manufactured by {product.manufacturer} ({product.countryOfOrigin})
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#102A43] tracking-tight leading-[1.1]">
                {product.name}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Quick Actions Card */}
            <div className="lg:col-span-4 p-6 bg-[#F7F8FA] border border-slate-200 rounded-sm space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-200 font-bold">
                Equipment Information Desk
              </div>
              <div className="text-xs font-mono text-slate-600 leading-relaxed">
                European factory documentation, modular unit options, and technical support available for this system.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Detail Content Grid */}
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (Sticky on Desktop): Blue-Staged Image Carousel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-4">
            {(() => {
              const rawImgs = product.galleryImages && product.galleryImages.length > 0 ? product.galleryImages : [product.image];
              // Deduplicate images by exact path
              const uniqueImgs = Array.from(new Set(rawImgs));
              const currentIdx = Math.max(0, uniqueImgs.indexOf(activeImage || uniqueImgs[0]));
              const currentSrc = uniqueImgs[currentIdx] || product.image;

              return (
                <div className="relative bg-gradient-to-br from-[#0D509B] via-[#135BA8] to-[#0B3C7A] rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between h-[380px] sm:h-[440px] lg:h-[480px]">
                  <div
                    className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none rounded-2xl"
                    aria-hidden="true"
                  />

                  {/* Top Pill Badges */}
                  <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white font-mono text-xs font-semibold backdrop-blur-xs">
                      {product.modelCode}
                    </span>
                    {uniqueImgs.length > 1 && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-blue-100 font-mono text-xs backdrop-blur-xs">
                        {currentIdx + 1} / {uniqueImgs.length}
                      </span>
                    )}
                  </div>

                  {/* Centered Product Image */}
                  <div className="relative z-10 flex-1 min-h-0 pt-4 flex items-center justify-center">
                    <div className="w-full h-full bg-white/95 rounded-xl p-3 shadow-xl flex items-center justify-center overflow-hidden">
                      <img
                        src={currentSrc}
                        alt={product.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                        loading="eager"
                      />
                    </div>
                  </div>

                  {/* Carousel Controls (only when multiple unique images exist) */}
                  {uniqueImgs.length > 1 && (
                    <div className="relative z-10 pt-4 flex items-center justify-between gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveImage(uniqueImgs[(currentIdx - 1 + uniqueImgs.length) % uniqueImgs.length])}
                        className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {uniqueImgs.map((img, idx) => (
                          <button
                            key={img}
                            type="button"
                            onClick={() => setActiveImage(img)}
                            aria-label={`View image ${idx + 1}`}
                            className={`h-2 rounded-full transition-all duration-200 ${
                              idx === currentIdx ? 'w-6 bg-sky-300' : 'w-2 bg-white/35 hover:bg-white/60'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveImage(uniqueImgs[(currentIdx + 1) % uniqueImgs.length])}
                        className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Technical Orientation Banner (below sticky image) */}
            <div className="p-8 lg:p-10 bg-[#102A43] text-white rounded-2xl space-y-4 min-h-[220px] flex flex-col justify-center">
              <div className="text-xs font-mono uppercase tracking-widest text-[#7FC6E6]">
                Technical Orientation
              </div>
              <h3 className="text-xl font-bold tracking-tight">
                Modular Chromatography Configurations
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-mono">
                Pumps, autosamplers, column ovens, and diode array detectors can be configured according to analytical protocol requirements.
              </p>
            </div>

            {/* Target Scientific Applications */}
            {product.applications && product.applications.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                  <Layers className="w-4 h-4 text-[#176B9A]" />
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                    Target Laboratory Applications
                  </h2>
                </div>

                <ul className="space-y-2 text-xs font-mono text-slate-700">
                  {product.applications.map((app, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5">
                      <span className="text-[#176B9A] font-bold">•</span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Narrative Overview & Grouped Technical Specifications */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Full Verified Description */}
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#176B9A]">
                System Architecture & Overview
              </h2>
              <div className="text-sm text-slate-700 leading-relaxed space-y-3 font-sans">
                <MarkdownDescription content={product.fullDescription} />
              </div>
            </div>

            {/* Sub-Assembly Features List */}
            {product.features && product.features.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                  <Cpu className="w-4 h-4 text-[#176B9A]" />
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                    Key Sub-Assembly Capabilities
                  </h2>
                </div>

                <div className="space-y-4">
                  {product.features.map((feat) => (
                    <div
                      key={feat.index}
                      className="p-4 bg-[#F7F8FA] border border-slate-200 rounded-xs space-y-1"
                    >
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#102A43]">
                        <span className="px-1.5 py-0.2 bg-[#102A43] text-white text-[10px] rounded-xs">
                          {feat.index}
                        </span>
                        <span>{feat.title}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-sans">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Verified Technical Specifications Table (only when explicitly present) */}
            {product.specs && product.specs.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#176B9A]" />
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                    Verified Engineering Specifications
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-slate-400">SI Units & Traceability</span>
              </div>

              <div className="space-y-6">
                {Object.entries(specGroups).map(([groupName, specs]) => (
                  <div key={groupName} className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#176B9A] pb-1 border-b border-slate-100">
                      {groupName}
                    </h3>
                    <dl className="divide-y divide-slate-100 text-xs">
                      {specs.map((spec, sIdx) => (
                        <div key={sIdx} className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-slate-500 font-mono text-[11px] sm:max-w-[45%]">
                            {spec.label}
                          </dt>
                          <dd className="font-semibold text-[#102A43] font-sans sm:text-right sm:max-w-[55%]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
            )}

            {/* Hosted Product PDFs & Technical Documentation */}
            {product.documents && product.documents.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#0D509B]" />
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                      Technical Documentation & PDFs
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {product.documents.length} {product.documents.length === 1 ? 'Document' : 'Documents'}
                  </span>
                </div>

                <ul className="divide-y divide-slate-100">
                  {product.documents.map((doc, dIdx) => (
                    <li key={dIdx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-[#102A43]">{doc.title}</div>
                        <div className="text-[11px] font-mono text-slate-500">
                          {doc.filename}
                          {doc.pages ? ` • ${doc.pages} pages` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#0D509B] text-white text-xs font-mono font-semibold hover:bg-[#176B9A] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open PDF</span>
                        </a>
                        <a
                          href={doc.url}
                          download={doc.filename}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-slate-300 bg-white text-[#102A43] text-xs font-mono font-semibold hover:bg-slate-50 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>

        {/* Related Equipment Configurations */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-slate-300 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#176B9A] font-bold">
                  Complementary Configurations
                </span>
                <h3 className="text-2xl font-bold text-[#102A43] tracking-tight mt-1">
                  Related Chromatography Systems
                </h3>
              </div>
              <button
                onClick={() => onNavigate('/products')}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#176B9A] hover:text-[#102A43] transition-colors"
              >
                <span>Browse All Equipment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProducts.map((rel) => {
                const relUrl = `/products/${rel.slug}`;
                return (
                  <article
                    key={rel.id}
                    className="p-6 bg-white border border-slate-200 rounded-sm hover:border-[#176B9A] transition-colors flex flex-col justify-between space-y-4 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-24 h-24 p-2 bg-slate-50 border border-slate-200 rounded-xs shrink-0 flex items-center justify-center">
                        <img src={rel.image} alt={rel.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono font-bold text-[#176B9A] uppercase tracking-wider">
                          {rel.modelCode} • {rel.category}
                        </div>
                        <h4 className="text-base font-bold text-[#102A43] group-hover:text-[#176B9A] transition-colors">
                          <a
                            href={relUrl}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(relUrl);
                            }}
                          >
                            {rel.name}
                          </a>
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {rel.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">{rel.specs[1]?.label}: {rel.specs[1]?.value}</span>
                      <a
                        href={relUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(relUrl);
                        }}
                        className="text-[#176B9A] font-bold inline-flex items-center gap-1 hover:underline"
                      >
                        <span>Specifications</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
