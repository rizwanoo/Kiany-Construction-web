import React from 'react';
import { ArrowRight, Instagram, Mail, MapPin } from 'lucide-react';
import { KianyLogo } from './KianyLogo';
import { BRAND_INFO, type PageRoute } from '../data/brandData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#29343A] text-white pt-16 pb-10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Conversion Strip */}
        <div className="rounded-3xl bg-[#105C61] p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F1D329] mb-2">
              {BRAND_INFO.regionLabel}
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              Your Next Home Upgrade Starts Here.
            </h2>
          </div>
          <a
            href="/work#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work', 'contact');
            }}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#F1D329] hover:bg-[#ffe142] text-[#29343A] font-extrabold text-sm uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 shrink-0 whitespace-nowrap"
          >
            <span>Let&apos;s Transform Your Home</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
              aria-label="Kiany Construction Home"
            >
              <KianyLogo variant="dark-bg" size="footer" />
            </a>
            <p className="text-sm sm:text-base text-[#EDF2F3]/80 max-w-md leading-relaxed">
              Residential remodeling and dependable handyman services serving homeowners across Orange County, California.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-[0.14em] text-[#F1D329]">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold text-[#EDF2F3]/85">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-[#F1D329] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/remodeling"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/remodeling');
                  }}
                  className="hover:text-[#F1D329] transition-colors"
                >
                  Home Remodeling
                </a>
              </li>
              <li>
                <a
                  href="/handyman"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/handyman');
                  }}
                  className="hover:text-[#F1D329] transition-colors"
                >
                  Handyman Services
                </a>
              </li>
              <li>
                <a
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work');
                  }}
                  className="hover:text-[#F1D329] transition-colors"
                >
                  Our Work, About &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-[0.14em] text-[#F1D329]">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#EDF2F3]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#57C4BA] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#57C4BA] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-[#F1D329] transition-colors break-all"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="w-4 h-4 text-[#57C4BA] shrink-0 mt-0.5" />
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F1D329] transition-colors"
                >
                  Instagram ({BRAND_INFO.handle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5B9BB]">
          <p>© {year} Kiany Construction. Serving Orange County, California.</p>
          <p>Remodeling &amp; Handyman Services</p>
        </div>
      </div>
    </footer>
  );
};
