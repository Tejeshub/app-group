import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutPreviewProps {
  onNavigate?: (url: string) => void;
}

export const AboutPreview: React.FC<AboutPreviewProps> = ({ onNavigate }) => {
  return (
    <section
      className="py-16 lg:py-24 bg-[#F7F8FA] text-[#102A43] border-b border-slate-200"
      aria-label="About Us Profile"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Technical Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 sm:p-10 rounded-sm bg-white border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <span className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-bold">
                  Core Capabilities
                </span>
                <span className="w-2 h-2 rounded-xs bg-[#E8C84A]" />
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#0D509B] font-bold">01</span>
                  <div>
                    <div className="font-bold text-[#102A43]">Chromatography Solutions</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">HPLC columns, consumables, and accessories</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#0D509B] font-bold">02</span>
                  <div>
                    <div className="font-bold text-[#102A43]">Analytical Instruments</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">UV detectors, flow cells, and related equipment</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#0D509B] font-bold">03</span>
                  <div>
                    <div className="font-bold text-[#102A43]">Technical Services</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Installation, maintenance, troubleshooting, and technical support</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex items-center justify-between">
                <span>Established in 2017</span>
                <span>APP – BEST SERVICES ASSURED</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Mission & Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
              <span>About APP – BEST SERVICES ASSURED</span>
            </div>

            <h2 className="font-['Manrope',sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.12]">
              Precision in Science. Excellence in Service.
            </h2>

            <p className="font-['Inter',sans-serif] font-normal text-slate-700 text-base sm:text-lg leading-relaxed">
              Established in 2017, APP – BEST SERVICES ASSURED delivers advanced scientific and analytical laboratory solutions, specialising in chromatography instruments, laboratory equipment, and technical services.
            </p>

            <p className="font-['Inter',sans-serif] font-normal text-slate-600 text-sm sm:text-base leading-relaxed">
              We combine quality products, technical expertise, and a commitment to excellence to support laboratories and industries with precision, performance, and reliability. Empowering Laboratories. Delivering Excellence.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate('/about');
                  else window.location.href = '/about';
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#0D509B] text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[#176B9A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D509B]"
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
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-slate-300 bg-white text-[#102A43] text-xs font-mono font-semibold uppercase tracking-wider hover:bg-slate-50 transition-colors"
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
