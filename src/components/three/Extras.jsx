import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/gsapSetup';

/** A tumbling wireframe cube used as scenery behind section content. */
export const WireCube = ({ className, size = 90, delay = 0 }) => (
  <span aria-hidden="true" className={`wire-stage ${className}`} style={{ '--size': `${size}px` }}>
    <span className="wire-cube" style={{ animationDelay: `${delay}s` }}>
      {[0, 1, 2, 3, 4, 5].map((face) => (
        <i key={face} />
      ))}
    </span>
  </span>
);

/** Soft light that trails the mouse. Hidden on touch devices through CSS. */
export const CursorGlow = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const move = (event) => {
      ref.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      ref.current.style.opacity = 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-glow" />;
};
