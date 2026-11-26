import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from '../../lib/gsapSetup';

/**
 * A 3D carousel: every item sits on the face of an upright cylinder. Spin it by
 * dragging or with the buttons; it drifts on its own while left alone.
 */
const WinsRing = ({ items }) => {
  const ringRef = useRef(null);
  const angle = useRef(0);
  const target = useRef(null);
  const drag = useRef(null);
  const paused = useRef(false);
  const [front, setFront] = useState(0);
  const step = 360 / items.length;

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let frame;
    // Advance one card at a time, so it always comes to rest facing front.
    const timer = window.setInterval(() => {
      if (!reduced && !drag.current && !paused.current) {
        target.current = (Math.round((target.current ?? angle.current) / step) - 1) * step;
      }
    }, 2800);
    const tick = () => {
      if (target.current !== null) {
        angle.current += (target.current - angle.current) * (reduced ? 1 : 0.1);
        if (Math.abs(target.current - angle.current) < 0.05) target.current = null;
      }
      ringRef.current.style.transform = `translateZ(calc(var(--ring-radius) * -1)) rotateY(${angle.current}deg)`;
      const index = ((Math.round(-angle.current / step) % items.length) + items.length) % items.length;
      setFront(index);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.clearInterval(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [items.length, step]);

  const turn = (direction) => {
    const from = target.current ?? angle.current;
    target.current = (Math.round(from / step) - direction) * step;
  };

  const onPointerDown = (event) => {
    drag.current = { x: event.clientX };
    target.current = null;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!drag.current) return;
    angle.current += (event.clientX - drag.current.x) * 0.3;
    drag.current.x = event.clientX;
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    target.current = Math.round(angle.current / step) * step;
  };

  return (
    <div
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <div
        aria-hidden="true"
        className="ring-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={ringRef} className="ring">
          {items.map((item, i) => (
            <div
              key={item.id}
              className={`ring-card ${i === front ? 'ring-card-front' : ''}`}
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--ring-radius))` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="label">{item.kind}</span>
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-accent">{item.year}</span>
              </div>
              <h3 className="mt-auto font-display text-xl leading-tight text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{item.org}</p>
            </div>
          ))}
        </div>
        <div className="ring-floor" />
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous win" className="btn-ghost !p-3">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="label w-20 text-center">
          {front + 1} / {items.length}
        </span>
        <button type="button" onClick={() => turn(1)} aria-label="Next win" className="btn-ghost !p-3">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.id}>
            {item.title}, {item.org}, {item.year}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WinsRing;
