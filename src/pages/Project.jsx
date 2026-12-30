import React, { useEffect, useRef } from 'react';
import { features, gallery } from '../data/more';
import { getProject, nextProject, projects } from '../data/projects';
import { gsap, light, rise, ScrollTrigger, useMotion } from '../motion';
import Figure from '../parts/Figure';
import { scenes } from '../parts/scenes';
import { Letters, Out, Words } from '../parts/Text';
import { COLORS } from '../scene/colors';
import { fresh, pose, S } from '../scene/state';

/** How each project speaks: the width of its name, where its piece hangs, and the drawing beside its workings. */
const looks = {
  driftline: { size: 16.2, wdth: 112, at: [0.66, 0.36], figure: 'terrain', label: 'A field of small columns that rises under the pointer.', shift: 'Turning a season into evidence' },
  'synapse-ai': { size: 22.1, wdth: 62, at: [0.72, 0.36], figure: 'riffle', label: 'A row of cards. The ones near the pointer lift out.', shift: 'From your notes to an answer' },
  maplewood: { size: 15, wdth: 88, at: [0.6, 0.34], figure: 'relay', label: 'Small blocks passing a signal along a line.', shift: 'One town, drawn in every browser' },
  bridgr: { size: 27, wdth: 84, at: [0.74, 0.32], figure: 'stack', label: 'Flat plates stacked on each other. They separate under the pointer.', shift: 'From a brief to a short list' },
  decisiongraph: { size: 17, wdth: 60, at: [0.62, 0.34], figure: 'hub', label: 'One centre block joined to the blocks around it.', shift: 'Between Confluence and Jira' },
  proofrail: { size: 18.4, wdth: 88, at: [0.68, 0.34], figure: 'sieve', label: 'Pieces falling through a plate with holes. Only some fit.', shift: 'What “done” has to survive' },
};
const mine = {
  driftline: 'Every commit in the public repo is mine.',
  'synapse-ai': 'Every commit in the public repo is mine, from reading the files to the quiz screens.',
  maplewood: 'Every commit in the public repo is mine, more than a hundred so far.',
  bridgr: 'The repo shows who did what: v0’s commits sit beside mine.',
  decisiongraph: 'Every commit in the public repo is mine.',
  proofrail: 'The public repo is mine.',
};

const Project = ({ slug }) => {
  const page = useRef(null);
  const demo = useRef(null);
  const p = getProject(slug);
  const next = nextProject(slug);
  const index = projects.indexOf(p);
  const look = looks[slug];
  const { beats, made, Draw, play } = scenes[slug];
  const made2 = p.limits.filter((line) => line.startsWith('I built it'));
  const limits = p.limits.filter((line) => !line.startsWith('I built it'));
  const shots = [...(p.shot ? [{ ...p.shot, file: slug }] : []), ...(gallery[slug] ?? [])];

  // The demos are plain DOM and fairly large, so they load when they are close.
  useEffect(() => {
    let gone = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      import('../parts/demos').then(({ demos }) => { if (!gone && !demo.current.childElementCount) { demos[slug](demo.current); ScrollTrigger.refresh(); } });
    }, { rootMargin: '900px' });
    watch.observe(demo.current);
    return () => { gone = true; watch.disconnect(); };
  }, [slug]);

  useMotion(page, ({ wide }) => {
    const pick = gsap.utils.selector(page);
    document.documentElement.classList.add('ready');
    gsap.killTweensOf(S);
    const first = wide ? { x: look.at[0], y: look.at[1], size: 0.54 } : { x: 0.6, y: 0.36, size: 0.36 };
    const away = { x: wide ? 1.7 : 2.6, y: 0.4, size: 0.6, lines: 0 };
    Object.assign(S, { ...fresh, ...first, x: first.x + 0.25, focus: 1, piece: index, tint: index, lines: 0.6, open: 1.5 });
    pose({ ...first, open: 0.62 }, 1.8);

    const letters = pick('h1 .ch > span');
    gsap.from(letters, { yPercent: 118, duration: 1.2, stagger: 0.04, ease: 'expo.out', delay: 0.15 });
    gsap.from(pick('.case-foot > *'), { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, ease: 'expo.out', delay: 0.6 });
    gsap.to(pick('h1'), { xPercent: -9, ease: 'none', scrollTrigger: { trigger: pick('.case-top')[0], start: 'top top', end: 'bottom top', scrub: 0.4 } });

    ScrollTrigger.create({
      trigger: pick('.case-ask')[0], start: 'top 55%',
      onEnter: () => pose({ x: wide ? 1.08 : 1.1, y: wide ? 0.5 : 0.1, size: wide ? 0.95 : 0.3, open: 0.9, dim: wide ? 0.8 : 0.5, lines: 0 }),
      onLeaveBack: () => pose({ ...first, open: 0.62, dim: 1, lines: 0.6 }),
    });
    const scene = pick('.scene')[0];
    ScrollTrigger.create({ trigger: scene, start: 'top 75%', onEnter: () => pose(away, 1), onLeaveBack: () => pose({ x: wide ? 1.08 : 1.1, y: wide ? 0.5 : 0.1, size: wide ? 0.95 : 0.3, dim: wide ? 0.8 : 0.5 }) });

    // The scene is three beats long. Its words change on the beat, and its drawing follows the scroll exactly.
    const line = gsap.timeline({ defaults: { ease: 'power1.out' }, scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
    play(line, pick);
    const says = pick('.beats > div');
    says.forEach((say, i) => {
      if (i) line.set(say, { visibility: 'visible' }, i).fromTo(say.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.18, stagger: 0.04 }, i);
      if (i < says.length - 1) line.to(say.children, { yPercent: -60, opacity: 0, duration: 0.14 }, i + 0.86).set(say, { visibility: 'hidden' }, i + 1);
    });
    line.set({}, {}, 3.25);

    gsap.from(pick('.steps-line'), { scaleY: 0, ease: 'none', scrollTrigger: { trigger: pick('.steps')[0], start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
    gsap.utils.toArray(pick('.steps li')).forEach((step) => gsap.fromTo(step, { opacity: 0.25 }, { opacity: 1, duration: 0.4, scrollTrigger: { trigger: step, start: 'top 66%', toggleActions: 'play none none reverse' } }));

    // The one decision worth remembering gets the whole screen in the project's colour.
    const choice = pick('.choice')[0];
    if (choice) gsap.fromTo(choice, { clipPath: `inset(0% ${wide ? 34 : 12}% 0% ${wide ? 34 : 12}%)` }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: choice, start: 'top 90%', end: 'top 15%', scrub: 0.3 } });

    // Each picture lies on its back until you reach it, then stands up. After that it leans with the pointer.
    gsap.utils.toArray(pick('.shots figure')).forEach((figure, i) => {
      const frame = figure.querySelector('.shot-frame');
      gsap.fromTo(frame, { transformPerspective: 1100, transformOrigin: '50% 100%', rotateX: wide ? 52 : 30, rotateY: i % 2 ? -9 : 9, scale: 0.84 }, { rotateX: 0, rotateY: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: figure, start: 'top bottom', end: 'top 24%', scrub: 0.4 } });
      if (!wide) return;
      gsap.set(figure, { transformPerspective: 1300 });
      const [turnX, turnY] = ['rotationX', 'rotationY'].map((axis) => gsap.quickTo(figure, axis, { duration: 0.7, ease: 'power3.out' }));
      figure.onpointermove = (event) => { const box = frame.getBoundingClientRect(); turnY(((event.clientX - box.left) / box.width - 0.5) * 7); turnX((0.5 - (event.clientY - box.top) / box.height) * 5); };
      figure.onpointerleave = () => { turnX(0); turnY(0); };
    });

    const last = pick('.next')[0];
    ScrollTrigger.create({
      trigger: last, start: 'top 62%',
      onEnter: () => { S.tint = projects.indexOf(next); Object.assign(S, { piece: projects.indexOf(next) }); pose({ x: wide ? 0.7 : 0.62, y: wide ? 0.42 : 0.36, size: wide ? 0.66 : 0.36, open: 0.6, dim: 1, lines: 0.5 }); },
      onLeaveBack: () => { S.tint = index; pose(away, 0.8); },
    });
    rise(page.current);
    light(page.current);
  }, [slug]);

  return (
    <article className="case" ref={page} style={{ '--c': COLORS[slug] }}>
      <section className="case-top wrap">
        <h1 tabIndex={-1} aria-label={p.name} style={{ fontSize: `min(${look.size}vw, 62vh)`, fontStretch: `${look.wdth}%` }}><Letters>{p.name}</Letters></h1>
        <div className="case-foot">
          <div><p className="case-kind">{p.kind}</p><p className="lead">{p.summary}</p></div>
          <p className="row">
            {p.liveUrl && <Out href={p.liveUrl} className="button">Open the live site</Out>}
            <Out href={p.sourceUrl}>Read the code</Out>
            {p.firstUrl && <Out href={p.firstUrl}>Open the first version</Out>}
            {p.liveNote && <span className="dim">{p.liveNote[0].toUpperCase() + p.liveNote.slice(1)}</span>}
          </p>
        </div>
      </section>

      <section className="case-ask wrap" aria-label="The problem">
        <p className="big" data-light><Words>{p.problem[0]}</Words></p>
        <p>{p.problem[1]}</p>
        <p className="dim">Made for: {p.audience[0].toLowerCase() + p.audience.slice(1)}</p>
      </section>

      <section className="scene wrap" aria-label="The idea">
        <div className="scene-pin">
          <div className="beats">{beats.map(([title, text]) => <div key={title}><h2>{title}</h2><p>{text}</p></div>)}</div>
          <Draw />
          <p className="scene-made">{made}</p>
        </div>
      </section>

      <section className="case-how wrap">
        <div>
          <h2 data-rise><Words>{look.shift}</Words></h2>
          <p className="lead">{p.how.intro}</p>
          <Figure name={look.figure} label={look.label} colour={COLORS[slug]} />
        </div>
        <div className="steps">
          <span className="steps-line" aria-hidden="true" />
          <ol>{p.how.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol>
        </div>
      </section>

      {p.decision && (
        <section className="choice" data-tone>
          <h2>{p.decision.title}</h2>
          <div>{p.decision.body.map((text) => <p key={text}>{text}</p>)}</div>
        </section>
      )}

      <section className="tryit wrap">
        <div>
          <h2 data-rise><Words>{p.question}</Words></h2>
          <p className="lead" style={{ marginTop: '1.4rem' }}>Try the rule yourself.</p>
          <p className="dim" style={{ marginTop: '.8rem', maxWidth: '30em' }}>{p.origin}</p>
        </div>
        <div className="demo" ref={demo} />
      </section>

      {shots.length > 0 && (
        <section className="shots wrap" aria-label="Pictures of the product">
          {shots.map((shot) => (
            <figure key={shot.file}>
              <div className="shot-frame"><img src={`/shots/${shot.file}-1600.webp`} srcSet={`/shots/${shot.file}-800.webp 800w, /shots/${shot.file}-1600.webp ${shot.width}w`} sizes="(min-width: 56rem) 78vw, 94vw" alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" /></div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <section className="does wrap">
        <h2 data-rise><Words>What you can do in it</Words></h2>
        <dl>{features[slug].map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
      </section>

      <section className="plain wrap">
        <div><h2>My part</h2><p>{mine[slug]}</p>{made2.map((line) => <p key={line}>{line}</p>)}<p className="dim">Built with {p.stack.slice(0, -1).join(', ')} and {p.stack.at(-1)}.</p></div>
        <div><h2>What has been checked</h2><ul>{p.proof.points.map((line) => <li key={line}>{line}</li>)}</ul><p className="dim" style={{ marginTop: '.8rem' }}>{p.proof.measured}</p></div>
        <div><h2>What it cannot do yet</h2><ul>{limits.map((line) => <li key={line}>{line}</li>)}</ul></div>
      </section>

      <a className="next" href={`/work/${next.slug}`} style={{ '--c': COLORS[next.slug] }}>
        <span className="lead">Next project</span>
        <span className="next-name">{next.name}</span>
      </a>
    </article>
  );
};
export default Project;
