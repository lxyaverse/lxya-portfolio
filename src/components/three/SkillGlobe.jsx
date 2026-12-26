import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/gsapSetup';

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Skill names spread evenly over a sphere that turns, and follows a drag. */
const SkillGlobe = ({ items }) => {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const nodes = Array.from(host.children);
    const points = nodes.map((_, i) => {
      const y = 1 - ((i + 0.5) / nodes.length) * 2;
      const r = Math.sqrt(1 - y * y);
      return [Math.cos(GOLDEN * i) * r, y, Math.sin(GOLDEN * i) * r];
    });

    const reduced = prefersReducedMotion();
    const rotation = { x: -0.25, y: 0 };
    const velocity = { x: 0, y: 0.003 };
    let last = null;
    let frame = 0;

    const draw = () => {
      const radius = Math.min(host.clientWidth, host.clientHeight * 1.5) * 0.4;
      const [sx, cx] = [Math.sin(rotation.x), Math.cos(rotation.x)];
      const [sy, cy] = [Math.sin(rotation.y), Math.cos(rotation.y)];
      points.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;
        const z1 = z * cy - x * sy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        const node = nodes[i];
        node.style.transform = `translate(-50%, -50%) translate(${x1 * radius}px, ${
          y2 * Math.min(radius, host.clientHeight * 0.44)
        }px) scale(${0.6 + depth * 0.6})`;
        node.style.opacity = 0.18 + depth * 0.82;
        node.style.zIndex = Math.round(depth * 100);
      });
    };

    const tick = () => {
      if (!last) {
        rotation.x += velocity.x;
        rotation.y += velocity.y;
        velocity.x *= 0.94;
        velocity.y += (0.003 - velocity.y) * 0.03;
      }
      draw();
      frame = window.requestAnimationFrame(tick);
    };

    const down = (event) => {
      last = [event.clientX, event.clientY];
      host.setPointerCapture(event.pointerId);
    };
    const move = (event) => {
      if (!last) return;
      velocity.y = (event.clientX - last[0]) * 0.005;
      velocity.x = (event.clientY - last[1]) * -0.005;
      rotation.y += velocity.y;
      rotation.x += velocity.x;
      last = [event.clientX, event.clientY];
      if (reduced) draw();
    };
    const up = () => {
      last = null;
    };

    host.addEventListener('pointerdown', down);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerup', up);
    host.addEventListener('pointercancel', up);

    draw();
    const visibility = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reduced) frame = window.requestAnimationFrame(tick);
    });
    visibility.observe(host);

    return () => {
      window.cancelAnimationFrame(frame);
      visibility.disconnect();
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', up);
    };
  }, [items]);

  // Decorative: the same skills are listed in the cards underneath.
  return (
    <div ref={hostRef} aria-hidden="true" className="globe">
      {items.map((item) => (
        <span key={item} className="globe-item">
          {item}
        </span>
      ))}
    </div>
  );
};

export default SkillGlobe;
