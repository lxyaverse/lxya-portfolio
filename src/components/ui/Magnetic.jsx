import React, { useEffect, useRef } from 'react';
import { ensureGsap, prefersReducedMotion } from '../../lib/gsapSetup';

/**
 * Wraps a single child (usually a button or link) and makes it drift toward
 * the cursor within `strength` px, snapping back with an elastic ease on
 * leave. A lightweight, GSAP-quickTo take on the magnetic-button pattern
 * used across modern product sites (21st.dev's component gallery among them).
 */
const Magnetic = ({ children, strength = 16, className }) => {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      xTo((relX / rect.width) * strength);
      yTo((relY / rect.height) * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return (
    <span ref={wrapRef} className={`inline-block will-change-transform ${className ?? ''}`}>
      {children}
    </span>
  );
};

export default Magnetic;
