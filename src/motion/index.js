import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

/** Runs `animate` for people who allow motion, and cleans everything up when the page changes. */
export const useMotion = (ref, animate, deps = []) => {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ move: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 56rem)' }, (context) => {
      if (context.conditions.move) return animate(context.conditions);
      return undefined;
    });
    return () => media.revert();
  }, { scope: ref, dependencies: deps });
};

/** Headings marked data-rise come up from behind a line, word by word, once. */
export const rise = (scope) => gsap.utils.toArray('[data-rise]', scope).forEach((heading) => {
  gsap.from(heading.querySelectorAll('.w > span'), {
    yPercent: 112, rotate: 4, duration: 1.05, ease: 'expo.out', stagger: 0.05,
    scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
  });
});

/** Paragraphs marked data-light are read into view: each word lights as it passes the middle. */
export const light = (scope) => gsap.utils.toArray('[data-light]', scope).forEach((text) => {
  gsap.fromTo(text.querySelectorAll('.w'), { opacity: 0.16 }, {
    opacity: 1, ease: 'none', stagger: 0.1,
    scrollTrigger: { trigger: text, start: 'top 78%', end: 'bottom 48%', scrub: 0.4 },
  });
});
