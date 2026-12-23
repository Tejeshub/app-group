import React, { useEffect, useState } from 'react';
import { COMPANY_CONTACT, type OfficeLocation } from '../../data/company';
import { Phone, Mail, MapPin, Globe, ExternalLink, Copy, Check } from 'lucide-react';
import { updatePageSeo } from '../../utils/seo';

interface ContactPageProps {
  onNavigate: (url: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [activeLocation, setActiveLocation] = useState<OfficeLocation>(COMPANY_CONTACT.locations[0]);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    updatePageSeo({
      title: `Contact Us | ${COMPANY_CONTACT.name}`,
      description:
        'Contact APP – BEST SERVICES ASSURED in Mumbai for analytical HPLC systems, chromatography instruments, technical support, and equipment quotations.',
      path: '/contact',
    });
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="pt-16 lg:pt-24 pb-8 lg:pb-20 bg-[#F7F8FA] min-h-screen">
      {/* Editorial Header */}
      <section className="bg-white border-b border-slate-200 py-4 lg:py-16">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumbs" className="hidden sm:flex mb-6 items-center gap-2 text-xs font-mono text-slate-500">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#0D509B] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#102A43] font-bold">Contact</span>
          </nav>

          <div className="max-w-3xl space-y-1 sm:space-y-3">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
              <span className="w-2 h-2 rounded-xs bg-[#0D509B]" />
              <span>Contact Us</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#102A43] tracking-tight">
              Get in Touch
            </h1>
            <p className="hidden sm:block text-base lg:text-lg text-slate-600 leading-relaxed">
              Reach our Mumbai offices for analytical instrumentation, chromatography solutions, and technical support.
            </p>
          </div>
        </div>
      </section>

      {/* Equal-Height Two-Column Contact & Map Section */}
      <section className="py-4 lg:py-16">
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-stretch">
            
            {/* Left Column: Official Contact Information */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 lg:p-8 space-y-4 lg:space-y-8">
              <div className="space-y-4 lg:space-y-8">
                {/* Office Addresses (desktop only; mobile uses the segmented switcher + map) */}
                <div className="hidden lg:block space-y-4">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-bold pb-2 border-b border-slate-200">
                    Office Locations
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {COMPANY_CONTACT.locations.map((loc) => {
                      const isSelected = activeLocation.id === loc.id;
                      return (
                        <div
                          key={loc.id}
                          onClick={() => setActiveLocation(loc)}
                          className={`p-4 rounded-sm border transition-all cursor-pointer space-y-2 ${
                            isSelected
                              ? 'border-[#0D509B] bg-[#F2F9FB]'
                              : 'border-slate-200 bg-[#F7F8FA] hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-display font-bold text-sm text-[#102A43]">
                            <MapPin className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#0D509B]' : 'text-slate-400'}`} />
                            <span>{loc.name}</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {loc.fullFormatted}
                          </p>
                          <a
                            href={loc.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#0D509B] hover:underline pt-1"
                          >
                            <span>Open in Google Maps</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Direct Contact: Phones, Emails & Website */}
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#0D509B] font-bold pb-2 border-b border-slate-200">
                    Direct Contact
                  </div>

                  {/* Phones (2-col on mobile & desktop) */}
                  <div className="grid grid-cols-2 gap-2">
                    {COMPANY_CONTACT.phones.map((phone) => (
                      <a
                        key={phone.value}
                        href={`tel:${phone.value}`}
                        className="flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-[#F2F6FA] border border-slate-200/80 text-[11px] sm:text-sm font-mono font-semibold text-[#102A43] hover:border-[#0D509B] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0D509B] shrink-0" />
                        <span className="truncate">{phone.display}</span>
                      </a>
                    ))}
                  </div>

                  {/* Emails (2-col on mobile & desktop) */}
                  <div className="grid grid-cols-2 gap-2">
                    {COMPANY_CONTACT.emails.map((email) => (
                      <a
                        key={email.address}
                        href={`mailto:${email.address}`}
                        className="flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-[#F2F6FA] border border-slate-200/80 text-[11px] sm:text-sm font-medium text-[#102A43] hover:border-[#0D509B] transition-colors min-w-0"
                      >
                        <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0D509B] shrink-0" />
                        <span className="truncate">{email.address}</span>
                      </a>
                    ))}
                  </div>

                  {/* Website */}
                  <a
                    href={COMPANY_CONTACT.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] border border-slate-200/80 text-xs sm:text-sm font-mono font-semibold text-[#0D509B] hover:border-[#0D509B] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Globe className="w-4 h-4 shrink-0" />
                      <span>{COMPANY_CONTACT.websiteDisplay}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Statutory Registrations: GSTIN & IEC Code */}
              <div className="pt-5 border-t border-slate-200 grid grid-cols-2 gap-3">
                <div className="p-3.5 bg-[#F7F8FA] border border-slate-200 rounded-xs flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">GSTIN</div>
                    <div className="text-xs font-mono font-bold text-[#102A43] mt-0.5 select-all">
                      {COMPANY_CONTACT.gstin}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('gstin', COMPANY_CONTACT.gstin)}
                    className="p-1.5 text-slate-500 hover:text-[#0D509B] transition-colors"
                    aria-label="Copy GSTIN"
                  >
                    {copiedField === 'gstin' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="p-3.5 bg-[#F7F8FA] border border-slate-200 rounded-xs flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">IEC Code</div>
                    <div className="text-xs font-mono font-bold text-[#102A43] mt-0.5 select-all">
                      {COMPANY_CONTACT.iecCode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('iec', COMPANY_CONTACT.iecCode)}
                    className="p-1.5 text-slate-500 hover:text-[#0D509B] transition-colors"
                    aria-label="Copy IEC Code"
                  >
                    {copiedField === 'iec' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Map with Segmented Pin Switcher */}
            <div className="lg:col-span-6 flex flex-col bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
              {/* Segmented Pill Switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F1F5F9] rounded-xl">
                {COMPANY_CONTACT.locations.map((loc) => {
                  const isSelected = activeLocation.id === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setActiveLocation(loc)}
                      className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                        isSelected
                          ? 'bg-[#0D509B] text-white shadow-xs'
                          : 'text-slate-600 hover:text-[#102A43]'
                      }`}
                    >
                      {loc.name}
                    </button>
                  );
                })}
              </div>

              {/* Active Pin Address */}
              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeLocation.fullFormatted}
              </div>

              {/* Embedded Map Frame with Floating Open in Maps Pill */}
              <div className="relative flex-1 min-h-[190px] sm:min-h-[300px] w-full bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                <a
                  href={activeLocation.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0D509B] text-white text-xs font-mono font-semibold shadow-md hover:bg-[#176B9A] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <iframe
                  key={activeLocation.id}
                  title={`${activeLocation.name} — ${activeLocation.fullFormatted}`}
                  src={activeLocation.embedMapUrl}
                  className="w-full h-full min-h-[190px] sm:min-h-[300px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
