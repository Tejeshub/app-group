import React, { useEffect } from 'react';
import { COMPANY_CONTACT } from '../../data/company';
import {
  ArrowRight,
  Wrench,
  Shield,
  FileCheck,
  HelpCircle,
  Mail,
  AlertCircle,
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (url: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Services & Technical Support | APP – BEST SERVICES ASSURED';
    window.scrollTo(0, 0);
  }, []);

  // Transparently structured services describing support for supplied chromatography instrumentation
  const services = [
    {
      code: 'SVC-01',
      title: 'Equipment Installation & Hardware Setup',
      category: 'Technical Support',
      statusNotice: 'Subject to company scope confirmation',
      description:
        'Assistance with initial hardware unpacking, unit positioning, solvent line connections, and basic power-on verification for supplied chromatography equipment.',
      scopeOfWork: [
        'Hardware positioning of pumps, detectors, column ovens, and autosamplers',
        'Solvent fluidic connection and initial line priming',
        'Interface cabling setup (Ethernet LAN / RS232)',
      ],
      applicableEquipment: [
        'Analytical HPLC Systems (SYS-60MPA-H)',
        'Low Pressure Flash Workstations (ECS38F-FLASH)',
        'Compact Preparative Gradient Platforms (ECP2050-PREP)',
        'Isocratic Preparative HPLC (ECP2200-ISO)',
      ],
      icon: <Wrench className="w-5 h-5 text-[#176B9A]" />,
    },
    {
      code: 'SVC-02',
      title: 'Hardware Servicing & Parts Replacement',
      category: 'Instrument Maintenance',
      statusNotice: 'Subject to company scope confirmation',
      description:
        'Maintenance assistance and replacement of consumable hardware items such as pump seals, check valves, and optical lamps following manufacturer guidance.',
      scopeOfWork: [
        'Plunger seal and check valve replacement on ECP series pumps',
        'Flow cell inspection on TOY18DAD series optical detectors',
        'Mechanical rack alignment on ECF2096 fraction collectors',
      ],
      applicableEquipment: [
        'ECP series preparative & analytical pumps',
        'TOY18DAD diode array optical detectors',
        'ECF2096 / ECV2010 fraction collectors',
      ],
      icon: <Shield className="w-5 h-5 text-[#176B9A]" />,
    },
    {
      code: 'SVC-03',
      title: 'Software & Driver Configuration Assistance',
      category: 'Software Setup',
      statusNotice: 'Subject to company scope confirmation',
      description:
        'Assistance with workstation setup of software suites provided with ECOM systems (Clarity, QUEEN, ECOMAC).',
      scopeOfWork: [
        'Driver configuration for LAN (Ethernet) and RS232 serial communication',
        'Clarity Chromatography Software setup on laboratory PCs',
        'QUEEN software parameter orientation on embedded touchscreen stations',
      ],
      applicableEquipment: [
        'Clarity Chromatography Station',
        'QUEEN Touchscreen Linux System',
        'ECOMAC Chromatography Drivers',
      ],
      icon: <HelpCircle className="w-5 h-5 text-[#176B9A]" />,
    },
    {
      code: 'SVC-04',
      title: 'Manufacturer Documentation Packages',
      category: 'Documentation',
      statusNotice: 'Supplied with manufacturer deliveries',
      description:
        'Provision of documentation packages, manufacturer user manuals, and qualification templates supplied by ECOM spol. s r.o.',
      scopeOfWork: [
        'Equipment operating manuals and technical schematics',
        'Manufacturer inspection records accompanying new instruments',
      ],
      applicableEquipment: [
        'All supplied ECOM spol. s r.o. systems',
      ],
      icon: <FileCheck className="w-5 h-5 text-[#176B9A]" />,
    },
  ];

  return (
    <div className="pt-24 lg:pt-28 pb-24 bg-[#F7F8FA] min-h-screen">
      {/* Editorial Header Section */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-20">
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
            <span className="text-[#102A43] font-bold">Services & Technical Support</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#176B9A] font-semibold">
                <Wrench className="w-4 h-4 text-[#176B9A]" />
                <span>Technical Support & Services Overview</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#102A43] tracking-tight leading-[1.08]">
                Technical Services & Equipment Support
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed">
                APP Group assists laboratory clients with equipment configuration, hardware placement, replacement parts, and manufacturer software setup for chromatography systems.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-3 font-mono text-xs text-slate-500">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-400">Equipment Type:</span>
                <span className="font-bold text-[#102A43]">Liquid Chromatography</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-400">Software Supported:</span>
                <span className="font-bold text-[#102A43]">Clarity, QUEEN, ECOMAC</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Technical Contact:</span>
                <span className="font-bold text-[#176B9A]">{COMPANY_CONTACT.primaryEmail}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Technical Service Index List */}
      <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Notice on Service Scope Confirmation */}
        <div className="p-4 bg-white border border-slate-200 rounded-sm flex items-start gap-3 text-xs font-mono text-slate-600">
          <AlertCircle className="w-4 h-4 text-[#176B9A] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[#102A43]">Service Scope Notice:</span>{' '}
            Specific technical service availability, on-site commissioning terms, and replacement component availability depend on client location and instrument model. Contact our technical desk to confirm exact support arrangements.
          </div>
        </div>

        {/* Detailed Numbered Technical Service Entries */}
        <div className="space-y-12">
          {services.map((svc) => (
            <article
              key={svc.code}
              className="bg-white border border-slate-200 rounded-sm p-8 lg:p-12 shadow-2xs space-y-8"
            >
              {/* Header Strip */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 border-b border-slate-200 gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#176B9A] bg-[#176B9A]/10 px-2.5 py-1 rounded-xs">
                    {svc.code}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    {svc.category}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-slate-400">
                  {svc.statusNotice}
                </div>
              </div>

              {/* Title & Narrative Description */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xs bg-[#EAF4F7] text-[#176B9A]">
                      {svc.icon}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#102A43] tracking-tight">
                      {svc.title}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans pt-1">
                    {svc.description}
                  </p>
                </div>

                {/* Scope of Technical Work Checklist */}
                <div className="lg:col-span-4 bg-[#F7F8FA] border border-slate-200 rounded-sm p-6 space-y-3">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#102A43] pb-2 border-b border-slate-200">
                    Activity Outline
                  </div>
                  <ul className="space-y-2 text-xs font-mono text-slate-700">
                    {svc.scopeOfWork.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2">
                        <span className="text-[#176B9A] font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applicable Systems */}
                <div className="lg:col-span-3 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold pb-2 border-b border-slate-200">
                    Applicable Equipment
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono text-slate-600">
                    {svc.applicableEquipment.map((eq, eIdx) => (
                      <li key={eIdx} className="flex items-start gap-1.5">
                        <span className="text-[#176B9A]">•</span>
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Consultation Banner */}
        <section className="p-8 lg:p-12 bg-[#102A43] text-white rounded-sm space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7FC6E6]">
              Technical Support Desk
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Have an equipment support or configuration question?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              Contact our engineering desk to discuss hardware setups, communication cabling, or spare parts inquiries for your chromatography instruments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <a
              href={`mailto:${COMPANY_CONTACT.primaryEmail}?cc=${COMPANY_CONTACT.salesEmail}&subject=Laboratory%20Service%20and%20Support%20Inquiry`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#49B8D6] text-[#0A1C2E] text-xs font-mono font-bold uppercase tracking-wider rounded-sm hover:bg-[#7FC6E6] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Engineering Desk ({COMPANY_CONTACT.primaryEmail})</span>
            </a>

            <button
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/20 text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-sm hover:bg-white/10 transition-colors"
            >
              <span>View Supported Equipment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};
