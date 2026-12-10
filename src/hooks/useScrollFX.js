import { useLayoutEffect } from 'react';
import { ensureGsap, prefersReducedMotion } from '../lib/gsapSetup';

/**
 * Draws a line (or any element) in from zero width as it enters the
 * viewport — used for the rule that sits beside each section's eyebrow.
 */
export function useDrawLine(ref, { origin = 'left' } = {}) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0, transformOrigin: origin },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        }
      );
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Scrub-linked parallax: moves `ref` by up to `distance` px as its nearest
 * section scrolls through the viewport. Used for the soft background washes
 * behind the hero and other sections so they drift rather than sit static.
 */
export function useParallax(ref, { distance = 80, scrub = 0.6 } = {}) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub,
          },
        }
      );
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Stacked project cards: on large screens every `.stack-item` pins near the top,
 * and the card underneath recedes a little as the next one slides over it.
 */
export function useStackScale(ref) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const media = gsap.matchMedia();
    media.add('(min-width: 1024px)', () => {
      const items = gsap.utils.toArray('.stack-item', ref.current);
      items.slice(0, -1).forEach((item, i) => {
        gsap.to(item.querySelector('.stack-card'), {
          scale: 0.94,
          filter: 'brightness(0.6)',
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: { trigger: items[i + 1], start: 'top 85%', end: 'top 25%', scrub: true },
        });
      });
    });

    return () => media.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Experience timeline: the spine fills as you scroll, and each card eases in once
 * from its own side. Transform and opacity only, so it stays smooth.
 */
export function useTimelineReveal(ref) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom 70%', scrub: true },
        }
      );

      gsap.utils.toArray('.timeline-row', ref.current).forEach((row, i) => {
        const side = window.matchMedia('(min-width: 768px)').matches ? (i % 2 ? 1 : -1) : 0;
        gsap.from(row.querySelector('.timeline-card'), {
          opacity: 0,
          x: side * 48,
          y: side ? 0 : 56,
          scale: side ? 1 : 0.96,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 82%', once: true },
        });
        gsap.from(row.querySelector('.timeline-node'), {
          scale: 0,
          duration: 0.6,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: row, start: 'top 82%', once: true },
        });
      });
    }, ref);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
