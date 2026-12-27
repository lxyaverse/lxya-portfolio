import React, { useRef, useState } from 'react';
import { education, principles, skillGroups } from '../data/about';
import { projects } from '../data/projects';
import { person } from '../data/site';
import { gsap, light, rise, ScrollTrigger, useMotion } from '../motion';
import Figure from '../parts/Figure';
import { Letters, Out, Words } from '../parts/Text';
import { COLORS } from '../scene/colors';
import { pose, S } from '../scene/state';

const skills = skillGroups.flatMap(({ skills: list }) => list);
const titleOf = (used) => (typeof used === 'string' ? projects.find((p) => p.slug === used).name : used.label);

const About = () => {
  const page = useRef(null);
  const [skill, setSkill] = useState(0);
  const chosen = skills[skill];

  const choose = (index) => {
    setSkill(index);
    const slug = skills[index].usedIn.find((used) => typeof used === 'string');
    S.skill = index;
    S.tint = slug ? projects.findIndex((p) => p.slug === slug) : -1;
  };

  useMotion(page, ({ wide }) => {
    const pick = gsap.utils.selector(page);
    document.documentElement.classList.add('ready');
    gsap.killTweensOf(S);
    Object.assign(S, { focus: 0, piece: 0, tint: -1, spin: 1, dim: 1, band: 0, globe: 0 });
    const first = wide ? { x: 0.82, y: 0.58, size: 0.7, open: 0.06, lines: 1 } : { x: 0.72, y: 0.8, size: 0.34, open: 0.06, lines: 0.6 };
    pose(first, 1.6);
    gsap.from(pick('.about-top h1 .ch > span'), { yPercent: 115, duration: 1.2, stagger: 0.03, ease: 'expo.out', delay: 0.1 });
    gsap.from(pick('.about-top > p'), { opacity: 0, y: 20, duration: 0.9, ease: 'expo.out', delay: 0.7 });
    gsap.to(pick('.about-side span'), { yPercent: -38, ease: 'none', scrollTrigger: { trigger: page.current, start: 'top top', end: '+=2200', scrub: 0.6 } });

    const gone = { x: wide ? 1.8 : 2.6, lines: 0, open: 0.3, globe: 0 };
    ScrollTrigger.create({ trigger: pick('.story')[0], start: 'top 60%', onEnter: () => pose({ x: wide ? 1.22 : 1.35, y: 0.5, size: wide ? 0.9 : 0.4, open: 0.4, dim: 0.5 }), onLeaveBack: () => pose({ ...first, dim: 1 }) });
    ScrollTrigger.create({ trigger: pick('.ways')[0], start: 'top 70%', onEnter: () => pose(gone), onLeaveBack: () => pose({ x: wide ? 1.22 : 1.35, size: wide ? 0.9 : 0.4, open: 0.4, lines: wide ? 1 : 0 }) });

    // Four habits, read sideways: the row moves left while the page scrolls down.
    const row = pick('.ways-row')[0];
    const far = () => Math.max(0, row.scrollWidth - innerWidth);
    const slide = gsap.to(row, { x: () => -far(), ease: 'none', scrollTrigger: { trigger: pick('.ways')[0], start: 'top top', end: () => `+=${far() * 1.15}`, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1 } });
    gsap.utils.toArray(pick('.way h3')).forEach((title) => gsap.fromTo(title, { fontVariationSettings: '"wght" 900, "wdth" 50' }, { fontVariationSettings: '"wght" 900, "wdth" 104', ease: 'none', scrollTrigger: { trigger: title, containerAnimation: slide, start: 'left 105%', end: 'left 35%', scrub: true } }));

    ScrollTrigger.create({ trigger: pick('.tools')[0], start: 'top 60%', end: 'bottom 40%',
      onEnter: () => pose({ x: wide ? 0.8 : 1.1, y: wide ? 0.36 : 0.14, size: wide ? 0.33 : 0.26, open: 0.08, dim: wide ? 1 : 0.45, lines: 0, globe: wide ? 1 : 0 }), onEnterBack: () => pose({ x: wide ? 0.8 : 1.1, open: 0.08, lines: 0, dim: wide ? 1 : 0.45, globe: wide ? 1 : 0 }),
      onLeave: () => pose(gone), onLeaveBack: () => pose(gone) });
    rise(page.current);
    light(page.current);
  });

  return (
    <div ref={page}>
      <section className="about-top wrap">
        <h1 tabIndex={-1} aria-label="Read first. Then build."><Letters className="line">Read first.</Letters><Letters className="line two">Then build.</Letters></h1>
        <p className="lead">{person.pitch} I am a computer science student at LNMIIT Jaipur.</p>
      </section>
      <p className="about-side" aria-hidden="true"><span>Lakshya Mittal</span></p>

      <section className="story wrap">
        <p className="big" data-light><Words>At Ascure Technologies I built features that shipped to real users. At Magma Core I learned to read a system before touching it.</Words></p>
        <div className="story-more">
          <p>Between June and July 2026 I did both at once: product work with Next.js, React, TypeScript and Firebase, and open-source telecom infrastructure as a Linux Foundation mentee, with Kubernetes, Docker and Wireshark.</p>
          <p>Outside that I build my own things. Some have users in mind, like a town where friends study together. Some started as a question, like whether an AI agent that says “done” can be made to prove it.</p>
        </div>
      </section>

      <section className="ways" data-tone aria-labelledby="ways">
        <div className="ways-row">
          <h2 id="ways">Four habits</h2>
          {principles.map(({ title, body }) => <article className="way" key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="tools wrap">
        <h2 data-rise><Words>Tools, and where I used them</Words></h2>
        <div className="tools-in">
          <div className="tools-list">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.skills.map((one) => { const i = skills.indexOf(one); return <li key={one.name}><button type="button" aria-pressed={i === skill} onPointerEnter={(event) => event.pointerType === 'mouse' && choose(i)} onFocus={() => choose(i)} onClick={() => choose(i)}>{one.name}</button></li>; })}</ul>
              </div>
            ))}
          </div>
          <div className="tools-used" aria-live="polite">
            <p className="tools-name">{chosen.name}</p>
            <ul>{chosen.usedIn.map((used) => <li key={titleOf(used)} style={{ '--c': COLORS[used] }}>{typeof used === 'string' ? <a href={`/work/${used}`}>{titleOf(used)}</a> : used.href ? <a href={used.href} target="_blank" rel="noopener noreferrer">{used.label}</a> : <span>{used.label}</span>}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="open wrap">
        <div>
          <h2 data-rise><Words>Still in class</Words></h2>
          {education.map((one) => <React.Fragment key={one.title}><p className="lead">{one.title}, {one.place}. {one.when}.</p><p className="dim" style={{ maxWidth: '34em', marginTop: '1rem' }}>{one.detail}</p></React.Fragment>)}
          <p className="row" style={{ marginTop: '1.4rem' }}><a className="button" href="/experience">See my experience</a><Out href={person.resume}>Resume</Out></p>
        </div>
        <Figure name="laptop" label="A laptop drawn in thin lines. Its parts lift under the pointer." className="open-figure" />
      </section>
    </div>
  );
};
export default About;
