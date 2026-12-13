import React, { useRef } from 'react';
import { ArrowRight, Check, Instagram, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { CtaBanner } from '../components/CtaBanner';
import { useGsapReveal } from '../hooks/useGsapReveal';
import {
  BRAND_INFO,
  GENERATED_IMAGES,
  PORTFOLIO_GALLERY,
  PROCESS_STEPS,
  type PageRoute,
} from '../data/brandData';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'home');

  return (
    <div ref={pageRef}>
      {/* Full-Width Cinematic Hero Extending Behind Transparent Navbar */}
      <section className="relative min-h-[86vh] sm:min-h-[92vh] flex items-end overflow-hidden bg-[#29343A]">
        <div className="absolute inset-0">
          <div data-gsap="parallax" className="w-full h-[112%] -top-[6%] relative">
            <ArchitecturalImage
              src={GENERATED_IMAGES.heroLiving}
              alt="Luxury Orange County home living room and kitchen architectural remodel concept"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Measured gradient scrim keeps bright photography visible while guaranteeing high text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#29343A]/85 via-[#29343A]/50 to-[#29343A]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#29343A]/75 via-transparent to-[#29343A]/30" />
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-14 sm:pb-20">
          <div className="max-w-3xl space-y-6">
            <p
              data-gsap="hero"
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#F1D329]"
            >
              Orange County, California · Remodeling &amp; Handyman Services
            </p>

            <h1
              data-gsap="hero"
              className="font-display font-black text-4xl sm:text-6xl lg:text-[72px] text-white tracking-tight leading-[0.98] text-balance"
            >
              YOUR HOME.
              <br />
              OUR CRAFTSMANSHIP.
              <br />
              <span className="text-[#F1D329]">A BETTER LIVING SPACE.</span>
            </h1>

            <p
              data-gsap="hero"
              className="text-base sm:text-xl text-[#FAF8F2]/92 max-w-2xl leading-relaxed font-normal"
            >
              Professional remodeling and handyman services serving Orange County, California. From home improvements to property transformations, bring your next project to life with Kiany Construction.
            </p>

            <div data-gsap="hero" className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/work#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work', 'contact');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#F1D329] hover:bg-[#ffe142] text-[#29343A] font-extrabold text-sm uppercase tracking-wide shadow-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-sm uppercase tracking-wide border border-white/30 transition-all duration-200 whitespace-nowrap"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Marquee Ribbon */}
      <div className="bg-[#105C61] text-white py-3.5 overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap animate-kiany-marquee font-display font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 px-4 shrink-0">
              <span>Home Remodeling</span>
              <span className="text-[#F1D329]">·</span>
              <span>Handyman Services</span>
              <span className="text-[#F1D329]">·</span>
              <span>Kitchen &amp; Bathroom Upgrades</span>
              <span className="text-[#F1D329]">·</span>
              <span>Interior Renovations</span>
              <span className="text-[#F1D329]">·</span>
              <span>Orange County, California</span>
              <span className="text-[#F1D329]">·</span>
              <span>{BRAND_INFO.handle}</span>
              <span className="text-[#F1D329]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Business Introduction — Editorial Split */}
      <section className="py-20 sm:py-28 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div data-gsap="reveal" className="lg:col-span-6 space-y-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                Built Around Your Property
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.04] text-balance">
                Modern Residential Craftsmanship Across <span className="text-[#126B70]">Orange County.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#28353B]/85 leading-relaxed">
                Great homes deserve thoughtful upgrades—whether you are reimagining a kitchen and living space or checking off precision repairs and finish carpentry that restore pride in every room.
              </p>
              <p className="text-base text-[#28353B]/80 leading-relaxed">
                Kiany Construction combines structured remodeling execution with responsive handyman care so Orange County homeowners never have to compromise between large-scale transformation and everyday detail.
              </p>

              <div className="pt-2 flex flex-wrap gap-6 border-t border-[#29343A]/10">
                <div>
                  <p className="font-display font-extrabold text-xl text-[#105C61]">Remodeling</p>
                  <p className="text-xs text-[#28353B]/75 mt-0.5">Kitchens, Baths &amp; Interiors</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl text-[#105C61]">Handyman Care</p>
                  <p className="text-xs text-[#28353B]/75 mt-0.5">Finish Carpentry, Drywall &amp; Upgrades</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl text-[#105C61]">Orange County</p>
                  <p className="text-xs text-[#28353B]/75 mt-0.5">Local Residential Service</p>
                </div>
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(41,52,58,0.12)] aspect-[4/3] relative group">
                <ArchitecturalImage
                  src={GENERATED_IMAGES.kitchenShowcase}
                  alt="Modern California kitchen remodeling concept featuring teal and oak cabinetry"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-4 left-4 bg-[#29343A]/85 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-xs font-semibold">
                  Architectural Remodeling Concept · Kitchen Showcase
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Service Pillars — Asymmetric Rounded Showcase */}
      <section className="py-20 sm:py-24 bg-[#EDF2F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div data-gsap="reveal" className="max-w-2xl space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
              Two Dedicated Disciplines
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
              Full Room Remodeling. Precision Handyman Work.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Large Primary Pillar: Home Remodeling */}
            <article
              data-gsap="reveal"
              className="lg:col-span-7 rounded-3xl bg-white overflow-hidden shadow-[0_14px_40px_rgba(41,52,58,0.07)] flex flex-col justify-between group"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <ArchitecturalImage
                  src={GENERATED_IMAGES.bathroomShowcase}
                  alt="Spa bathroom remodeling architectural concept with floating oak vanity and walk-in shower"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 sm:p-10 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#147F80]">
                    01 · Home Remodeling
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#29343A] tracking-tight">
                    Kitchens, Bathrooms &amp; Complete Interior Transformations
                  </h3>
                  <p className="text-sm sm:text-base text-[#28353B]/80 leading-relaxed">
                    Thoughtfully planned residential renovations—from cabinetry and tile surfaces to flooring, custom built-ins, and open-concept interior upgrades tailored to your home.
                  </p>
                </div>
                <div>
                  <a
                    href="/remodeling"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/remodeling');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#105C61] hover:text-[#147F80] transition-colors"
                  >
                    <span>Explore Home Remodeling</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>

            {/* Secondary Pillar: Handyman Services */}
            <article
              data-gsap="reveal"
              className="lg:col-span-5 rounded-3xl bg-[#29343A] text-white overflow-hidden shadow-[0_14px_40px_rgba(41,52,58,0.12)] flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <ArchitecturalImage
                  src={GENERATED_IMAGES.handymanTools}
                  alt="Precision finish carpentry and cabinet hardware installation by a skilled craftsman"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1D329]">
                    02 · Handyman Services
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                    The Small Details That Elevate Every Room
                  </h3>
                  <p className="text-sm sm:text-base text-[#EDF2F3]/82 leading-relaxed">
                    Finish carpentry, door alignment, drywall repair, interior painting, cabinet hardware, and home improvement punch lists handled cleanly and on schedule.
                  </p>
                </div>
                <div>
                  <a
                    href="/handyman"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/handyman');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F1D329] hover:bg-[#ffe142] text-[#29343A] text-xs font-extrabold uppercase tracking-wide transition-colors"
                  >
                    <span>Explore Handyman Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Interactive Property Transformation Section */}
      <section className="py-20 sm:py-28 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div data-gsap="reveal" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                Property Transformation Study
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
                From Tired Surfaces to Bright, Cohesive Living.
              </h2>
            </div>
            <a
              href="/work#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work', 'contact');
              }}
              className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#105C61] hover:text-[#147F80] shrink-0"
            >
              <span>Bring Your Vision To Life</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div data-gsap="reveal">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* Why Choose Kiany Construction + Process */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                Why Kiany Construction
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
                Reliable Execution Without the Guesswork.
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-[#28353B]/80 leading-relaxed">
              Every project—whether a multi-room renovation or a single-day carpentry list—is approached with clear communication, clean site preparation, and lasting finish quality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                data-gsap="reveal"
                className="rounded-3xl bg-[#FAF8F2] p-7 border border-[#29343A]/8 space-y-4"
              >
                <span className="font-display font-black text-3xl text-[#147F80] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display font-extrabold text-xl text-[#29343A] tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#28353B]/80 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>

          <div
            data-gsap="reveal"
            className="rounded-3xl bg-[#EDF2F3] p-7 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-6 h-6 text-[#105C61] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-bold text-lg text-[#29343A]">
                  Protected Worksite Care
                </h3>
                <p className="text-sm text-[#28353B]/80 mt-1">
                  Flooring, cabinetry, and adjacent living spaces are masked and cleaned daily.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Wrench className="w-6 h-6 text-[#105C61] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-bold text-lg text-[#29343A]">
                  Remodeling + Handyman Continuity
                </h3>
                <p className="text-sm text-[#28353B]/80 mt-1">
                  One trusted Orange County team for major upgrades and ongoing home maintenance.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Sparkles className="w-6 h-6 text-[#105C61] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-bold text-lg text-[#29343A]">
                  Detail-Focused Finish Lines
                </h3>
                <p className="text-sm text-[#28353B]/80 mt-1">
                  Straight reveals, clean seams, and hardware installed level and solid.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Integration & Architectural Showcase Grid */}
      <section className="py-20 sm:py-24 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div
            data-gsap="reveal"
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                Follow Our Progress · {BRAND_INFO.handle}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
                Architectural Inspiration &amp; Instagram Updates.
              </h2>
              <p className="text-sm sm:text-base text-[#28353B]/80">
                Explore conceptual room transformations here, and view live field updates directly on the official Kiany Construction Instagram profile.
              </p>
            </div>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#29343A] hover:bg-[#105C61] text-white font-bold text-xs uppercase tracking-wide transition-colors shrink-0 whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#F1D329]" />
              <span>Follow {BRAND_INFO.handle}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_GALLERY.slice(0, 3).map((item) => (
              <a
                key={item.id}
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work');
                }}
                data-gsap="reveal"
                className="group rounded-3xl overflow-hidden bg-white shadow-[0_12px_32px_rgba(41,52,58,0.06)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ArchitecturalImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-semibold text-[#147F80]">{item.subtitle}</p>
                  <h3 className="font-display font-extrabold text-xl text-[#29343A] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#28353B]/75 line-clamp-2">{item.description}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#29343A]/10 text-sm">
            <span className="inline-flex items-center gap-2 text-[#28353B]/80 font-semibold">
              <Check className="w-4 h-4 text-[#147F80]" />
              Serving homeowners across Orange County, California
            </span>
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
              className="inline-flex items-center gap-2 font-extrabold text-[#105C61] hover:text-[#147F80]"
            >
              <span>View Full Architectural Showcase</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Ready When You Are"
        headline="Let's Build Something Better Together."
        subcopy="Tell us about your upcoming remodeling or handyman project in Orange County and receive a clear, tailored estimate."
        ctaLabel="Get Your Project Estimate"
        onNavigate={onNavigate}
        variant="teal"
      />
    </div>
  );
};
