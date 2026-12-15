import React from 'react';
import { Logo } from './common/Logo';
import { DitherGridCanvas } from './hero/DitherGridCanvas';
import { COMPANY_CONTACT } from '../data/company';
import { Mail, Phone, MapPin, ArrowUp, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate?: (url: string) => void;
}

const CURRENT_YEAR = 2026;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      window.location.href = href;
    }
  };

  return (
    <footer
      className="relative bg-[#0D509B] text-white overflow-hidden pt-20 pb-12 border-t border-white/20"
      aria-label="Site Footer"
    >
      {/* Matching Homepage Dither Grid Background */}
      <div className="absolute inset-0 opacity-75 mix-blend-screen pointer-events-none">
        <DitherGridCanvas interactive={true} />
      </div>
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0D509B]/80 via-[#176B9A]/40 to-[#0D509B]/90"
        aria-hidden="true"
      />
      {/* 
        Subtle Illumination Beam Effect (Beam Wordmark Footer reference)
        Slow, elegant radial illumination with controlled cyan/blue grading
      */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-[#49B8D6]/20 via-[#176B9A]/10 to-transparent blur-3xl pointer-events-none rounded-full"
        aria-hidden="true"
      />
      <div 
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#49B8D6]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand and Mission Column */}
          <div className="lg:col-span-5 space-y-6">
            <Logo className="h-9" variant="light" showTagline={true} />
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed font-sans">
              Supplying precision analytical and scientific laboratory equipment. Dedicated to quality, calibration reliability, and long-term research partnerships.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#7FC6E6]">
              <span className="w-2 h-2 rounded-full bg-[#E8C84A]"></span>
              <span>Engineering precision in every analysis</span>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#7FC6E6]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-mono text-slate-300">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/products" onClick={(e) => handleLink(e, '/products')} className="hover:text-white transition-colors">
                  Equipment Catalogue
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#7FC6E6]">
              Contact Details & Locations
            </h4>
            <ul className="space-y-3.5 text-xs font-mono text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#49B8D6] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {COMPANY_CONTACT.phones.map((phone, idx) => (
                    <a key={idx} href={`tel:${phone.value}`} className="hover:text-white block">
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#49B8D6] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a href={`mailto:${COMPANY_CONTACT.primaryEmail}`} className="hover:text-white block">
                    {COMPANY_CONTACT.primaryEmail}
                  </a>
                  <a href={`mailto:${COMPANY_CONTACT.salesEmail}`} className="text-slate-400 hover:text-white block text-[11px]">
                    {COMPANY_CONTACT.salesEmail}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#49B8D6] shrink-0 mt-0.5" />
                <div className="space-y-2.5">
                  {COMPANY_CONTACT.locations.map((loc) => (
                    <div key={loc.id} className="space-y-0.5">
                      <span className="text-white font-bold block">{loc.name}:</span>
                      <span className="text-slate-300 block">{loc.fullFormatted}</span>
                      <a
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#49B8D6] hover:underline text-[11px]"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* 
          Large APP GROUP Wordmark Display
          Inspired by Beam Wordmark Footer reference
        */}
        <div className="relative pt-12 pb-8 flex flex-col items-center justify-center select-none overflow-hidden">
          <div 
            className="text-[5.2vw] sm:text-[5.4vw] lg:text-[5.5vw] whitespace-nowrap font-black tracking-tighter leading-none font-mono text-center bg-gradient-to-b from-white/45 via-white/25 to-white/10 bg-clip-text text-transparent hover:from-white/60 transition-all duration-700"
            aria-hidden="true"
          >
            APP - BEST SERVICE ASSURED
          </div>
        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {CURRENT_YEAR} APP Group. All rights reserved. Scientific & Laboratory Equipment.</p>
          
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-sm border border-white/10 hover:border-white/30"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
