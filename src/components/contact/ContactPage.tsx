import React, { useEffect, useState } from 'react';
import { COMPANY_CONTACT } from '../../data/company';
import { Phone, Mail, MapPin, ExternalLink, ArrowRight, Building2 } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (url: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    COMPANY_CONTACT.locations[0].id
  );

  useEffect(() => {
    document.title = 'Contact | APP Group — Scientific & Laboratory Equipment';
    window.scrollTo(0, 0);
  }, []);

  const activeLocation =
    COMPANY_CONTACT.locations.find((l) => l.id === selectedLocationId) ||
    COMPANY_CONTACT.locations[0];

  return (
    <div className="pt-24 lg:pt-28 pb-24 bg-[#F7F8FA] min-h-screen">
      {/* Header Section */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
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
            <span className="text-[#102A43] font-bold">Contact</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#176B9A] font-semibold">
              <span className="w-2 h-2 rounded-xs bg-[#176B9A]"></span>
              <span>Communication & Physical Locations</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#102A43] tracking-tight leading-[1.08]">
              Contact APP Group
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              Reach out directly by phone or email regarding equipment specifications, product details, or visit our office locations in Malad West and Kandivali West, Mumbai.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Contact Details & Embedded Map */}
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Phone, Email, and Address Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Numbers */}
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-4 shadow-2xs">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="p-2 rounded-xs bg-[#EAF4F7] text-[#176B9A]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                    Telephone Contacts
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">Direct voice lines</span>
                </div>
              </div>

              <ul className="space-y-3 font-mono text-sm">
                {COMPANY_CONTACT.phones.map((phone, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Line {idx + 1}:</span>
                    <a
                      href={`tel:${phone.value}`}
                      className="font-bold text-[#102A43] hover:text-[#176B9A] transition-colors p-1"
                    >
                      {phone.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Email Addresses */}
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-4 shadow-2xs">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="p-2 rounded-xs bg-[#EAF4F7] text-[#176B9A]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                    Email Inquiries
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">Written correspondence</span>
                </div>
              </div>

              <ul className="space-y-4 font-mono text-xs">
                {COMPANY_CONTACT.emails.map((email, idx) => (
                  <li key={idx} className="space-y-1">
                    <span className="text-slate-400 block text-[11px]">{email.label}:</span>
                    <a
                      href={`mailto:${email.address}`}
                      className="font-bold text-sm text-[#102A43] hover:text-[#176B9A] transition-colors block break-all"
                    >
                      {email.address}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Address Cards (2 Locations) */}
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="p-2 rounded-xs bg-[#EAF4F7] text-[#176B9A]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                    Business Addresses
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">Office locations in Mumbai</span>
                </div>
              </div>

              <div className="space-y-4">
                {COMPANY_CONTACT.locations.map((loc, lIdx) => {
                  const isSelected = loc.id === activeLocation.id;
                  return (
                    <div
                      key={loc.id}
                      onClick={() => setSelectedLocationId(loc.id)}
                      className={`p-4 rounded-sm border transition-all cursor-pointer space-y-2 ${
                        isSelected
                          ? 'border-[#176B9A] bg-[#EAF4F7]/40 ring-1 ring-[#176B9A]/30'
                          : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Building2 className={`w-3.5 h-3.5 ${isSelected ? 'text-[#176B9A]' : 'text-slate-400'}`} />
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                            Location {lIdx + 1}: {loc.name}
                          </span>
                        </div>
                        {isSelected && (
                          <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 bg-[#176B9A] text-white rounded-xs">
                            Active on Map
                          </span>
                        )}
                      </div>

                      <div className="text-xs font-mono text-slate-700 leading-relaxed">
                        <div>{loc.line1}</div>
                        <div>{loc.line2}</div>
                        <div>
                          {loc.area}, {loc.city}{loc.pincode ? ` – ${loc.pincode}` : ''}, {loc.country}
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-slate-200/60 text-[11px] font-mono">
                        <span className="text-slate-500">Click to view on map</span>
                        <a
                          href={loc.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-bold text-[#176B9A] hover:underline"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Location Map Frame */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-4 sm:p-6 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200 gap-2">
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43]">
                  Location Map — {activeLocation.name}
                </h2>
                <span className="text-[11px] font-mono text-slate-400">
                  {activeLocation.line1}, {activeLocation.area}
                </span>
              </div>

              {/* Location Switcher Tabs on Map */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-sm">
                {COMPANY_CONTACT.locations.map((loc) => {
                  const isActive = loc.id === activeLocation.id;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => setSelectedLocationId(loc.id)}
                      className={`px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider rounded-xs transition-colors ${
                        isActive
                          ? 'bg-[#102A43] text-white font-bold'
                          : 'text-slate-600 hover:text-[#102A43]'
                      }`}
                    >
                      {loc.name.replace(' Office', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive Map Container */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-slate-100 border border-slate-200 rounded-xs overflow-hidden">
              <iframe
                key={activeLocation.id}
                title={`APP Group Location Map - ${activeLocation.name}`}
                src={activeLocation.embedMapUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-100 gap-2">
              <span>Selected address: {activeLocation.fullFormatted}</span>
              <a
                href={activeLocation.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#176B9A] hover:underline font-bold"
              >
                <span>Get directions on Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

        {/* Closing Catalogue Navigation Banner */}
        <div className="mt-16 p-8 bg-[#102A43] text-white rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold tracking-tight">Looking for equipment specifications?</h3>
            <p className="text-xs font-mono text-slate-300">
              Browse our complete range of analytical HPLC, flash purification, and preparative chromatography systems.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#49B8D6] text-[#0A1C2E] text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#7FC6E6] transition-colors shrink-0"
          >
            <span>Equipment Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
