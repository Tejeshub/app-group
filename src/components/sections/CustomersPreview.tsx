import React from 'react';

interface CustomerItem {
  name: string;
  logoUrl?: string;
  sourceUrl?: string;
}

/**
 * Official Customer List for APP – BEST SERVICES ASSURED.
 * Note: Per brand guidelines, only authentic official logos from each organisation's
 * official website/brand resources may be used. Where an official logo asset is not
 * locally verified, a clean typographic wordmark is rendered.
 */
const OFFICIAL_CUSTOMERS: CustomerItem[] = [
  { name: 'PIRAMAL PHARMA LTD' },
  { name: 'BIOCON LTD' },
  { name: 'USV Private Limited' },
  { name: 'CONCORD BIOTECH LIMITED' },
  { name: 'SUN PHARMACEUTICAL INDUSTRIES LTD' },
  { name: 'Polypeptide Laboratories Pvt. Ltd' },
  { name: 'CIPLA LIMITED' },
  { name: 'Indian Institute of Technology Bombay (POWAI)' },
];

export const CustomersPreview: React.FC = () => {
  return (
    <section
      id="customers"
      className="py-16 lg:py-24 bg-white border-b border-slate-200"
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
              Trusted by leading pharmaceutical, biotech & research institutions.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OFFICIAL_CUSTOMERS.map((customer) => (
            <div
              key={customer.name}
              className="flex items-center justify-center min-h-[104px] p-6 bg-[#F7F8FA] border border-slate-200 rounded-sm text-center hover:border-[#0D509B]/50 transition-colors"
            >
              {customer.logoUrl ? (
                <img
                  src={customer.logoUrl}
                  alt={customer.name}
                  className="max-h-12 w-auto object-contain"
                  loading="lazy"
                />
              ) : (
                <span className="font-display font-semibold text-sm sm:text-base text-[#102A43] tracking-tight leading-snug">
                  {customer.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
