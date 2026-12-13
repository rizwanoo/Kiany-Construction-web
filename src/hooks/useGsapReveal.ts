import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies restrained GSAP entrance & ScrollTrigger reveal animations to elements
 * marked with [data-gsap="hero"] and [data-gsap="reveal"].
 * Respects prefers-reduced-motion and preserves immediate DOM availability.
 */
export function useGsapReveal(scopeRef: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const heroItems = scope.querySelectorAll('[data-gsap="hero"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const heroImage = scope.querySelector('[data-gsap="parallax"]');
      if (heroImage) {
        gsap.to(heroImage, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroImage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const revealItems = scope.querySelectorAll('[data-gsap="reveal"]');
      revealItems.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, scope);

    return () => {
      ctx.revert();
    };
  }, [scopeRef, key]);
}
