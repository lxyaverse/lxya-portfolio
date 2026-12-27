import React, { useRef } from 'react';
import { gsap, useMotion } from '../motion';
import { S } from '../scene/state';

const Lost = () => {
  const page = useRef(null);
  useMotion(page, ({ wide }) => { document.documentElement.classList.add('ready'); gsap.killTweensOf(S); Object.assign(S, { x: wide ? 0.72 : 0.6, y: 0.5, size: 0.6, open: 2.2, focus: 0, tint: -1, lines: 0.6, dim: 0.8, band: 0, globe: 0 }); });
  return (
    <section className="wrap lost" ref={page}>
      <h1 tabIndex={-1}>This piece is missing</h1>
      <p className="lead">There is no page at this address.</p>
      <p className="row"><a className="button" href="/">Go home</a><a className="link" href="/work">See the projects</a></p>
    </section>
  );
};
export default Lost;
