import React, { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { CtaBanner } from '../components/CtaBanner';
import { useGsapReveal } from '../hooks/useGsapReveal';
import {
  GENERATED_IMAGES,
  PROCESS_STEPS,
  REMODELING_SHOWCASES,
  type PageRoute,
} from '../data/brandData';

interface RemodelingPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const RemodelingPage: React.FC<RemodelingPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'remodeling');

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section className="relative min-h-[68vh] sm:min-h-[76vh] flex items-end overflow-hidden bg-[#29343A]">
        <div className="absolute inset-0">
          <div data-gsap="parallax" className="w-full h-[112%] -top-[6%] relative">
            <ArchitecturalImage
              src={GENERATED_IMAGES.kitchenShowcase}
              alt="Modern California kitchen remodeling architectural concept"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#29343A]/85 via-[#29343A]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#29343A]/75 via-transparent to-[#29343A]/35" />
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-14 sm:pb-20">
          <div className="max-w-3xl space-y-5">
            <p
              data-gsap="hero"
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#F1D329]"
            >
              Orange County Home Remodeling
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-black text-4xl sm:text-6xl lg:text-[66px] text-white tracking-tight leading-[0.99] text-balance"
            >
              THOUGHTFUL REMODELING.
              <br />
              <span className="text-[#F1D329]">BUILT FOR HOW YOU LIVE.</span>
            </h1>
            <p
              data-gsap="hero"
              className="text-base sm:text-xl text-[#FAF8F2]/92 max-w-2xl leading-relaxed"
            >
              From kitchen and bathroom upgrades to complete interior refreshes, Kiany Construction brings calm organization and crisp finish quality to Orange County homes.
            </p>
            <div data-gsap="hero" className="pt-2">
              <a
                href="/work#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work', 'contact');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#F1D329] hover:bg-[#ffe142] text-[#29343A] font-extrabold text-sm uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start Your Remodeling Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Split-Screen Storytelling Sections for Remodeling Categories */}
      <section className="py-20 sm:py-28 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20 sm:space-y-28">
          {REMODELING_SHOWCASES.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                id={item.id}
                key={item.id}
                data-gsap="reveal"
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(41,52,58,0.1)] aspect-[4/3] relative group">
                    <ArchitecturalImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute bottom-4 left-4 bg-[#29343A]/85 backdrop-blur-sm text-white px-4 py-1.5 rounded-xl text-xs font-semibold">
                      {item.visualNote}
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                    {item.number} · {item.focus}
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#29343A] tracking-tight leading-[1.06]">
                    {item.title}
                  </h2>
                  <p className="text-base text-[#28353B]/85 leading-relaxed">{item.summary}</p>

                  <ul className="space-y-3 pt-2">
                    {item.scopePoints.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#28353B]">
                        <span className="w-6 h-6 rounded-lg bg-[#147F80]/12 text-[#105C61] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3">
                    <a
                      href="/work#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/work', 'contact');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#105C61] hover:text-[#147F80]"
                    >
                      <span>Request Project Estimate</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Before & After Transformation Showcase */}
      <section id="transformations" className="scroll-mt-24 py-20 sm:py-24 bg-[#EDF2F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div data-gsap="reveal" className="max-w-2xl space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
              Visual Impact
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
              See How Cohesive Surfaces Transform a Room.
            </h2>
          </div>

          <div data-gsap="reveal">
            <BeforeAfterSlider />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                data-gsap="reveal"
                className="rounded-3xl bg-white p-7 border border-[#29343A]/8 space-y-3"
              >
                <span className="font-display font-black text-2xl text-[#147F80] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display font-bold text-lg text-[#29343A]">{step.title}</h3>
                <p className="text-sm text-[#28353B]/80 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Orange County Residential Remodeling"
        headline="Ready to Improve Your Space?"
        subcopy="Share your goals, room photos, and timeline with Kiany Construction to schedule a clear project review."
        ctaLabel="Contact Kiany Construction"
        onNavigate={onNavigate}
        variant="sand"
      />
    </div>
  );
};
