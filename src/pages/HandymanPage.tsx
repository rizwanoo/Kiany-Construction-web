import React, { useRef } from 'react';
import { ArrowRight, Check, Clock, Hammer, Home } from 'lucide-react';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { CtaBanner } from '../components/CtaBanner';
import { useGsapReveal } from '../hooks/useGsapReveal';
import { GENERATED_IMAGES, HANDYMAN_SERVICES, type PageRoute } from '../data/brandData';

interface HandymanPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HandymanPage: React.FC<HandymanPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'handyman');

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section className="relative min-h-[68vh] sm:min-h-[76vh] flex items-end overflow-hidden bg-[#29343A]">
        <div className="absolute inset-0">
          <div data-gsap="parallax" className="w-full h-[112%] -top-[6%] relative">
            <ArchitecturalImage
              src={GENERATED_IMAGES.handymanTools}
              alt="Craftsman installing cabinet hardware with level and precision handyman tools"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#29343A]/88 via-[#29343A]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#29343A]/75 via-transparent to-[#29343A]/35" />
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-14 sm:pb-20">
          <div className="max-w-3xl space-y-5">
            <p
              data-gsap="hero"
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#F1D329]"
            >
              Handyman Services &amp; Property Improvements
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-black text-4xl sm:text-6xl lg:text-[68px] text-white tracking-tight leading-[0.98] text-balance"
            >
              THE SMALL DETAILS.
              <br />
              <span className="text-[#F1D329]">THE BIGGER TRANSFORMATION.</span>
            </h1>
            <p
              data-gsap="hero"
              className="text-base sm:text-xl text-[#FAF8F2]/92 max-w-2xl leading-relaxed"
            >
              From property improvements to practical home projects, discover how Kiany Construction can help bring your ideas to life.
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
                <span>Let&apos;s Get Your Project Started</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Handyman Value Highlights */}
      <section className="py-14 bg-[#105C61] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <Hammer className="w-7 h-7 text-[#F1D329] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-xl">Craftsman Precision</h2>
              <p className="text-sm text-[#EDF2F3]/85 mt-1 leading-relaxed">
                Clean miters, true hardware alignment, and solid wall anchoring across every task.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Clock className="w-7 h-7 text-[#F1D329] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-xl">Single-Visit Efficiency</h2>
              <p className="text-sm text-[#EDF2F3]/85 mt-1 leading-relaxed">
                Bundle multiple interior repairs, door adjustments, and mounting jobs into one organized visit.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Home className="w-7 h-7 text-[#F1D329] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-xl">Orange County Homes</h2>
              <p className="text-sm text-[#EDF2F3]/85 mt-1 leading-relaxed">
                Ideal for move-in prep, homeowner punch lists, and refreshing high-traffic interiors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Handyman Service Modules */}
      <section className="py-20 sm:py-28 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          <div data-gsap="reveal" className="max-w-2xl space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
              Practical Property Care
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
              Dependable Interior Improvements &amp; Finish Work.
            </h2>
          </div>

          <div className="space-y-14">
            {HANDYMAN_SERVICES.map((service) => (
              <article
                id={service.id}
                key={service.id}
                data-gsap="reveal"
                className="scroll-mt-28 rounded-3xl bg-white p-6 sm:p-10 shadow-[0_16px_44px_rgba(41,52,58,0.06)] border border-[#29343A]/8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] relative">
                    <ArchitecturalImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                    {service.number} · {service.focus}
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-[#29343A] tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-base text-[#28353B]/85 leading-relaxed">{service.summary}</p>
                  <ul className="space-y-2.5">
                    {service.scopePoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-[#28353B]">
                        <span className="w-6 h-6 rounded-lg bg-[#F1D329]/30 text-[#29343A] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <a
                      href="/work#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/work', 'contact');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#105C61] hover:text-[#147F80]"
                    >
                      <span>Book This Handyman Scope</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Fast, Organized Scheduling"
        headline="Ready to Check Off Your Home Project List?"
        subcopy="Send over your task list and optional room photos—we will review your scope and get back to you promptly."
        ctaLabel="Let's Get Your Project Started"
        onNavigate={onNavigate}
        variant="teal"
      />
    </div>
  );
};
