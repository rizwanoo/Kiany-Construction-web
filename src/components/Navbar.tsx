import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { KianyLogo } from './KianyLogo';
import type { PageRoute } from '../data/brandData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  overDarkHero?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  overDarkHero = true,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'remodeling' | 'handyman' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightSurface = scrolled || !overDarkHero;
  const linkColorClass = isLightSurface
    ? 'text-[#28353B] hover:text-[#105C61]'
    : 'text-white hover:text-[#F1D329]';

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isLightSurface
          ? 'bg-[#FAF8F2]/95 backdrop-blur-md shadow-[0_6px_28px_rgba(41,52,58,0.08)] border-b border-[#29343A]/10 py-2.5'
          : 'bg-gradient-to-b from-[#29343A]/70 via-[#29343A]/35 to-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Prominent Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1D329] rounded-xl"
          aria-label="Kiany Construction Home"
        >
          <KianyLogo variant={isLightSurface ? 'light-bg' : 'dark-bg'} size="navbar" />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-bold tracking-tight"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            data-active={currentRoute === '/'}
            className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors ${linkColorClass}`}
          >
            Home
          </a>

          {/* Remodeling Dropdown (hover bridge pt-3 prevents cursor gap) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('remodeling')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('/remodeling')}
              onFocus={() => setOpenMenu('remodeling')}
              data-active={currentRoute === '/remodeling'}
              aria-expanded={openMenu === 'remodeling'}
              className={`nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${linkColorClass}`}
            >
              <span>Remodeling</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openMenu === 'remodeling' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'remodeling' && (
              <div className="absolute left-0 top-full pt-3 w-64">
                <div className="rounded-2xl bg-white shadow-[0_18px_40px_rgba(41,52,58,0.16)] border border-[#29343A]/10 p-2">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/remodeling', 'kitchens')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#28353B] hover:bg-[#EDF2F3] hover:text-[#105C61] transition-colors cursor-pointer"
                  >
                    Kitchen Remodeling
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/remodeling', 'bathrooms')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#28353B] hover:bg-[#EDF2F3] hover:text-[#105C61] transition-colors cursor-pointer"
                  >
                    Bathroom Renovations
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/remodeling', 'interiors')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#28353B] hover:bg-[#EDF2F3] hover:text-[#105C61] transition-colors cursor-pointer"
                  >
                    Interior Renovations &amp; Millwork
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/remodeling', 'transformations')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#147F80] hover:bg-[#FAF8F2] transition-colors cursor-pointer"
                  >
                    Transformation Studies →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Handyman Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('handyman')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('/handyman')}
              onFocus={() => setOpenMenu('handyman')}
              data-active={currentRoute === '/handyman'}
              aria-expanded={openMenu === 'handyman'}
              className={`nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${linkColorClass}`}
            >
              <span>Handyman</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openMenu === 'handyman' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'handyman' && (
              <div className="absolute left-0 top-full pt-3 w-64">
                <div className="rounded-2xl bg-white shadow-[0_18px_40px_rgba(41,52,58,0.16)] border border-[#29343A]/10 p-2">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/handyman', 'finish-carpentry')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#28353B] hover:bg-[#EDF2F3] hover:text-[#105C61] transition-colors cursor-pointer"
                  >
                    Finish Carpentry &amp; Doors
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/handyman', 'interior-repairs')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#28353B] hover:bg-[#EDF2F3] hover:text-[#105C61] transition-colors cursor-pointer"
                  >
                    Drywall &amp; Interior Painting
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/handyman', 'home-upgrades')}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#28353B] hover:bg-[#EDF2F3] hover:text-[#105C61] transition-colors cursor-pointer"
                  >
                    Hardware &amp; Home Improvements
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/work');
            }}
            data-active={currentRoute === '/work'}
            className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors ${linkColorClass}`}
          >
            Our Work
          </a>

          <a
            href="/work#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/work', 'contact');
            }}
            className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors ${linkColorClass}`}
          >
            About &amp; Contact
          </a>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/work#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/work', 'contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F1D329] hover:bg-[#ffe142] text-[#29343A] font-extrabold text-xs tracking-wide uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#105C61]"
          >
            <span>Get Your Project Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl transition-colors cursor-pointer ${
              isLightSurface
                ? 'bg-[#EDF2F3] text-[#29343A] hover:bg-[#E8D9C3]'
                : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F2] border-t border-[#29343A]/10 shadow-xl px-5 py-5 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`w-full text-left px-4 py-3 rounded-xl font-bold text-base transition-colors cursor-pointer ${
              currentRoute === '/'
                ? 'bg-[#105C61] text-white'
                : 'text-[#28353B] hover:bg-[#EDF2F3]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/remodeling')}
            className={`w-full text-left px-4 py-3 rounded-xl font-bold text-base transition-colors cursor-pointer ${
              currentRoute === '/remodeling'
                ? 'bg-[#105C61] text-white'
                : 'text-[#28353B] hover:bg-[#EDF2F3]'
            }`}
          >
            Home Remodeling
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/handyman')}
            className={`w-full text-left px-4 py-3 rounded-xl font-bold text-base transition-colors cursor-pointer ${
              currentRoute === '/handyman'
                ? 'bg-[#105C61] text-white'
                : 'text-[#28353B] hover:bg-[#EDF2F3]'
            }`}
          >
            Handyman Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/work')}
            className={`w-full text-left px-4 py-3 rounded-xl font-bold text-base transition-colors cursor-pointer ${
              currentRoute === '/work'
                ? 'bg-[#105C61] text-white'
                : 'text-[#28353B] hover:bg-[#EDF2F3]'
            }`}
          >
            Our Work, About &amp; Contact
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('/work', 'contact')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F1D329] text-[#29343A] font-extrabold text-sm uppercase tracking-wide cursor-pointer"
            >
              <span>Get Your Project Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
