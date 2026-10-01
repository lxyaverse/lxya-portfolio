import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

/**
 * Registers the GSAP plugins this site uses, exactly once. SplitText and
 * ScrollTrigger were GreenSock's paid "Club GreenSock" plugins until
 * Webflow acquired GSAP and made the whole library free in 2025 — both are
 * now bundled with the plain `gsap` package.
 */
export function ensureGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    registered = true;
  }
  return { gsap, ScrollTrigger, SplitText };
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
