import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import { PRODUCTS_CATALOGUE } from '../../data/products';

interface HeroProps {
  onExploreProducts?: () => void;
  onContact?: () => void;
  onSelectProduct?: (slug: string) => void;
}

interface CarouselItem {
  slug: string;
  name: string;
  image: string;
  specLabel: string;
  specValue: string;
}

function extractKeySpec(fullDescription: string, category: string): { label: string; value: string } {
  const pressureMatch = fullDescription.match(/(\d+(?:\.\d+)?\s*MPa|\d+\s*bar)/i);
  const flowMatch = fullDescription.match(/(\d+(?:\.\d+)?\s*[-–]\s*\d+(?:\.\d+)?\s*ml\/min)/i);
  const waveMatch = fullDescription.match(/(\d{3}\s*[-–]\s*\d{3}\s*nm)/i);
  const tempMatch = fullDescription.match(/(ambient[^.\n]*?\d+\s*°C)/i);

  if (pressureMatch && flowMatch) {
    return { label: 'Flow / Pressure', value: `${flowMatch[1]} • ${pressureMatch[1]}` };
  }
  if (waveMatch) {
    return { label: 'Wavelength', value: waveMatch[1] };
  }
  if (pressureMatch) {
    return { label: 'Max Pressure', value: pressureMatch[1] };
  }
  if (flowMatch) {
    return { label: 'Flow Rate', value: flowMatch[1] };
  }
  if (tempMatch) {
    return { label: 'Temperature', value: tempMatch[1] };
  }
  return { label: 'Category', value: category };
}

const HERO_PRODUCTS: CarouselItem[] = [
  ...([0, 1, 2, 4, 10, 22]
    .map((idx) => PRODUCTS_CATALOGUE[idx])
    .filter(Boolean)),
  ...PRODUCTS_CATALOGUE.filter((p) => p.slug === 'ecom-ecp2011sp-analytical-single-piston-pump'),
]
  .filter((p, idx, arr) => arr.findIndex((x) => x.slug === p.slug) === idx)
  .map((p) => {
    const spec = extractKeySpec(p.fullDescription, p.category);
    return {
      slug: p.slug,
      name: p.name,
      image: p.image,
      specLabel: spec.label,
      specValue: spec.value,
    };
  });

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onContact,
  onSelectProduct,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const count = HERO_PRODUCTS.length;

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused, count]);

  const handlePrev = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const handleCardClick = (offset: number, slug: string) => {
    if (offset === 0) {
      if (onSelectProduct) {
        onSelectProduct(slug);
      } else {
        window.location.href = `/products/${slug}`;
      }
    } else {
      setIsPaused(true);
      setActiveIndex((activeIndex + offset) % count);
    }
  };

  const handleScrollToNext = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#F7F9FC] text-[#12345B] pt-20 sm:pt-24 lg:pt-28 pb-4 sm:pb-6 lg:pb-10 px-3 sm:px-6 lg:px-8 border-b border-[#DFE7F0]"
      aria-label="Scientific Equipment Introduction"
    >
      {/* Subtle Off-White & Ice-Blue Ambient Background */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_75%_30%,#EDF3FA_0%,#F7F9FC_65%)]"
        aria-hidden="true"
      />
      {/* Subtle Technical Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#DFE7F0_1px,transparent_1px),linear-gradient(to_bottom,#DFE7F0_1px,transparent_1px)] bg-[size:48px_48px] opacity-45"
        aria-hidden="true"
      />

      {/* Main 45/55 Split Hero Container */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto my-auto py-2 lg:py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-6">
          {/* Left Side (50%): Typography & CTAs (centered on mobile, left-aligned on lg+) */}
          <div className="w-full lg:w-[50%] flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Prominent Transparent APP Logo */}
            <div className="relative mb-4 lg:mb-6 inline-flex items-center justify-center">
              <img
                src="/app-logo-transparent.webp"
                alt="APP – BEST SERVICES ASSURED"
                width={1536}
                height={763}
                className="relative z-10 h-[clamp(5.25rem,8.5vw,9.5rem)] w-auto object-contain block"
                loading="eager"
              />
            </div>

            {/* Two-Line Editorial Headline */}
            <h1 className="text-[clamp(1.875rem,3.3vw,3.5rem)] font-extrabold tracking-[-0.02em] leading-[1.08] text-[#12345B]">
              <span className="lg:whitespace-nowrap">
                Precision{' '}
                <span className="bg-gradient-to-r from-[#24B6E5] to-[#1456A0] bg-clip-text text-transparent">
                  chromatography &amp;
                </span>
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#24B6E5] to-[#1456A0] bg-clip-text text-transparent">
                laboratory systems.
              </span>
            </h1>

            {/* Subtext */}
            <p className="mt-4 lg:mt-5 text-[clamp(0.95rem,1.15vw,1.25rem)] text-[#52647A] max-w-[600px] font-normal leading-relaxed">
              Delivering advanced scientific solutions, chromatography instruments, and technical services with certified precision.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="mt-4 lg:mt-7 flex flex-row items-center justify-center lg:justify-start gap-3 lg:gap-4 w-full sm:w-auto">
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreProducts) onExploreProducts();
                  else document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 lg:px-7 lg:py-3.5 rounded-lg bg-[#174B91] text-white font-semibold text-xs sm:text-sm lg:text-base hover:bg-[#12345B] transition-all duration-150 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174B91]"
              >
                <span>Explore Verified Equipment</span>
                <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  if (onContact) onContact();
                  else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 lg:px-7 lg:py-3.5 rounded-lg border border-[#174B91]/35 bg-white text-[#174B91] font-medium text-xs sm:text-sm lg:text-base hover:bg-[#EDF3FA] hover:border-[#174B91] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174B91]"
              >
                <Mail className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                <span>Contact Us</span>
              </a>
            </div>

            {/* Trust Line Pills */}
            <div className="mt-4 lg:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DFE7F0] text-[11px] sm:text-xs font-medium text-[#52647A] shadow-xs">
                <span className="text-[#174B91] font-bold">✓</span> Authorized Distributor
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DFE7F0] text-[11px] sm:text-xs font-medium text-[#52647A] shadow-xs">
                <span className="text-[#174B91] font-bold">✓</span> Certified Calibration
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DFE7F0] text-[11px] sm:text-xs font-medium text-[#52647A] shadow-xs">
                <span className="text-[#174B91] font-bold">✓</span> 24/7 Support
              </span>
            </div>
          </div>

          {/* Right Side (50%): Interactive Frosted-Glass Fanned Card Carousel */}
          <div
            className="w-full lg:w-[50%] flex flex-col items-center lg:pr-12 xl:pr-16 justify-center relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Subtle Ambient Backdrop Accent */}
            <div
              className="absolute w-[360px] sm:w-[480px] xl:w-[540px] h-[360px] sm:h-[490px] xl:h-[580px] rounded-full bg-[#24B6E5]/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Mobile-Only Clean Single Product Card (compact to fit in 1 screen) */}
            <div
              className="lg:hidden w-full max-w-[340px] mx-auto bg-gradient-to-b from-[#176B9A] via-[#0D509B] to-[#0B2351] border border-white/30 rounded-2xl p-4 shadow-[0_18px_45px_rgba(11,35,81,0.3)] text-center space-y-2.5 cursor-pointer"
              onClick={() => handleCardClick(0, HERO_PRODUCTS[activeIndex].slug)}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              <div className="w-full h-[150px] sm:h-[190px] rounded-xl bg-white/95 flex items-center justify-center p-2">
                <img
                  src={HERO_PRODUCTS[activeIndex].image}
                  alt={HERO_PRODUCTS[activeIndex].name}
                  className="w-full h-full object-contain mix-blend-multiply pointer-events-none"
                  loading="eager"
                />
              </div>
              <div className="space-y-1">
                <div className="font-['Manrope',sans-serif] text-lg font-bold text-white leading-snug">
                  {HERO_PRODUCTS[activeIndex].name}
                </div>
                <div className="text-xs font-mono text-sky-200/85">
                  {HERO_PRODUCTS[activeIndex].specValue} • {HERO_PRODUCTS[activeIndex].specLabel}
                </div>
              </div>
              <div
                className="flex items-center justify-center gap-1 pt-1"
                onClick={(e) => e.stopPropagation()}
              >
                {HERO_PRODUCTS.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => {
                      setIsPaused(true);
                      setActiveIndex(idx);
                    }}
                    aria-label={`Go to ${item.name}`}
                    className="min-w-[24px] min-h-[24px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-full"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 block ${
                        idx === activeIndex ? 'w-6 bg-sky-300' : 'w-2 bg-white/40'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop 3-Card Visible Fanned Deck (Fluid Vertical Rectangle Proportions) */}
            <div
              className="hidden lg:flex relative w-[clamp(290px,24vw,420px)] h-[clamp(390px,56vh,570px)] items-center justify-center touch-pan-y select-none"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              {HERO_PRODUCTS.map((item, idx) => {
                const offset = (idx - activeIndex + count) % count;
                if (offset > 2) return null;

                const isActive = offset === 0;
                const transformStyle =
                  offset === 0
                    ? 'translateX(0%) translateY(0%) rotate(0deg) scale(1)'
                    : offset === 1
                    ? 'translateX(34%) translateY(5%) rotate(4deg) scale(0.88)'
                    : 'translateX(62%) translateY(10%) rotate(8deg) scale(0.76)';

                const zIndex = offset === 0 ? 30 : offset === 1 ? 20 : 10;
                const cardSurface = isActive
                  ? 'bg-gradient-to-b from-[#176B9A] via-[#0D509B] to-[#0B2351] border border-white/30 shadow-[0_24px_60px_rgba(11,35,81,0.35)] opacity-100'
                  : offset === 1
                  ? 'bg-[#104F73]/90 border border-white/25 shadow-[0_18px_45px_rgba(11,35,81,0.22)] opacity-90 hover:opacity-100'
                  : 'bg-[#0D509B]/80 border border-white/20 shadow-[0_14px_35px_rgba(11,35,81,0.16)] opacity-75 hover:opacity-95';

                return (
                  <div
                    key={item.slug}
                    onClick={() => handleCardClick(offset, item.slug)}
                    style={{
                      transform: transformStyle,
                      zIndex,
                      transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className={`absolute inset-0 rounded-3xl p-5 flex flex-col justify-between gap-3 cursor-pointer overflow-hidden ${cardSurface}`}
                    role="button"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={isActive ? `View ${item.name} details` : `Select ${item.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCardClick(offset, item.slug);
                      }
                    }}
                  >
                    {/* Seamless Product Image Container */}
                    <div className="relative flex-1 min-h-0 w-full rounded-2xl bg-white/95 p-4 shadow-inner flex items-center justify-center overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain mix-blend-multiply pointer-events-none"
                        loading="eager"
                      />
                    </div>

                    {/* Integrated Glass Footer inside Card */}
                    <div className="flex items-end justify-between gap-3 pt-1">
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-sky-100">
                          Verified Instrument
                        </div>
                        <div className="font-['Manrope',sans-serif] text-lg font-semibold text-white leading-snug line-clamp-2">
                          {item.name}
                        </div>
                      </div>

                      {/* Floating Circular Gauge Spec Card */}
                      <div className="shrink-0 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-3 py-2 flex flex-col items-center justify-center text-center min-w-[92px]">
                        <div className="relative w-12 h-7 flex items-end justify-center mb-0.5">
                          <svg viewBox="0 0 48 26" className="w-full h-full overflow-visible" aria-hidden="true">
                            <path
                              d="M 4 24 A 20 20 0 0 1 44 24"
                              fill="none"
                              stroke="rgba(255,255,255,0.2)"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                            />
                            <path
                              d="M 4 24 A 20 20 0 0 1 38 10"
                              fill="none"
                              stroke="#7FC6E6"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <div className="text-[11px] font-mono font-bold text-white leading-tight whitespace-nowrap">
                          {item.specValue}
                        </div>
                        <div className="text-[9px] font-mono uppercase tracking-wider text-sky-200/80 mt-0.5">
                          {item.specLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Navigation Controls: < • • • > */}
            <div className="hidden lg:flex mt-5 items-center justify-center gap-5 z-20">
              <button
                type="button"
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-white border border-[#DFE7F0] shadow-sm flex items-center justify-center text-[#12345B] hover:bg-[#EDF3FA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174B91]"
                aria-label="Previous product"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-1">
                {HERO_PRODUCTS.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => {
                      setIsPaused(true);
                      setActiveIndex(idx);
                    }}
                    aria-label={`Go to ${item.name}`}
                    className="min-w-[24px] min-h-[24px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174B91] rounded-full"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 block ${
                        idx === activeIndex
                          ? 'w-10 bg-[#174B91]'
                          : 'w-4 bg-[#94A3B8] hover:bg-[#64748B]'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-white border border-[#DFE7F0] shadow-sm flex items-center justify-center text-[#12345B] hover:bg-[#EDF3FA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174B91]"
                aria-label="Next product"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar with Scroll Link */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto pt-6 border-t border-[#DFE7F0] flex items-center justify-between text-xs font-mono text-[#52647A]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#24B6E5] rounded-full animate-pulse" />
          <span>APP – BEST SERVICES ASSURED • Analytical Laboratory Equipment</span>
        </div>

        <button
          onClick={handleScrollToNext}
          className="inline-flex items-center gap-2 text-[#12345B] hover:text-[#174B91] transition-colors focus:outline-none"
          aria-label="Scroll to company introduction"
        >
          <span className="hidden sm:inline uppercase tracking-wider text-[11px]">System Overview</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#24B6E5] animate-bounce" />
        </button>
      </div>
    </section>
  );
};
