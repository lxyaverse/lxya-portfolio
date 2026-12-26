import React, { useEffect, useRef } from 'react';
import { ensureGsap, prefersReducedMotion } from '../../lib/gsapSetup';

/**
 * A subtle pointer-driven 3D tilt, in the spirit of the depth-and-light
 * treatment on component-gallery sites like threeui.com. Kept gentle
 * (a few degrees, a soft glare) so it reads as polish, not a gimmick.
 */
const TiltCard = ({ children, className, max = 6 }) => {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const { gsap } = ensureGsap();
    const rotateX = gsap.quickTo(el, 'rotateX', { duration: 0.5, ease: 'power3.out' });
    const rotateY = gsap.quickTo(el, 'rotateY', { duration: 0.5, ease: 'power3.out' });
    const glareX = glareRef.current ? gsap.quickTo(glareRef.current, 'xPercent', { duration: 0.5 }) : null;
    const glareY = glareRef.current ? gsap.quickTo(glareRef.current, 'yPercent', { duration: 0.5 }) : null;
    const glareOpacity = glareRef.current ? gsap.quickTo(glareRef.current, 'opacity', { duration: 0.3 }) : null;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      rotateY((px - 0.5) * max * 2);
      rotateX((0.5 - py) * max * 2);
      glareX?.(px * 100 - 50);
      glareY?.(py * 100 - 50);
      glareOpacity?.(0.5);
    };

    const onLeave = () => {
      rotateX(0);
      rotateY(0);
      glareOpacity?.(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [max]);

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <div ref={cardRef} className="relative h-full w-full will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
        {children}
        <span
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.35), transparent 60%)',
            mixBlendMode: 'overlay',
          }}
        />
      </div>
    </div>
  );
};

export default TiltCard;
