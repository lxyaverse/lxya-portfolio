import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { gsap } from '../motion';

// Six facets that meet in the middle of the window, each a slightly different shade of the same metal.
const shades = [100, 78, 58, 42, 66, 88];
const wedge = (i) => {
  const at = (step) => { const a = ((i + step) * Math.PI) / 3 + 0.32; return `calc(50% + ${(Math.cos(a) * 150).toFixed(2)}vmax) calc(50% + ${(Math.sin(a) * 150).toFixed(2)}vmax)`; };
  return `polygon(50% 50%, ${at(-0.004)}, ${at(1.004)})`;
};
const way = (i) => { const a = ((i + 0.5) * Math.PI) / 3 + 0.32; return [Math.cos(a), Math.sin(a)]; };

/** The page change: the shell closes over the page in the next page's colour, shows its name, and opens again. */
const Cover = forwardRef((_, handle) => {
  const box = useRef(null);
  useImperativeHandle(handle, () => {
    const facets = () => [...box.current.querySelectorAll('.cover-facet')];
    const word = () => box.current.querySelector('.cover-word');
    const out = {
      x: (i) => way(i)[0] * Math.hypot(innerWidth, innerHeight) * 0.75,
      y: (i) => way(i)[1] * Math.hypot(innerWidth, innerHeight) * 0.75,
      rotate: (i) => (i % 2 ? 26 : -26),
    };
    return {
      hide: (name, colour, back) => {
        box.current.style.setProperty('--tint', colour);
        word().textContent = name;
        return gsap.timeline()
          .set(box.current, { visibility: 'visible' })
          .fromTo(facets(), { ...out, scale: 1 }, { x: 0, y: 0, rotate: 0, duration: 0.62, ease: 'expo.inOut', stagger: { each: 0.035, from: back ? 'end' : 'start' } })
          .fromTo(word(), { yPercent: back ? -112 : 112, fontVariationSettings: '"wght" 900, "wdth" 50' }, { yPercent: 0, fontVariationSettings: '"wght" 900, "wdth" 120', duration: 0.5, ease: 'expo.out' }, 0.55)
          .set({}, {}, 1.05);
      },
      show: (back) => gsap.timeline()
        .to(word(), { yPercent: back ? 112 : -112, duration: 0.35, ease: 'expo.in' })
        .to(facets(), { ...out, duration: 0.85, ease: 'expo.inOut', stagger: { each: 0.035, from: back ? 'start' : 'end' } }, 0.16)
        .set(box.current, { visibility: 'hidden' }),
    };
  }, []);
  return (
    <div className="cover" ref={box} aria-hidden="true">
      {shades.map((shade, i) => <div key={shade} className="cover-facet" style={{ clipPath: wedge(i), background: `color-mix(in oklab, var(--tint), #050505 ${100 - shade}%)` }} />)}
      <p><span className="cover-word" /></p>
    </div>
  );
});
export default Cover;
