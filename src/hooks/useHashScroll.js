import { useEffect } from 'react';

const SETTLE_MS = 2500;
const USER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

/**
 * Opens links such as /#work at that section. The browser looks for the target
 * while loading, before React has rendered it, so the jump has to happen here.
 * Fonts and lazy chunks can still shift the layout, so the position is corrected
 * for a moment, unless the visitor takes over. Reloads and back/forward are left
 * to the browser's own scroll restoration.
 */
export default function useHashScroll() {
  useEffect(() => {
    const [entry] = window.performance?.getEntriesByType?.('navigation') ?? [];
    if (entry && entry.type !== 'navigate') return undefined;

    let target = null;
    try {
      target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    } catch (error) {
      // malformed hash, nothing to scroll to
    }
    if (!target) return undefined;

    // scroll-padding-top in index.css keeps the heading clear of the navbar.
    const align = () => target.scrollIntoView({ behavior: 'instant', block: 'start' });
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(align);
    let timer = 0;
    const stop = () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      USER_EVENTS.forEach((type) => window.removeEventListener(type, stop));
    };

    align();
    observer?.observe(document.body);
    timer = window.setTimeout(stop, SETTLE_MS);
    USER_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    return stop;
  }, []);
}
