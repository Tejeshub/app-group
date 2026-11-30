import React, { useEffect } from 'react';
import { COMPANY_CONTACT } from '../../data/company';
import {
  ArrowRight,
  Microscope,
  Layers,
  Cpu,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (url: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'About Us | APP Group — Scientific & Laboratory Equipment';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 lg:pt-28 pb-24 bg-[#F7F8FA] min-h-screen">
      {/* Editorial Header Section */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-20">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumbs" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-500">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#176B9A] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#102A43] font-bold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#176B9A] font-semibold">
                <span className="w-2 h-2 rounded-xs bg-[#176B9A]"></span>
                <span>Equipment & Technical Supply Profile</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#102A43] tracking-tight leading-[1.08]">
                Equipping scientific laboratories with precision chromatography systems.
              </h1>

              <p className="text-base sm:text-xl text-slate-700 font-normal leading-relaxed text-balance">
                APP Group (Post Supplies & Services) supplies chromatography instruments, analytical pumps, fraction collectors, and multi-wavelength UV detection equipment for research and testing laboratories.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 bg-[#F7F8FA] border border-slate-200 rounded-sm space-y-4 font-mono text-xs">
              <div className="text-xs uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-200 font-bold">
                Business Information
              </div>

              <div className="space-y-2.5 text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Trade Identity:</span>
                  <span className="font-bold text-[#102A43]">APP Group</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Entity Name:</span>
                  <span className="font-semibold text-slate-700">Post Supplies & Services</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Equipment Focus:</span>
                  <span className="font-semibold text-[#176B9A]">Liquid Chromatography</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Manufacturer Source:</span>
                  <span className="font-semibold text-slate-700">ECOM spol. s r.o.</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-400">
                Direct inquiry desk:{' '}
                <a href={`mailto:${COMPANY_CONTACT.primaryEmail}`} className="text-[#176B9A] font-bold hover:underline">
                  {COMPANY_CONTACT.primaryEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Narrative Content */}
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 py-16 space-y-20">
        
        {/* Section 1: Equipment Lines */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-[#176B9A] font-bold">
              01 / Equipment Lines
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#102A43] tracking-tight">
              Chromatographic Systems & Detection Optics
            </h2>
            <div className="h-1 w-12 bg-[#E8C84A]" />
            <p className="text-sm text-slate-600 leading-relaxed pt-2">
              Our catalogue offers analytical and preparative systems ranging from isocratic bench units to high-pressure 600 bar HPLC platforms and automated flash purification instruments.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-sm space-y-3 shadow-2xs">
              <div className="p-2.5 rounded-xs bg-[#EAF4F7] text-[#176B9A] w-fit">
                <Microscope className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#102A43]">
                Analytical HPLC Systems
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                60 MPa (8702 psi / 600 bar) configurations featuring analytical pumps (ECP2010H), autosamplers with optional heating/cooling (AS96), Peltier column ovens (ECO2080L), and Clarity chromatography software.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-sm space-y-3 shadow-2xs">
              <div className="p-2.5 rounded-xs bg-[#EAF4F7] text-[#176B9A] w-fit">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#102A43]">
                Preparative Chromatography
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-pressure gradient systems (ECP2050 up to 300 bar) with automatic injection valves, and isocratic systems (ECP2200 up to 250 bar) with manual injection and multi-wavelength DAD detection.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-sm space-y-3 shadow-2xs">
              <div className="p-2.5 rounded-xs bg-[#EAF4F7] text-[#176B9A] w-fit">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#102A43]">
                Flash Purification Systems
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Low-pressure flash platforms with built-in industrial quad-core Linux PCs, 12.1" touchscreens (1024 x 768), triple-head gradient pumps up to 300 mL/min, and ECF2096 fraction collectors.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-sm space-y-3 shadow-2xs">
              <div className="p-2.5 rounded-xs bg-[#EAF4F7] text-[#176B9A] w-fit">
                <Microscope className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#102A43]">
                Diode Array Detection (DAD)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Optical units measuring up to four wavelengths simultaneously from 200 to 800 nm, supporting full spectral scanning and 3D data acquisition.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Equipment Manufacturer Origin */}
        <section className="bg-white border border-slate-200 rounded-sm p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#176B9A] font-bold">
                02 / Manufacturer Origin
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
                ECOM spol. s r.o. Instrumentation
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Product lines supplied by APP Group are manufactured by ECOM spol. s r.o. in the Czech Republic.
              </p>
            </div>

            <div className="lg:col-span-8 p-6 bg-[#F7F8FA] border border-slate-200 rounded-sm space-y-4 text-xs font-mono">
              <div className="text-[#102A43] font-bold text-sm">
                System Specifications & Origin
              </div>
              <p className="text-slate-600 leading-relaxed font-sans">
                The chromatography platforms, detectors (TOY18DAD series), pumps (ECP series), column ovens (ECO series), and fraction collectors (ECF/ECV series) featured in our catalogue are manufactured by ECOM spol. s r.o. (Czech Republic).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 text-slate-700">
                <div>
                  <span className="text-slate-400 block text-[11px]">Country of Origin:</span>
                  <span className="font-bold">Czech Republic</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Primary Manufacturer:</span>
                  <span className="font-bold">ECOM spol. s r.o.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Closing Action Banner */}
        <section className="bg-white border border-slate-200 rounded-sm p-8 lg:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#102A43] tracking-tight">
              Ready to explore our verified instrumentation?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Browse complete analytical HPLC, flash purification, and preparative configurations with verified engineering specifications.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#102A43] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#176B9A] transition-colors"
            >
              <span>View Product Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-slate-300 text-slate-700 text-xs font-mono font-semibold uppercase tracking-wider rounded-sm hover:bg-slate-50 transition-colors"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};
