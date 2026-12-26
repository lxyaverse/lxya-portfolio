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
    // Phone address bars resize the viewport while scrolling; don't re-measure for that.
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;

    // Trigger positions go stale when content above them changes height (fonts,
    // lazy chunks, images), which leaves cards stuck hidden. Re-measure then.
    let timer = 0;
    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    };
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(refresh).observe(document.body);
  }
  return { gsap, ScrollTrigger, SplitText };
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
