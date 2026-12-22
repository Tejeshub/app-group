import React from 'react';

interface CustomerItem {
  name: string;
  logoUrl?: string;
  sourceUrl?: string;
}

/**
 * Official Customer List for APP – BEST SERVICES ASSURED.
 * Official logos sourced from each organisation's official website where publicly accessible.
 * Organisations whose servers block automated asset retrieval retain clean typographic wordmarks.
 */
const OFFICIAL_CUSTOMERS: CustomerItem[] = [
  { name: 'PIRAMAL PHARMA LTD', logoUrl: '/customers/piramal.svg', sourceUrl: 'https://www.piramal.com/' },
  { name: 'BIOCON LTD' },
  { name: 'USV Private Limited', logoUrl: '/customers/usv.svg', sourceUrl: 'https://www.usvindia.com/' },
  { name: 'CONCORD BIOTECH LIMITED', logoUrl: '/customers/concord.webp', sourceUrl: 'https://www.concordbiotech.com/' },
  { name: 'SUN PHARMACEUTICAL INDUSTRIES LTD' },
  { name: 'Polypeptide Laboratories Pvt. Ltd' },
  { name: 'CIPLA LIMITED' },
  { name: 'Indian Institute of Technology Bombay (POWAI)', logoUrl: '/customers/iitb.png', sourceUrl: 'https://www.iitb.ac.in/' },
];

export const CustomersPreview: React.FC = () => {
  const marqueeItems = [...OFFICIAL_CUSTOMERS, ...OFFICIAL_CUSTOMERS];

  return (
    <section
      id="customers"
      className="py-16 lg:py-24 bg-white border-b border-slate-200 overflow-hidden"
      aria-label="Our Customers"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0D509B] font-semibold">
              <span className="w-2 h-2 rounded-xs bg-[#0D509B]" />
              <span>Our Customers</span>
            </div>
            <h2 className="font-['Manrope',sans-serif] text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight">
              Trusted by leading pharmaceutical, biotech &amp; research institutions.
            </h2>
          </div>
        </div>

        {/* Smooth Infinite Marquee Strip (pauses on hover, respects reduced motion) */}
        <div className="relative group">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
            aria-hidden="true"
          />

          <div className="flex w-max will-change-transform animate-customer-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center gap-6 py-3">
            {marqueeItems.map((customer, idx) => (
              <div
                key={`${customer.name}-${idx}`}
                className="group/card flex items-center justify-center w-[240px] sm:w-[270px] h-[112px] p-6 bg-white border border-[#DFE7F0] rounded-xl text-center shrink-0 shadow-xs transition-all duration-300 ease-out hover:border-[#24B6E5]/60 hover:shadow-[0_12px_28px_rgba(18,52,91,0.1)] hover:-translate-y-1.5"
              >
                {customer.logoUrl ? (
                  <img
                    src={customer.logoUrl}
                    alt={customer.name}
                    className="max-h-14 max-w-[190px] w-auto object-contain transition-transform duration-300 group-hover/card:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-display font-semibold text-sm sm:text-base text-[#12345B] tracking-tight leading-snug transition-colors duration-300 group-hover/card:text-[#174B91]">
                    {customer.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
