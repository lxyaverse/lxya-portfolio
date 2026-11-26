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

/** Oversized extruded lettering that leans toward the pointer. */
export const ExtrudedName = ({ text }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const move = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      ref.current.style.transform = `rotateX(${14 - y * 28}deg) rotateY(${x * 40}deg)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <div aria-hidden="true" className="extrude-stage">
      <div ref={ref} className="extrude">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ transform: `translateZ(${(i - 13) * 3}px)`, opacity: i === 13 ? 1 : 0.1 + i * 0.03 }}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};
