import React, { useEffect, useRef, useState } from 'react';
import { Instagram, Mail, MapPin, X } from 'lucide-react';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { EnquiryForm } from '../components/EnquiryForm';
import { useGsapReveal } from '../hooks/useGsapReveal';
import {
  BRAND_INFO,
  GENERATED_IMAGES,
  PORTFOLIO_GALLERY,
  type PageRoute,
} from '../data/brandData';

interface WorkAboutContactPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const WorkAboutContactPage: React.FC<WorkAboutContactPageProps> = ({
  onNavigate,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'work');

  const [filter, setFilter] = useState<'All' | 'Remodeling' | 'Handyman Services'>('All');
  const [lightboxItem, setLightboxItem] = useState<(typeof PORTFOLIO_GALLERY)[number] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredItems =
    filter === 'All'
      ? PORTFOLIO_GALLERY
      : PORTFOLIO_GALLERY.filter((item) => item.category === filter);

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section className="relative min-h-[60vh] sm:min-h-[68vh] flex items-end overflow-hidden bg-[#29343A]">
        <div className="absolute inset-0">
          <div data-gsap="parallax" className="w-full h-[112%] -top-[6%] relative">
            <ArchitecturalImage
              src={GENERATED_IMAGES.transformationWide}
              alt="Transformed California open-plan residential interior showcase"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#29343A]/86 via-[#29343A]/52 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#29343A]/75 via-transparent to-[#29343A]/35" />
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-14 sm:pb-20">
          <div className="max-w-3xl space-y-5">
            <p
              data-gsap="hero"
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#F1D329]"
            >
              Our Work · About · Contact
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-black text-4xl sm:text-6xl lg:text-[66px] text-white tracking-tight leading-[0.98] text-balance"
            >
              ARCHITECTURAL SHOWCASE &amp; <span className="text-[#F1D329]">PROJECT ENQUIRIES.</span>
            </h1>
            <p
              data-gsap="hero"
              className="text-base sm:text-xl text-[#FAF8F2]/92 max-w-2xl leading-relaxed"
            >
              Browse architectural concepts across remodeling and handyman work, learn how Kiany Construction serves Orange County, and start your project below.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Showcase Gallery */}
      <section className="py-20 sm:py-24 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
                Visual Showcase
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight">
                Spaces Designed for Modern Living.
              </h2>
              <p className="text-sm text-[#28353B]/75">
                Concept architectural visuals illustrating Kiany Construction&apos;s remodeling and finish craftsmanship standards. Visit{' '}
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#105C61] underline"
                >
                  {BRAND_INFO.handle}
                </a>{' '}
                for ongoing field posts.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter showcase by category"
              className="inline-flex items-center gap-1 p-1.5 rounded-xl bg-[#EDF2F3] self-start"
            >
              {(['All', 'Remodeling', 'Handyman Services'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab
                      ? 'bg-[#105C61] text-white shadow-sm'
                      : 'text-[#28353B] hover:text-[#105C61]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="text-left rounded-3xl overflow-hidden bg-white shadow-[0_12px_36px_rgba(41,52,58,0.06)] group transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#147F80]"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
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
                  <p className="text-sm text-[#28353B]/75 leading-relaxed">{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Before-and-After Study */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
              Before &amp; After Transformation
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#29343A] tracking-tight">
              Interactive Interior Comparison.
            </h2>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      {/* About Kiany Construction & Verified Service Area */}
      <section id="about" className="scroll-mt-24 py-20 sm:py-24 bg-[#EDF2F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div data-gsap="reveal" className="lg:col-span-6 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
              About Kiany Construction
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.05]">
              Dedicated Residential Remodeling &amp; Handyman Care in Orange County.
            </h2>
            <p className="text-base text-[#28353B]/85 leading-relaxed">
              Kiany Construction is built around a straightforward promise: treat every home with care, communicate clearly from first estimate to final walkthrough, and deliver clean, durable interior improvements.
            </p>
            <p className="text-base text-[#28353B]/80 leading-relaxed">
              Whether you are updating a kitchen or bathroom, installing custom millwork and flooring, or tackling a detailed handyman list, we serve residential properties throughout Orange County, California.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#105C61] hover:bg-[#147F80] text-white text-xs font-extrabold uppercase tracking-wide transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#F1D329]" />
                <span>Instagram {BRAND_INFO.handle}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/remodeling')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#29343A] hover:bg-[#FAF8F2] text-xs font-extrabold uppercase tracking-wide border border-[#29343A]/15 transition-colors cursor-pointer"
              >
                <span>Remodeling Services</span>
              </button>
            </div>
          </div>

          <div data-gsap="reveal" className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_20px_50px_rgba(41,52,58,0.1)]">
              <ArchitecturalImage
                src={GENERATED_IMAGES.interiorCraft}
                alt="Custom built-in oak shelving and residential finish carpentry"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Project Estimate Form */}
      <section id="contact" className="scroll-mt-24 py-20 sm:py-28 bg-[#FAF8F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147F80]">
              Start Your Project
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#29343A] tracking-tight leading-[1.04]">
              Let&apos;s Transform Your Home.
            </h2>
            <p className="text-base text-[#28353B]/85 leading-relaxed">
              Share your project location, scope, and optional photos using the enquiry form. Enquiries are routed directly to Kiany Construction for review.
            </p>

            <div className="rounded-3xl bg-[#105C61] text-white p-7 sm:p-8 space-y-5">
              <h3 className="font-display font-bold text-xl text-[#F1D329]">
                Verified Business Contact
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F1D329] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Service Area</p>
                    <p className="text-[#EDF2F3]/85">{BRAND_INFO.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F1D329] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Email</p>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-[#EDF2F3]/90 hover:text-[#F1D329] underline break-all"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-[#F1D329] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Instagram</p>
                    <a
                      href={BRAND_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#EDF2F3]/90 hover:text-[#F1D329] underline"
                    >
                      {BRAND_INFO.handle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#29343A]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#29343A]/85 text-white hover:bg-[#105C61] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-[#29343A]">
              <ArchitecturalImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#147F80]">
                {lightboxItem.subtitle}
              </p>
              <h3 className="font-display font-extrabold text-2xl text-[#29343A]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#28353B]/80">{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
