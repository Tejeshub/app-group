import React from 'react';
import { Microscope, Layers, Cpu } from 'lucide-react';

export const CompanyIntro: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white border-b border-slate-200"
      aria-label="Company Introduction & Technical Standard"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Asymmetrical Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-16 border-b border-slate-200">
          
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#176B9A] font-semibold">
              <span className="w-2 h-2 rounded-xs bg-[#176B9A]"></span>
              <span>Organization Profile</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#102A43] tracking-tight leading-[1.1]">
              Analytical precision for demanding scientific environments.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed">
            <p className="text-xl sm:text-2xl text-[#102A43] font-medium leading-snug">
              APP Group (Post Supplies & Services) supplies chromatography, optical detection, and preparative purification instrumentation.
            </p>

            <p className="text-slate-600">
              From analytical HPLC and automated low-pressure flash workstations to compact preparative gradient purifications, our focus is providing dependable instrumentation built to exact engineering specifications.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-slate-500">
              <div>
                <span className="font-bold text-[#102A43]">Equipment Focus:</span> Chromatography & Optical Detection
              </div>
              <div className="hidden sm:block text-slate-300">|</div>
              <div>
                <span className="font-bold text-[#102A43]">Instrument Manufacturer:</span> ECOM spol. s r.o. (Czech Republic)
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Operating Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xs bg-slate-100 text-[#176B9A]">
                <Layers className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                01 / Fluidics
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#102A43]">
              Modular Pumping Systems
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Analytical and preparative pumps designed for stable fluid delivery up to 600 bar across isocratic, gradient, and flash separation setups.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xs bg-slate-100 text-[#176B9A]">
                <Microscope className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                02 / Optics
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#102A43]">
              Multi-Wavelength DAD Detection
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Diode array detectors measuring up to four wavelengths simultaneously from 200 to 800 nm, capturing spectral data during real-time runs.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xs bg-slate-100 text-[#176B9A]">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                03 / Control
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#102A43]">
              Integrated System Control
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Support for dedicated chromatography software platforms including Clarity, QUEEN (touchscreen Linux), and ECOMAC workstation environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
