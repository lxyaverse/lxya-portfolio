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
 * Scroll-scrubbed 3D entrance: each `selector` match inside `ref` starts in the
 * pose returned by `from(index)` and settles flat as it travels up the screen.
 */
export function useScrollUnfold(ref, selector, from) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray(selector, ref.current).forEach((el, i) => {
        gsap.from(el, {
          ...from(i),
          opacity: 0.15,
          transformPerspective: 1100,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 55%', scrub: 0.5 },
        });
      });
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
