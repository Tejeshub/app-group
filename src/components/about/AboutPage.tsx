import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (url: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'About Us | APP – BEST SERVICES ASSURED';
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    {
      num: '01',
      title: 'Chromatography Solutions',
      detail: 'HPLC columns, consumables, and accessories.',
    },
    {
      num: '02',
      title: 'Analytical Instruments',
      detail: 'UV detectors, flow cells, and related equipment.',
    },
    {
      num: '03',
      title: 'Laboratory Equipment',
      detail: 'Scientific instruments, dosing and washing pumps, and specialised equipment.',
    },
    {
      num: '04',
      title: 'Technical Services',
      detail: 'Installation, maintenance, troubleshooting, and technical support.',
    },
  ];

  const industries = [
    'Pharmaceutical',
    'Biotechnology',
    'Chemical',
    'Food and Beverage',
    'Environmental Testing',
    'Research and Development',
    'Educational Institutions',
    'Industrial Quality Control Laboratories',
  ];

  return (
    <div className="pt-20 lg:pt-24 pb-20 bg-[#F7F8FA] min-h-screen">
      {/* Editorial Header Section */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-20">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumbs" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-500">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#0D509B] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#102A43] font-bold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#0D509B] font-semibold">
                <span className="w-2 h-2 rounded-xs bg-[#0D509B]"></span>
                <span>About Us</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#102A43] tracking-tight leading-[1.08]">
                APP – BEST SERVICES ASSURED
              </h1>

              <p className="text-lg sm:text-2xl text-[#0D509B] font-medium">
                Precision in Science. Excellence in Service.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-3 text-sm text-slate-600">
              <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
                Established
              </div>
              <div className="text-3xl font-bold text-[#102A43] font-display">2017</div>
              <p className="text-xs leading-relaxed text-slate-500">
                Delivering advanced scientific and analytical laboratory solutions across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview & Mission / Vision */}
      <section className="py-14 lg:py-20 border-b border-slate-200">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Company Overview */}
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
                Company Overview
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] leading-snug">
                Scientific and analytical solutions built on reliability and technical support.
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Established in 2017, APP – BEST SERVICES ASSURED is a scientific and analytical solutions company specialising in the supply and servicing of laboratory equipment, analytical instruments, and chromatography solutions. Founded with a vision to provide reliable laboratory products and technical support, we have continuously expanded our product portfolio and capabilities to meet the evolving needs of the scientific and analytical industry.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 bg-white border border-slate-200 rounded-sm space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-bold">
                  Our Mission
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  To deliver quality scientific instruments, advanced laboratory solutions, and dependable technical services that ensure precision, efficiency, and customer satisfaction.
                </p>
              </div>

              <div className="p-6 sm:p-8 bg-white border border-slate-200 rounded-sm space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-bold">
                  Our Vision
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  To become a trusted industry partner recognised for technical excellence, reliable solutions, and lasting customer relationships while keeping pace with advancements in laboratory technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise & Capabilities */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
              Our Expertise & Capabilities
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#102A43]">
              With nearly a decade of industry experience, we offer a wide range of scientific and analytical solutions:
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {capabilities.map((item) => (
              <div
                key={item.num}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-2 font-mono text-xs font-bold text-[#0D509B]">
                  {item.num}
                </div>
                <div className="md:col-span-4 font-display text-lg font-bold text-[#102A43]">
                  {item.title}
                </div>
                <div className="md:col-span-6 text-sm sm:text-base text-slate-600">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve & Commitment */}
      <section className="py-14 lg:py-20 border-b border-slate-200">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
                Industries We Serve
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                We cater to diverse sectors, including pharmaceutical, biotechnology, chemical, food and beverage, environmental testing, research and development, educational institutions, and industrial quality control laboratories.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {industries.map((sector) => (
                  <div
                    key={sector}
                    className="px-4 py-2.5 bg-white border border-slate-200 rounded-xs text-xs font-medium text-[#102A43]"
                  >
                    {sector}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
                  Experience, Partnerships & Commitment
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  Since 2017, our journey has been driven by a commitment to product quality, technical knowledge, and customer-focused service. We value strong professional relationships with manufacturers, technology providers, and customers to deliver reliable and effective solutions. We continuously strive to strengthen our capabilities and uphold high standards of quality, service, and reliability.
                </p>
              </div>

              <div className="p-6 sm:p-8 bg-white border-l-4 border-[#0D509B] border-t border-r border-b border-slate-200 space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-bold">
                  Our Promise
                </div>
                <p className="text-base text-[#102A43] font-medium leading-relaxed">
                  At APP – BEST SERVICES ASSURED, we believe that precision drives progress and dependable service builds trust. We are committed to supporting laboratories and industries with quality products, technical expertise, and solutions they can rely on.
                </p>
                <div className="pt-2 text-xs font-mono font-bold text-[#0D509B]">
                  APP – BEST SERVICES ASSURED — Your Trusted Partner in Scientific & Analytical Solutions.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#102A43]">
              Explore our instrumentation or reach our technical desk.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D509B] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#176B9A] transition-colors"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 bg-white text-[#102A43] text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-slate-50 transition-colors"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
