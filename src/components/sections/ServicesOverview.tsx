import React from 'react';
import { ArrowRight, Wrench, Shield, FileCheck, HelpCircle } from 'lucide-react';

interface ServicesOverviewProps {
  onNavigate?: (url: string) => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({ onNavigate }) => {
  const serviceEntries = [
    {
      number: '01',
      title: 'Equipment Installation & Hardware Setup',
      category: 'Technical Support',
      description:
        'Assistance with initial hardware unpacking, unit positioning, solvent line connections, and basic power-on verification for supplied chromatography equipment.',
      details: [
        'Benchtop space and power supply verification',
        'Fluidic solvent line connection and priming',
        'Interface communication check (Ethernet / RS232)',
      ],
      icon: <Wrench className="w-5 h-5 text-[#176B9A]" />,
      verifiedStatus: 'Hardware Setup',
    },
    {
      number: '02',
      title: 'Hardware Servicing & Parts Replacement',
      category: 'Instrument Maintenance',
      description:
        'Maintenance assistance and replacement of consumable hardware items such as pump seals, check valves, and optical lamps following manufacturer guidance.',
      details: [
        'Plunger seal and check valve replacement',
        'Flow cell optical inspection and cleaning',
        'Fraction collector arm alignment',
      ],
      icon: <Shield className="w-5 h-5 text-[#176B9A]" />,
      verifiedStatus: 'Maintenance Support',
    },
    {
      number: '03',
      title: 'Software & Driver Configuration Assistance',
      category: 'Software Setup',
      description:
        'Assistance with workstation setup of software suites provided with ECOM systems (Clarity, QUEEN, ECOMAC).',
      details: [
        'Driver configuration for LAN and RS232 interfaces',
        'Clarity chromatography software workstation setup',
        'QUEEN software parameter orientation',
      ],
      icon: <HelpCircle className="w-5 h-5 text-[#176B9A]" />,
      verifiedStatus: 'Software Assistance',
    },
    {
      number: '04',
      title: 'Manufacturer Documentation Packages',
      category: 'Documentation',
      description:
        'Provision of documentation packages, manufacturer user manuals, and technical schematics supplied by ECOM spol. s r.o.',
      details: [
        'Manufacturer operating manuals and guides',
        'Inspection records accompanying new instruments',
        'Standard qualification documentation templates',
      ],
      icon: <FileCheck className="w-5 h-5 text-[#176B9A]" />,
      verifiedStatus: 'Manufacturer Materials',
    },
  ];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-white border-b border-slate-200"
      aria-label="Services and Support"
    >
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-200 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#176B9A] font-semibold">
              <span>Technical Services Overview</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#102A43] tracking-tight">
              Equipment support and technical assistance.
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm text-slate-600 font-mono leading-relaxed">
              APP Group provides equipment configuration assistance, replacement parts support, and software guidance for supplied chromatography systems.
            </p>
            <div>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate('/services');
                  else window.location.href = '/services';
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#176B9A] hover:text-[#102A43] transition-colors"
              >
                <span>Open Dedicated Services Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Technical Editorial Index Layout */}
        <div className="divide-y divide-slate-200">
          {serviceEntries.map((svc) => (
            <div
              key={svc.number}
              className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start group hover:bg-slate-50/60 transition-colors px-2 -mx-2 rounded"
            >
              {/* Number and Category */}
              <div className="lg:col-span-3 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl lg:text-3xl font-black text-[#102A43]/40 group-hover:text-[#176B9A] transition-colors">
                    {svc.number}
                  </span>
                  <div className="p-2 rounded-xs bg-[#EAF4F7] text-[#176B9A]">
                    {svc.icon}
                  </div>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  {svc.category}
                </div>
                <span className="inline-block text-[10px] font-mono uppercase px-2 py-0.5 bg-slate-100 text-slate-600 rounded-xs">
                  {svc.verifiedStatus}
                </span>
              </div>

              {/* Title & Core Description */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold text-[#102A43] group-hover:text-[#176B9A] transition-colors">
                  {svc.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {svc.description}
                </p>
              </div>

              {/* Technical Scope Checklist & Action */}
              <div className="lg:col-span-4 space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Activity Outline
                </div>
                <ul className="space-y-1.5 text-xs font-mono text-slate-700">
                  {svc.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <span className="text-[#176B9A] font-bold">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigate) onNavigate('/services');
                      else window.location.href = '/services';
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#176B9A] group-hover:text-[#102A43] hover:underline transition-colors"
                  >
                    <span>View full service protocol scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
