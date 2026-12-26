import type { Slug } from '../data/projects';

/**
 * The site's one big movement: a project's figure travels from its card to the top of its page.
 * The card records where its figure was; the project page starts from there and settles into place.
 */
let takeoff: { slug: Slug; box: DOMRect; at: number } | null = null;
let gsap: typeof import('gsap').gsap | null = null;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fetches the motion library. Without it the page simply changes. */
const prepare = () => {
  if (!gsap && !reduced()) import('gsap').then((module) => (gsap = module.gsap)).catch(() => undefined);
};

/** Waits for the visitor's first move, so loading the page stays light. Returns a cleanup function. */
export const prepareOnFirstMove = () => {
  const events = ['pointermove', 'touchstart', 'scroll', 'keydown'];
  const stop = () => events.forEach((name) => window.removeEventListener(name, start));
  const start = () => {
    stop();
    prepare();
  };
  events.forEach((name) => window.addEventListener(name, start, { passive: true }));
  return stop;
};

export const startFlight = (slug: Slug, card: Element) => {
  const figure = card.querySelector('.figure');
  takeoff = figure ? { slug, box: figure.getBoundingClientRect(), at: Date.now() } : null;
};

/** Returns a cleanup function. Call from a layout effect, so nothing flashes. */
export const land = (slug: Slug, figure: Element | null) => {
  const from = takeoff;
  takeoff = null;
  if (!from || !figure || !gsap || from.slug !== slug || Date.now() - from.at > 1500 || reduced()) return undefined;

  // The new page is about to be scrolled to the top, so measure from the document.
  const to = figure.getBoundingClientRect();
  const tween = gsap.from(figure, {
    x: from.box.left - to.left,
    y: from.box.top - (to.top + window.scrollY),
    scale: from.box.width / to.width,
    transformOrigin: '0 0',
    duration: 0.45,
    ease: 'power2.inOut',
    clearProps: 'transform,transformOrigin',
  });
  return () => {
    tween.revert();
  };
};
