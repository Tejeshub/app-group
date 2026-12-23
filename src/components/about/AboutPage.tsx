import React, { useEffect, useState } from 'react';
import { ArrowRight, FileText, X } from 'lucide-react';
import { updatePageSeo } from '../../utils/seo';

interface AboutPageProps {
  onNavigate: (url: string) => void;
}

const ABOUT_FAQS = [
  {
    question: 'What equipment does APP – BEST SERVICES ASSURED supply?',
    answer:
      'APP – BEST SERVICES ASSURED supplies precision chromatography instruments, analytical HPLC systems, pumps, UV-VIS and refractive index detectors, gradient boxes, autosamplers, column ovens, preparative columns, and chromatography software.',
  },
  {
    question: 'How can I request a quotation or technical inquiry?',
    answer:
      'You can contact our Engineering & Technical Desk at eng@app-group.in or Sales at sales.appscientific@gmail.com, or call +91 86521 48996 / +91 96199 52266.',
  },
  {
    question: 'Where are APP – BEST SERVICES ASSURED offices located?',
    answer:
      'Our Registered Office is at B-11, 01st Floor, Sai Krupa, Charkop Village, M.G. Road, Kandivali (W), Mumbai – 400067, and our Office is at Unit No. 172, 01st Floor, Evershine PCS, Chincholi Bunder, Link Road, Malad (W), Mumbai – 400064, Maharashtra, India.',
  },
  {
    question: 'Are technical specifications and product manuals available?',
    answer:
      'Yes. Each instrument page in our Equipment Catalogue includes technical specifications and downloadable manufacturer PDF documentation where available.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeCertificate, setActiveCertificate] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    updatePageSeo({
      title: 'About Us | APP – BEST SERVICES ASSURED',
      description:
        'Learn about APP – BEST SERVICES ASSURED, an authorized distributor of precision chromatography instruments, analytical HPLC systems, and laboratory equipment in Mumbai, India.',
      path: '/about',
      faqJsonLd: ABOUT_FAQS,
    });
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

      {/* Statutory Registrations & Certificates */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
              Statutory Registrations &amp; Certificates
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43]">
              Verified Government of India Registrations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 bg-[#F7F9FC] border border-slate-200 rounded-xl space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EAF4F7] text-[#0D509B] font-mono text-[11px] font-semibold">
                  MSME / UDYAM
                </div>
                <h3 className="text-lg font-bold text-[#102A43]">
                  Udyam Registration Certificate
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ministry of Micro, Small and Medium Enterprises, Government of India — Micro Enterprise (Services).
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 space-y-3 font-mono text-xs">
                <div className="space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase">Registration Number</div>
                  <div className="font-bold text-[#102A43]">UDYAM-MH-18-0164522</div>
                  <div className="text-slate-500 text-[11px]">Registered: 12/07/2022</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCertificate({
                      title: 'Udyam Registration Certificate',
                      url: '/documents/certificates/udyam-registration-certificate.pdf',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 bg-[#0D509B] text-white text-xs font-mono font-semibold rounded-lg hover:bg-[#176B9A] transition-colors cursor-pointer"
                >
                  <span>View Certificate</span>
                  <FileText className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 bg-[#F7F9FC] border border-slate-200 rounded-xl space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EAF4F7] text-[#0D509B] font-mono text-[11px] font-semibold">
                  DGFT / IEC
                </div>
                <h3 className="text-lg font-bold text-[#102A43]">
                  Importer-Exporter Code (IEC)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Directorate General of Foreign Trade, Ministry of Commerce and Industry — M/s APP (Proprietorship).
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 space-y-3 font-mono text-xs">
                <div className="space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase">IEC Number</div>
                  <div className="font-bold text-[#102A43]">BDOPP0137M</div>
                  <div className="text-slate-500 text-[11px]">Issued: 15/11/2022</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCertificate({
                      title: 'Importer-Exporter Code (IEC)',
                      url: '/documents/certificates/iec-certificate.pdf',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 bg-[#0D509B] text-white text-xs font-mono font-semibold rounded-lg hover:bg-[#176B9A] transition-colors cursor-pointer"
                >
                  <span>View Certificate</span>
                  <FileText className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 bg-[#F7F9FC] border border-slate-200 rounded-xl space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EAF4F7] text-[#0D509B] font-mono text-[11px] font-semibold">
                  GST REG-06
                </div>
                <h3 className="text-lg font-bold text-[#102A43]">
                  GST Registration Certificate
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Government of India Form GST REG-06 — Regular Registration, Trade Name: APP.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 space-y-3 font-mono text-xs">
                <div className="space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase">GSTIN</div>
                  <div className="font-bold text-[#102A43]">27BDOPP0137M1Z4</div>
                  <div className="text-slate-500 text-[11px]">Valid From: 26/09/2017</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCertificate({
                      title: 'GST Registration Certificate',
                      url: '/documents/certificates/gst-registration-certificate.pdf',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 bg-[#0D509B] text-white text-xs font-mono font-semibold rounded-lg hover:bg-[#176B9A] transition-colors cursor-pointer"
                >
                  <span>View Certificate</span>
                  <FileText className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-12 lg:py-16 bg-[#F7F8FA] border-b border-slate-200" aria-label="Frequently Asked Questions">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#176B9A] font-semibold">
              Frequently Asked Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
              Common questions about our equipment &amp; inquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-6 bg-white border border-slate-200 rounded-xl space-y-2.5"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#102A43] leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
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
      {/* In-Page Certificate Modal Viewer (no external redirect, no download button) */}
      {activeCertificate && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveCertificate(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeCertificate.title}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#0D509B] text-white flex items-center justify-between gap-4 shrink-0">
              <div className="font-display font-bold text-sm sm:text-base truncate">
                {activeCertificate.title}
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
                aria-label="Close certificate viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 bg-slate-100">
              <iframe
                src={`${activeCertificate.url}#toolbar=0&navpanes=0`}
                title={activeCertificate.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
