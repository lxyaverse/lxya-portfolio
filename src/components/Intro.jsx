import React, { useLayoutEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/mock';
import { ensureGsap } from '../lib/gsapSetup';
import { announceReveal, introWillPlay, markIntroSeen } from '../lib/intro';

const FONT_TIMEOUT = 1200;
const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchmove', 'resize'];

/** The box around the letters themselves; the heading's own box spans its whole column. */
const textBox = (element) => {
  const range = document.createRange();
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const rects = [];
  while (walker.nextNode()) {
    range.selectNodeContents(walker.currentNode);
    rects.push(...range.getClientRects());
  }
  const left = Math.min(...rects.map((rect) => rect.left));
  const top = Math.min(...rects.map((rect) => rect.top));
  return {
    left,
    top,
    width: Math.max(...rects.map((rect) => rect.right)) - left,
    height: Math.max(...rects.map((rect) => rect.bottom)) - top,
  };
};

/**
 * Opening sequence: the name rises on a solid accent screen, then travels into
 * its place in the hero while a curved curtain lifts. The curtain holds an exact
 * copy of the hero heading and both move together, so the colours flip along the
 * curtain's edge. Any click, key or scroll fast-forwards it.
 */
const Intro = () => {
  const [active, setActive] = useState(introWillPlay);
  const curtainRef = useRef(null);
  const nameRef = useRef(null);

  useLayoutEffect(() => {
    document.documentElement.classList.remove('intro-pending');
    if (!active) return undefined;

    const { gsap } = ensureGsap();
    const curtain = curtainRef.current;
    const name = nameRef.current;
    const heading = document.querySelector('[data-hero-name]');
    let cancelled = false;
    let ctx;
    let timeline;

    const finish = () => {
      markIntroSeen();
      announceReveal();
      setActive(false);
    };
    // Scrolling also skips, but must not move the page: both names have to stay aligned.
    const skip = (event) => {
      if ((event.type === 'wheel' || event.type === 'touchmove') && event.cancelable) event.preventDefault();
      timeline?.timeScale(4);
    };

    const play = () => {
      if (cancelled) return;
      if (!heading) {
        finish();
        return;
      }

      ctx = gsap.context(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const box = heading.getBoundingClientRect();
        const text = textBox(heading);

        gsap.set(name, { left: box.left, top: box.top, width: box.width, visibility: 'visible' });

        // Enlarge around the text's own corner, centred on screen.
        const scale = Math.min((width * 0.82) / text.width, (height * 0.66) / text.height);
        const names = [name, heading];
        gsap.set(names, {
          transformOrigin: `${text.left - box.left}px ${text.top - box.top}px`,
          x: (width - text.width * scale) / 2 - text.left,
          y: (height - text.height * scale) / 2 - text.top,
          scale,
          force3D: false,
        });

        const lift = { progress: 0 };
        const drawCurtain = () => {
          const edge = height * (1 - lift.progress);
          const sag = Math.sin(Math.PI * lift.progress) * Math.min(height * 0.36, width * 0.5);
          curtain.style.clipPath = `path("M0 0H${width}V${edge}Q${width / 2} ${edge + sag} 0 ${edge}Z")`;
        };

        timeline = gsap.timeline({ onComplete: finish });
        timeline
          .from('.intro-line', { yPercent: 125, rotate: 5, duration: 0.95, ease: 'expo.out', stagger: 0.12 }, 0.1)
          .addLabel('lift', 1.0)
          .call(announceReveal, null, 'lift+=0.45')
          .to(names, { x: 0, y: 0, scale: 1, duration: 1.25, ease: 'power3.inOut', force3D: false }, 'lift')
          .to(lift, { progress: 1, duration: 1.25, ease: 'power3.inOut', onUpdate: drawCurtain }, 'lift');
      });

      SKIP_EVENTS.forEach((type) => window.addEventListener(type, skip, { passive: false }));
    };

    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fonts, new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT))]).then(play);

    return () => {
      cancelled = true;
      SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip));
      ctx?.revert();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div ref={curtainRef} aria-hidden="true" className="fixed inset-0 z-[100] touch-none overflow-hidden bg-accent">
      <p ref={nameRef} className="invisible absolute font-display text-display font-normal text-paper">
        <span className="intro-mask">
          <span className="intro-line">{personalInfo.shortName}</span>
        </span>
        <span className="intro-mask">
          <span className="intro-line">Mittal</span>
        </span>
      </p>
    </div>
  );
};

export default Intro;
