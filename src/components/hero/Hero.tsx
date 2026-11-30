import React from 'react';
import { DitherGridCanvas } from './DitherGridCanvas';
import { ArrowDown, ArrowRight, Gauge, ShieldCheck, Microscope } from 'lucide-react';

interface HeroProps {
  onExploreProducts?: () => void;
  onContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onContact,
}) => {
  const handleScrollToNext = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0A1C2E] text-white pt-24 sm:pt-28 pb-12 px-3 sm:px-6 lg:px-8"
      aria-label="Scientific Equipment Introduction"
    >
      {/* 
        Bayer-ordered Dither Grid Background:
        Lightweight HTML5 canvas with sinusoidal palette motion
      */}
      <div className="absolute inset-0 opacity-75 mix-blend-screen pointer-events-none">
        <DitherGridCanvas interactive={true} />
      </div>

      {/* Atmospheric grading for crisp typography contrast */}
      <div 
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0A1C2E]/90 via-[#0A1C2E]/50 to-[#0A1C2E]"
        aria-hidden="true"
      />
      <div 
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_80%_20%,transparent_40%,#0A1C2E_90%)] opacity-80"
        aria-hidden="true"
      />

      {/* Main Hero Container with Wide Editorial Architecture */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto my-auto py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          
          {/* Left Column: Bold Typography & Main Narrative */}
          <div className="lg:col-span-8 space-y-6 lg:space-y-8">
            {/* Technical Sub-heading Line */}
            <div className="inline-flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-[#7FC6E6]">
              <span className="w-2 h-2 rounded-xs bg-[#E8C84A]" />
              <span>Scientific & Analytical Laboratory Supply</span>
              <span className="text-white/30 hidden sm:inline">|</span>
              <span className="text-slate-400 hidden sm:inline">Post Supplies & Services</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.02] text-balance">
              Precision chromatography & laboratory systems.
            </h1>

            {/* Sub-narrative */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed text-balance">
              APP Group supplies research centers, testing facilities, and industrial laboratories with high-pressure HPLC systems, preparative chromatography, and multi-wavelength detection equipment engineered to demanding analytical standards.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreProducts) onExploreProducts();
                  else document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm bg-[#176B9A] text-white font-semibold text-sm hover:bg-[#49B8D6] hover:text-[#0A1C2E] transition-all duration-150 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C84A]"
              >
                <span>Explore Verified Equipment</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  if (onContact) onContact();
                  else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-white/20 bg-white/5 text-slate-200 font-medium text-sm hover:bg-white/10 hover:border-white/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Request Specifications</span>
              </a>
            </div>
          </div>

          {/* Right Column: Industrial Performance Metrics / Verified Capabilities */}
          <div className="lg:col-span-4 space-y-4 lg:border-l lg:border-white/10 lg:pl-8">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400 pb-2 border-b border-white/10">
              System Engineering Standards
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-xs font-mono">
              <div className="p-4 rounded-sm bg-white/5 border border-white/10 flex items-start gap-3">
                <Gauge className="w-4 h-4 text-[#49B8D6] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-sm">Up to 600 Bar (60 MPa)</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">High-pressure analytical & preparative fluidics</div>
                </div>
              </div>

              <div className="p-4 rounded-sm bg-white/5 border border-white/10 flex items-start gap-3">
                <Microscope className="w-4 h-4 text-[#49B8D6] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-sm">200 – 800 nm DAD Scanning</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">4-wavelength simultaneous acquisition & 3D data</div>
                </div>
              </div>

              <div className="p-4 rounded-sm bg-white/5 border border-white/10 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#E8C84A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-sm">European Manufacturing</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">Direct distribution of certified ECOM spol. s r.o. systems</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar with Scroll Link */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#49B8D6] rounded-full animate-pulse" />
          <span>Post Supplies & Services • Laboratory Instrumentation</span>
        </div>

        <button
          onClick={handleScrollToNext}
          className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors focus:outline-none"
          aria-label="Scroll to company introduction"
        >
          <span className="hidden sm:inline uppercase tracking-wider text-[11px]">System Overview</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#49B8D6] animate-bounce" />
        </button>
      </div>
    </section>
  );
};
