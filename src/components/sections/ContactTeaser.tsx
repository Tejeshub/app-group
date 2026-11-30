import React from 'react';
import { COMPANY_CONTACT } from '../../data/company';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

interface ContactTeaserProps {
  onNavigate?: (url: string) => void;
}

export const ContactTeaser: React.FC<ContactTeaserProps> = ({ onNavigate }) => {
  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/contact');
    } else {
      window.location.href = '/contact';
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-white"
      aria-label="Direct Technical Inquiry"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Action */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#176B9A] font-semibold">
              <span className="w-2 h-2 bg-[#176B9A] rounded-xs" />
              <span>Direct Quotation & Technical Inquiry</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#102A43] tracking-tight leading-[1.08]">
              Request an instrument configuration or laboratory consultation.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Speak directly with an APP Group technical specialist regarding your chromatography requirements, pressure limits, column formats, or detector optics. We provide detailed system quotes and application guidance.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="/contact"
                onClick={handleContactClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-sm bg-[#102A43] text-white font-semibold text-sm hover:bg-[#176B9A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102A43]"
              >
                <span>Go to Contact Page</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${COMPANY_CONTACT.primaryEmail}?cc=${COMPANY_CONTACT.salesEmail}&subject=Laboratory%20Specification%20Inquiry`}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-sm border border-slate-300 text-slate-700 font-mono text-xs uppercase tracking-wider hover:bg-slate-50 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#176B9A]" />
                <span>Email Engineering Desk</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Details & Office Notices */}
          <div className="lg:col-span-5 p-8 bg-[#F7F8FA] border border-slate-200 rounded-sm space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-500 pb-3 border-b border-slate-200 font-bold">
              Post Supplies & Services Inquiry Desk
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#176B9A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#102A43]">Telephone Contacts</div>
                  {COMPANY_CONTACT.phones.map((phone, idx) => (
                    <div key={idx}>
                      <a href={`tel:${phone.value}`} className="text-slate-600 hover:text-[#176B9A]">
                        {phone.display}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#176B9A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#102A43]">Engineering & Sales Inquiries</div>
                  <a href={`mailto:${COMPANY_CONTACT.primaryEmail}`} className="text-slate-600 hover:text-[#176B9A] block">
                    {COMPANY_CONTACT.primaryEmail}
                  </a>
                  <a href={`mailto:${COMPANY_CONTACT.salesEmail}`} className="text-slate-500 hover:text-[#176B9A] text-[11px] block mt-0.5">
                    {COMPANY_CONTACT.salesEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#176B9A] shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <div className="font-bold text-[#102A43]">Business Addresses (Mumbai)</div>
                  {COMPANY_CONTACT.locations.map((loc) => (
                    <div key={loc.id} className="text-slate-600 text-[11px] leading-relaxed">
                      <span className="font-semibold text-slate-800">{loc.name}:</span>{' '}
                      {loc.fullFormatted}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 text-[11px] font-mono text-slate-400">
              Direct consultation response time: Within 24 business hours.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
