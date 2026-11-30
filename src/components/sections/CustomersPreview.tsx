import React from 'react';

export const CustomersPreview: React.FC = () => {
  // Verified sectors served by APP Group equipment
  const sectors = [
    {
      code: 'SEC-01',
      title: 'Pharmaceutical & Drug Discovery',
      detail: 'Analytical purity verification, API characterization & stability assays',
    },
    {
      code: 'SEC-02',
      title: 'Academic & University Research',
      detail: 'Synthetic chemistry laboratories, bio-organic research & peptide isolation',
    },
    {
      code: 'SEC-03',
      title: 'Chemical & Polymer Synthesis',
      detail: 'Reaction monitoring, molecular weight distribution & process scale-up',
    },
    {
      code: 'SEC-04',
      title: 'Environmental & Water Quality',
      detail: 'Trace pollutant profiling, pesticide screening & effluent testing',
    },
    {
      code: 'SEC-05',
      title: 'Food & Agricultural Testing',
      detail: 'Nutritional analysis, quality control & residual contaminant assays',
    },
  ];

  return (
    <section
      className="py-16 lg:py-20 bg-[#F7F8FA] border-b border-slate-200"
      aria-label="Target Laboratory Sectors"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-300 gap-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#176B9A] font-bold">
            Target Laboratory Sectors
          </span>
          <span className="text-xs font-mono text-slate-500">
            Field Applications for HPLC, Flash & Preparative Instrumentation
          </span>
        </div>

        {/* Industrial Index Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {sectors.map((sec) => (
            <div
              key={sec.code}
              className="p-5 bg-white border border-slate-200 rounded-sm space-y-2 hover:border-[#176B9A] transition-colors"
            >
              <div className="font-mono text-[11px] text-[#176B9A] font-bold">
                {sec.code}
              </div>
              <h3 className="font-bold text-sm text-[#102A43] leading-snug">
                {sec.title}
              </h3>
              <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                {sec.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
