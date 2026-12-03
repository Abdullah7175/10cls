import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CARD_SELECTOR = [
  '[data-testid^="card-"]',
  '[data-testid^="stat-"]',
  '[data-testid^="tech-"]',
].join(', ');

export function useScrollAnimations() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-content]', {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
      });

      gsap.to('[data-hero-spline]', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.from('[data-testid="hero-cta-group"] > *', {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        delay: 0.35,
      });

      gsap.to('[data-anime-orb]', {
        y: (_target, index) => (index % 2 === 0 ? -24 : 24),
        x: (_target, index) => (index % 2 === 0 ? 12 : -12),
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: 'sine.inOut',
      });

      gsap.to('[data-scroll-progress]', {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });

      const sections = gsap.utils.toArray<HTMLElement>('section[id]');
      sections.forEach((section) => {
        const heading = section.querySelector('.text-center');
        const cards = section.querySelectorAll(CARD_SELECTOR);

        if (heading) {
          gsap.from(heading, {
            y: 48,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          });
        }

        if (cards.length > 0) {
          gsap.from(cards, {
            y: 64,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              toggleActions: 'play none none none',
            },
          });
        }
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}
