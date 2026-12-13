import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/brandData';

interface CtaBannerProps {
  eyebrow: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  targetRoute?: PageRoute;
  targetHash?: string;
  variant?: 'teal' | 'sand';
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow,
  headline,
  subcopy,
  ctaLabel,
  targetRoute = '/work',
  targetHash = 'contact',
  variant = 'teal',
  onNavigate,
}) => {
  const isTeal = variant === 'teal';

  return (
    <section
      className={`py-16 sm:py-20 ${
        isTeal ? 'bg-[#147F80] text-white' : 'bg-[#E8D9C3] text-[#29343A]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p
              className={`text-xs font-extrabold uppercase tracking-[0.18em] ${
                isTeal ? 'text-[#F1D329]' : 'text-[#105C61]'
              }`}
            >
              {eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06]">
              {headline}
            </h2>
            <p
              className={`text-base sm:text-lg leading-relaxed ${
                isTeal ? 'text-white/90' : 'text-[#28353B]'
              }`}
            >
              {subcopy}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={`${targetRoute}${targetHash ? `#${targetHash}` : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(targetRoute, targetHash);
              }}
              className={`inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                isTeal
                  ? 'bg-[#F1D329] hover:bg-[#ffe142] text-[#29343A]'
                  : 'bg-[#105C61] hover:bg-[#147F80] text-white'
              }`}
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
