import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutPreviewProps {
  onNavigate?: (url: string) => void;
}

export const AboutPreview: React.FC<AboutPreviewProps> = ({ onNavigate }) => {
  return (
    <section
      className="py-20 lg:py-28 bg-[#0A1C2E] text-white border-b border-[#176B9A]/30"
      aria-label="About Us Profile"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Technical Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 sm:p-10 rounded-sm bg-[#102A43] border border-[#176B9A]/40 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-widest text-[#7FC6E6]">
                  Equipment Lines
                </span>
                <span className="w-2 h-2 rounded-xs bg-[#E8C84A]" />
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-start gap-3 text-slate-300">
                  <span className="text-[#49B8D6] font-bold">01</span>
                  <div>
                    <div className="font-bold text-white">Chromatography Platforms</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">High-pressure analytical HPLC and preparative purifications</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-300">
                  <span className="text-[#49B8D6] font-bold">02</span>
                  <div>
                    <div className="font-bold text-white">Modular Instrumentation</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Pumps, column ovens, autosamplers, and DAD detectors</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-300">
                  <span className="text-[#49B8D6] font-bold">03</span>
                  <div>
                    <div className="font-bold text-white">European Manufacturer Source</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Systems manufactured by ECOM spol. s r.o. (Czech Republic)</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Origin: Czech Republic (ECOM)</span>
                <span>Post Supplies & Services</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Mission & Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7FC6E6]">
              <span>About APP Group</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.12]">
              Supplying precision chromatography instrumentation for laboratory environments.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              APP Group (Post Supplies & Services) provides analytical chemists, research scientists, and testing facilities with reliable chromatography instruments and optical detection equipment.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Whether configuring an analytical HPLC stack with cooling autosamplers or deploying a compact preparative flash station with 3D diode array scanning, our team assists you in selecting the right equipment configuration.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate('/about');
                  else window.location.href = '/about';
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#176B9A] text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[#49B8D6] hover:text-[#0A1C2E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate('/products');
                  else window.location.href = '/products';
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-white/20 text-slate-300 text-xs font-mono font-semibold uppercase tracking-wider hover:bg-white/10 transition-colors"
              >
                <span>Browse Equipment</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
