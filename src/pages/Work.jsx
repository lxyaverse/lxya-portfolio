import React, { useRef } from 'react';
import { projects } from '../data/projects';
import { gsap, useMotion } from '../motion';
import { Words } from '../parts/Text';
import { COLORS } from '../scene/colors';
import { fresh, pose, S } from '../scene/state';

const Work = () => {
  const page = useRef(null);
  useMotion(page, ({ wide }) => {
    const pick = gsap.utils.selector(page);
    document.documentElement.classList.add('ready');
    const rest = wide ? { x: 0.56, y: 0.56, size: 0.42, dim: 0.9 } : { x: 0.88, y: 0.3, size: 0.09, dim: 1 };
    gsap.killTweensOf(S);
    Object.assign(S, { ...fresh, dim: S.dim });
    pose({ ...rest, open: 0.16, lines: wide ? 0.3 : 0 }, 1.2);
    gsap.from(pick('.index-name'), { yPercent: 40, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out', clearProps: 'transform,opacity' });

    const rows = pick('.index li a');
    const shots = pick('.index-shot img');
    const show = (i) => {
      S.tint = i;
      rows.forEach((row, k) => row.classList.toggle('on', k === i));
      pose({ piece: i, focus: 1, open: 0.5 }, 0.9);
      shots.forEach((shot) => gsap.to(shot, Number(shot.dataset.i) === i
        ? { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out', overwrite: true }
        : { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.4, ease: 'expo.out', overwrite: true, onComplete: () => gsap.set(shot, { clipPath: 'inset(100% 0% 0% 0%)' }) }));
    };
    const off = () => {
      S.tint = -1;
      list.classList.remove('tour');
      rows.forEach((row) => row.classList.remove('on'));
      pose({ focus: 0, open: 0.16 }, 0.9);
      shots.forEach((shot) => gsap.to(shot, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.4, overwrite: true }));
    };
    const list = pick('.index ol')[0];
    const on = (event) => { tour?.kill(); list.classList.remove('tour'); show(rows.indexOf(event.currentTarget)); };
    let tour;
    let follow;
    if (wide) {
      // Until someone points at a project, the list shows itself once from top to bottom.
      tour = gsap.timeline({ delay: 2.2, onComplete: off });
      rows.forEach((_, i) => tour.call(() => { list.classList.add('tour'); show(i); }, [], i * 2.3));
      tour.set({}, {}, rows.length * 2.3);
      rows.forEach((row) => { row.addEventListener('pointerenter', on); row.addEventListener('focus', on); });
      list.addEventListener('pointerleave', off);
      list.addEventListener('focusout', off);
    } else {
      // On a phone the core is small and stands beside the name you have scrolled to.
      const names = pick('.index-name');
      let now = -1;
      follow = () => {
        const read = innerHeight * (0.3 + 0.45 * (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
        const middles = names.map((name) => { const box = name.getBoundingClientRect(); return box.top + box.height / 2; });
        const nearest = middles.reduce((best, y, i) => (Math.abs(y - read) < Math.abs(middles[best] - read) ? i : best), 0);
        if (nearest !== now) { now = nearest; show(now); }
        S.y += (middles[now] / innerHeight - S.y) * 0.22;
      };
      gsap.killTweensOf(S, 'y');
      gsap.ticker.add(follow);
    }
    return () => {
      if (follow) gsap.ticker.remove(follow);
      rows.forEach((row) => { row.removeEventListener('pointerenter', on); row.removeEventListener('focus', on); });
      list.removeEventListener('pointerleave', off);
      list.removeEventListener('focusout', off);
    };
  });
  return (
    <div ref={page}>
      <section className="index wrap">
        <h1 tabIndex={-1}><Words>Six projects, each with something to try</Words></h1>
        <p>Three AI tools, two web apps and a checker that trusts nobody.</p>
        <ol>
          {projects.map((p) => (
            <li key={p.slug} style={{ '--c': COLORS[p.slug] }}>
              <a href={`/work/${p.slug}`}>
                <span className="index-name">{p.name}</span>
                <span className="index-more"><span>{p.summary}</span><span>{p.stack.slice(0, 4).join(', ')}</span></span>
              </a>
            </li>
          ))}
        </ol>
        <div className="index-shot" aria-hidden="true">
          {projects.map((p, i) => p.shot && <img key={p.slug} data-i={i} className={i > 2 ? 'high' : undefined} src={`/shots/${p.slug}-800.webp`} alt="" loading="lazy" width="800" height={Math.round((p.shot.height / p.shot.width) * 800)} />)}
        </div>
      </section>
    </div>
  );
};
export default Work;
