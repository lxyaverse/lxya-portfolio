import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { gsap } from '../motion';

/** The page change: a colour leads, black follows with the next page's name, then both leave the way they were going. */
const Cover = forwardRef((_, handle) => {
  const box = useRef(null);
  useImperativeHandle(handle, () => {
    const parts = () => [box.current.querySelector('.cover-colour'), box.current.querySelector('.cover-black')];
    const word = () => box.current.querySelector('.cover-word');
    const shut = (back) => (back ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)');
    return {
      hide: (name, colour, back) => {
        const [tint, black] = parts();
        tint.style.background = colour;
        word().textContent = name;
        return gsap.timeline()
          .set(box.current, { visibility: 'visible' })
          .fromTo(tint, { clipPath: shut(back) }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.52, ease: 'expo.inOut' })
          .fromTo(black, { clipPath: shut(back) }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.52, ease: 'expo.inOut' }, 0.09)
          .fromTo(word(), { yPercent: back ? -112 : 112, fontVariationSettings: '"wght" 900, "wdth" 50' }, { yPercent: 0, fontVariationSettings: '"wght" 900, "wdth" 120', duration: 0.5, ease: 'expo.out' }, 0.3);
      },
      show: (back) => {
        const [tint, black] = parts();
        return gsap.timeline()
          .set(tint, { clipPath: 'inset(0% 0% 0% 0%)' })
          .to(word(), { yPercent: back ? 112 : -112, duration: 0.4, ease: 'expo.in' })
          .to(black, { clipPath: shut(!back), duration: 0.62, ease: 'expo.inOut' }, 0.22)
          .to(tint, { clipPath: shut(!back), duration: 0.62, ease: 'expo.inOut' }, 0.31)
          .set(box.current, { visibility: 'hidden' });
      },
    };
  }, []);
  return (
    <div className="cover" ref={box} aria-hidden="true">
      <div className="cover-colour" />
      <div className="cover-black"><p><span className="cover-word" /></p></div>
    </div>
  );
});
export default Cover;
