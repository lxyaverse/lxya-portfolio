import React, { useEffect, useRef, useState } from 'react';
import { ensureGsap, prefersReducedMotion } from '../lib/gsapSetup';

export const INTRO_KEY = 'lm-intro-seen';

/** Whether the opening sequence will play for this visit. */
export const introWillPlay = () => {
  try {
    return !prefersReducedMotion() && !window.sessionStorage.getItem(INTRO_KEY);
  } catch (error) {
    return false;
  }
};

/**
 * A short opening sequence: monogram, a counting line, then a curtain that lifts
 * to reveal the page. Plays once per browser session, never under reduced motion.
 */
const Intro = () => {
  const [active, setActive] = useState(introWillPlay);
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const { gsap } = ensureGsap();
    const counter = { value: 0 };
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(INTRO_KEY, '1');
          } catch (error) {
            // storage can be unavailable; the intro would just play again
          }
          setActive(false);
        },
      });

      tl.from('.intro-mark span', { yPercent: 110, duration: 0.7, ease: 'expo.out', stagger: 0.08 })
        .to(counter, {
          value: 100,
          duration: 1.1,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (!countRef.current || !barRef.current) return;
            countRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0');
            barRef.current.style.transform = `scaleX(${counter.value / 100})`;
          },
        }, 0.2)
        .to('.intro-inner', { opacity: 0, y: -16, duration: 0.35, ease: 'power2.in' })
        .to(rootRef.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.05');
    }, rootRef);

    return () => {
      ctx.revert();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [active]);

  if (!active) return null;

  return (
    <div ref={rootRef} aria-hidden="true" className="fixed inset-0 z-[100] grid place-items-center bg-paper">
      <div className="intro-inner w-64 text-center">
        <p className="intro-mark overflow-hidden font-display text-7xl leading-none text-ink">
          <span className="inline-block">L</span>
          <span className="inline-block text-accent">M</span>
        </p>
        <p className="label mt-6">Full-Stack Developer</p>
        <div className="mt-8 h-px w-full bg-rule">
          <div ref={barRef} className="h-px origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
        </div>
        <p ref={countRef} className="mt-3 font-mono text-[0.68rem] tracking-[0.2em] text-ink-faint">
          000
        </p>
      </div>
    </div>
  );
};

export default Intro;
