import React, { useState, useEffect } from 'react';
import { Logo } from './common/Logo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (url: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath = '/', onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHomePage = currentPath === '/' || currentPath === '';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ];

  const handleLinkClick = (item: typeof navItems[0]) => {
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(item.href);
    } else {
      window.location.assign(item.href);
    }
  };

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          isScrolled || !isHomePage
            ? 'bg-[#0A1C2E]/95 backdrop-blur-md border-b border-[#176B9A]/30 py-3 shadow-md shadow-black/10'
            : 'bg-[#0A1C2E]/70 backdrop-blur-sm border-b border-white/10 py-4'
        }`}
      >
        <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('/');
              else window.location.href = '/';
            }}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#49B8D6] rounded"
            aria-label="APP Group — Back to Home"
          >
            <Logo className="h-8 sm:h-9" variant="light" showTagline={true} />
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? isHomePage
                    : currentPath.startsWith(item.href);

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item);
                      }}
                      className={`px-3.5 py-1.5 text-xs lg:text-sm font-medium tracking-wide transition-colors duration-150 rounded ${
                        isActive
                          ? 'text-[#49B8D6] bg-white/10 font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="h-4 w-px bg-white/20 mx-3" aria-hidden="true" />

            {/* Direct Contact Action */}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick({ label: 'Contact', href: '/contact' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[#176B9A] text-white text-xs font-semibold hover:bg-[#49B8D6] hover:text-[#0A1C2E] transition-all duration-150 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C84A]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-90" />
            </a>
          </nav>

          {/* Mobile Navigation Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white hover:bg-white/10 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#49B8D6]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-200 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto bg-black/60 backdrop-blur-xs'
            : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className={`absolute top-[64px] left-0 right-0 bg-[#0A1C2E] border-b border-[#176B9A]/40 px-6 py-6 shadow-2xl transition-transform duration-200 ease-out ${
            mobileMenuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <ul className="flex flex-col gap-1 pb-4 border-b border-white/10">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? isHomePage
                  : currentPath.startsWith(item.href);

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item);
                    }}
                    className={`block px-3 py-2.5 text-sm font-medium tracking-wide rounded ${
                      isActive
                        ? 'text-[#49B8D6] bg-white/10 font-semibold'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick({ label: 'Contact', href: '/contact' });
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-sm bg-[#176B9A] text-white font-medium text-xs uppercase tracking-wider hover:bg-[#49B8D6] hover:text-[#0A1C2E] transition-colors"
            >
              <span>Contact APP Group</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
