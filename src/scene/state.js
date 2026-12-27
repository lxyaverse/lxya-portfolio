// The numbers the 3D core is drawn from. Pages move them with GSAP; the scene only reads them.
// Kept apart from three.js so a page can set its pose before the 3D code has loaded.
import gsap from 'gsap';

export const S = {
  x: 0.5, y: 0.5, // centre, as a share of the window
  size: 0.7, // diameter, as a share of the window height
  open: 0.14, // how far the six pieces have come apart
  focus: 0, // 0 spins freely, 1 holds one piece towards the reader
  piece: 0, // which piece; fractions sit between two
  tint: -1, // whose colour the inside has; -1 walks through all six
  spin: 1,
  lines: 1, // the lattice, rings and small solids around it
  dim: 1,
  band: 0, // the ribbon of tool names around it
  globe: 0, // tool names spread around it as a globe
  skill: 0, // which of them faces the reader
};

export const pose = (to, duration = 1.4) => gsap.to(S, { ...to, duration, ease: 'power3.inOut', overwrite: 'auto' });

/** Where the core rests for people who ask for less motion: one still picture beside each page's title. */
export const still = (path, piece) => {
  const wide = matchMedia('(min-width: 56rem)').matches;
  const places = {
    '/': wide ? { x: 0.52, y: 0.5, size: 0.62 } : { x: 0.5, y: 0.47, size: 0.42 },
    '/work': wide ? { x: 0.56, y: 0.56, size: 0.42 } : { x: 1.05, y: 0.12, size: 0.3 },
    '/about': wide ? { x: 0.82, y: 0.58, size: 0.7 } : { x: 0.72, y: 0.84, size: 0.3 },
    '/experience': wide ? { x: 0.7, y: 1.04, size: 1 } : { x: 0.6, y: 0.8, size: 0.4 },
    '/contact': wide ? { x: 0.25, y: 0.79, size: 0.24 } : { x: 0.9, y: 0.15, size: 0.09 },
  };
  const project = wide ? { x: 0.68, y: 0.35, size: 0.54 } : { x: 0.6, y: 0.36, size: 0.36 };
  Object.assign(S, { open: 0.14, focus: 0, piece: 0, tint: -1, lines: wide ? 0.6 : 0.3, dim: 1, band: 0, globe: 0 }, places[path] ?? project);
  if (piece >= 0) Object.assign(S, { focus: 1, piece, tint: piece, open: 0.62 });
};
