import React, { useRef } from 'react';
import { projects } from '../data/projects';
import { person } from '../data/site';
import { gsap, light, rise, ScrollTrigger, useMotion } from '../motion';
import { stretch } from '../motion/stretch';
import Figure from '../parts/Figure';
import { Letters, Words } from '../parts/Text';
import { COLORS } from '../scene/colors';
import { pose, S } from '../scene/state';

const interests = [
  ['Artificial intelligence', 'Synapse AI answers from your own notes and shows the page.'],
  ['Quantitative development', 'Driftline puts a probability on every change it reports.'],
  ['Systems engineering', 'At Magma Core I read Kubernetes logs and Wireshark captures.'],
  ['Competitive programming', 'Data structures and algorithms, against the clock.'],
  ['Open source', 'The code for all six projects here is public.'],
  ['Building products', 'Four of the six are online.'],
];

const Home = () => {
  const page = useRef(null);

  useMotion(page, ({ wide }) => {
    const pick = gsap.utils.selector(page);
    const rest = wide ? { x: 0.52, y: 0.5, size: 0.62 } : { x: 0.5, y: 0.47, size: 0.42 };
    gsap.killTweensOf(S);
    Object.assign(S, { ...rest, focus: 0, piece: 0, tint: -1, spin: 1, lines: 1, dim: 1, band: 0, globe: 0 });

    // Opening: six pieces fly in and close around the centre while the name comes up behind them.
    document.documentElement.classList.add('ready');
    const arrive = () => gsap.fromTo(S, { open: 3.4, size: rest.size * 0.8 }, { open: 0.14, size: rest.size, duration: 2.6, ease: 'expo.out', overwrite: 'auto' });
    if (document.documentElement.classList.contains('live')) arrive();
    else { S.open = 3.4; addEventListener('core', arrive, { once: true }); }
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from(pick('.hero-a.under .ch > span'), { yPercent: 105, duration: 1.3, stagger: 0.055 }, 0.05)
      .from(pick('.hero-b.under .ch > span'), { yPercent: -105, duration: 1.3, stagger: { each: 0.055, from: 'end' } }, 0.2)
      .from(pick('.hero-name .over'), { opacity: 0, duration: 1 }, 1)
      .from(pick('.hero-say, .hero-go'), { opacity: 0, y: 18, duration: 0.9, stagger: 0.12 }, 0.85)
      .from('.bar', { yPercent: -110, duration: 0.9, clearProps: 'transform' }, 0.9);

    const rows = ['a', 'b'].map((row) => pick(`.hero-${row}`));
    const stop = wide ? stretch(rows, { base: 112, reach: 70 }) : null;

    // Scrolling away: the two names slide apart and the core comes towards you.
    gsap.timeline({ scrollTrigger: { trigger: pick('.hero')[0], start: 'top top', end: 'bottom top', scrub: 0.5 } })
      .to(pick('.hero-a > span'), { xPercent: -42, ease: 'none' }, 0)
      .to(pick('.hero-b > span'), { xPercent: 42, ease: 'none' }, 0)
      .to(pick('.hero-say, .hero-go'), { opacity: 0, ease: 'none', duration: 0.25 }, 0);

    const at = (trigger, start, to, from) => ScrollTrigger.create({
      trigger: pick(trigger)[0], start,
      onEnter: () => pose(to), onLeaveBack: () => pose(from),
    });
    const beside = wide ? { x: 0.93, y: 0.53, size: 0.6, open: 0.16, band: 1 } : { x: 1.02, y: 0.14, size: 0.42, open: 0.4 };
    at('.who', 'top 72%', { ...beside, focus: 0 }, { ...rest, open: 0.14, focus: 0, band: 0 });

    // The six pieces. The page holds still while the shell opens and turns one piece at a time to the front.
    const show = wide ? { x: 0.6, y: 0.47, size: 0.62, open: 0.62, lines: 0.35, band: 0 } : { x: 0.54, y: 0.38, size: 0.3, open: 0.6, lines: 0.3 };
    const aside = { x: wide ? 1.14 : 1.25, y: 0.5, size: wide ? 1.1 : 0.6, open: 0.2, focus: 0, lines: wide ? 1 : 0, dim: 0.3, band: 0 };
    const gone = { ...aside, x: wide ? 1.9 : 2.6, lines: 0 };
    const cards = pick('.piece');
    const names = pick('.pieces-under .pieces-names > span');
    const front = pick('.pieces-over .pieces-names > span');
    const track = pick('.pieces-names');
    let on = -1;
    const turnTo = (index) => {
      if (index === on) return;
      const down = index > on;
      cards.forEach((card, i) => {
        const inner = card.querySelectorAll('.piece-text > *');
        if (i === index) {
          card.inert = false;
          gsap.set(card, { visibility: 'visible' });
          gsap.fromTo(inner, { yPercent: down ? 40 : -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out', overwrite: true });
          const shot = card.querySelector('.piece-shot');
          if (shot) gsap.fromTo(shot, { clipPath: down ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'expo.inOut', overwrite: true });
        } else {
          card.inert = true;
          gsap.set(inner, { overwrite: true });
          gsap.set(card, { visibility: 'hidden' });
        }
      });
      [names, front].forEach((row) => row.forEach((name, i) => name.classList.toggle('on', i === index)));
      S.tint = index;
      on = index;
    };
    const place = (value) => {
      const low = Math.floor(value);
      const mid = (i) => names[Math.min(names.length - 1, i)].offsetLeft + names[Math.min(names.length - 1, i)].offsetWidth / 2;
      const x = mid(low) + (mid(low + 1) - mid(low)) * (value - low);
      gsap.set(track, { x: innerWidth / 2 - x });
    };
    turnTo(0);
    place(0);
    ScrollTrigger.create({
      trigger: pick('.pieces')[0], start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: ({ progress }) => {
        // Each project rests for a while, then the shell turns.
        const raw = progress * (projects.length - 0.001);
        const low = Math.floor(raw);
        const part = Math.min(1, Math.max(0, (raw - low - 0.62) / 0.38));
        const value = Math.min(projects.length - 1, low + part * part * (3 - 2 * part));
        S.piece = value;
        place(value);
        turnTo(Math.round(value));
      },
      onRefresh: () => place(S.piece),
    });
    ScrollTrigger.create({
      trigger: pick('.pieces')[0], start: 'top 60%', end: 'bottom 62%',
      onEnter: () => pose({ ...show, focus: 1 }), onEnterBack: () => { S.tint = on; pose({ ...show, focus: 1 }); },
      onLeaveBack: () => { S.tint = -1; pose({ ...beside, focus: 0, lines: 1 }); },
      onLeave: () => { S.tint = -1; pose(aside); },
    });

    gsap.utils.toArray(pick('.interest')).forEach((row, i) => {
      gsap.fromTo(row.querySelector('.interest-name'), { fontVariationSettings: '"wght" 800, "wdth" 50', xPercent: i % 2 ? 6 : -6 }, {
        fontVariationSettings: '"wght" 800, "wdth" 118', xPercent: 0, ease: 'none',
        scrollTrigger: { trigger: row, start: 'top 98%', end: 'top 45%', scrub: 0.5 },
      });
    });

    at('.open', 'top 80%', gone, aside);
    const end = pick('.end')[0];
    ScrollTrigger.create({
      trigger: end, start: 'top 55%',
      onEnter: () => pose({ ...(wide ? { x: 0.74, y: 0.52, size: 0.78 } : { x: 0.7, y: 0.24, size: 0.34 }), open: 0.02, focus: 0, band: 1, lines: wide ? 0.5 : 0.2, dim: wide ? 1 : 0.6 }, 1.8),
      onLeaveBack: () => pose(gone),
    });
    rise(page.current);
    light(page.current);
    return () => { stop?.(); removeEventListener('core', arrive); };
  });

  return (
    <div ref={page}>
      <section className="hero">
        <h1 tabIndex={-1} className="hero-name">
          <span className="sr">Lakshya Mittal</span>
          <span className="hero-line"><Letters className="hero-a under">Lakshya</Letters></span>
          <span className="hero-line two"><Letters className="hero-b under">Mittal</Letters></span>
        </h1>
        <div className="hero-name front" aria-hidden="true">
          <span className="hero-line over"><Letters className="hero-a">Lakshya</Letters></span>
          <span className="hero-line two over"><Letters className="hero-b">Mittal</Letters></span>
        </div>
        <p className="hero-say">I build web products, then keep them running.</p>
        <p className="hero-go"><a className="button" href="/work">See the work</a><a className="link" href="/contact">Write to me</a></p>
      </section>

      <section className="who wrap" aria-label="Who I am">
        <p className="big" data-light><Words>{person.intro}</Words></p>
        <p className="who-more"><a className="link" href="/about">More about me</a></p>
      </section>

      <section className="pieces" style={{ '--count': projects.length }} aria-labelledby="pieces">
        <div className="pieces-under" aria-hidden="true"><div className="pieces-names">{projects.map((p) => <span key={p.slug} style={{ '--c': COLORS[p.slug] }}>{p.name}</span>)}</div></div>
        <div className="pieces-over">
          <div className="pieces-front" aria-hidden="true"><div className="pieces-names">{projects.map((p) => <span key={p.slug}>{p.name}</span>)}</div></div>
          <h2 id="pieces" className="pieces-title">Six pieces, six projects</h2>
          {projects.map((p) => (
            <article className="piece" key={p.slug} id={`piece-${p.slug}`} style={{ '--c': COLORS[p.slug] }}>
              <div className="piece-text">
                <h3>{p.name}</h3>
                <p className="piece-kind">{p.kind}</p>
                <p className="piece-sum">{p.summary}</p>
                <p><a className="button" href={`/work/${p.slug}`} aria-label={`Open the project, ${p.name}`}>Open the project</a></p>
              </div>
              {p.shot && p.shot.height > 400 && <a className="piece-shot" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true"><img src={`/shots/${p.slug}-800.webp`} alt="" width="800" height={Math.round((p.shot.height / p.shot.width) * 800)} loading="lazy" /></a>}
            </article>
          ))}
        </div>
      </section>

      <section className="interests wrap">
        <h2 data-rise><Words>What I keep going back to</Words></h2>
        <ul>
          {interests.map(([name, note]) => (
            <li className="interest" key={name}><span className="interest-name">{name}</span><span className="interest-note">{note}</span></li>
          ))}
        </ul>
      </section>

      <section className="lately wrap">
        <h2 data-rise><Words>Where I have worked</Words></h2>
        <div className="lately-rows">
          <article><h3>Ascure Technologies</h3><p>Full-stack developer intern, June to July 2026. I built features with Next.js, React, TypeScript and Firebase that shipped to real users.</p></article>
          <article><h3>Magma Core</h3><p>LFX 2026 mentee at the Linux Foundation, June to July 2026. Kubernetes, Docker, Wireshark and a lot of reading before changing anything.</p></article>
        </div>
        <p><a className="link" href="/experience">The full story</a></p>
      </section>

      <section className="open wrap">
        <div>
          <h2 data-rise><Words>All of it is open</Words></h2>
          <p className="lead">The code for all six projects is on GitHub, rough edges included.</p>
          <p><a className="link" href={`${person.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">Read my code</a></p>
        </div>
        <Figure name="branches" label="A commit graph with a branch that leaves main and comes back. The commit under the pointer rises." className="open-figure" />
      </section>

      <section className="end wrap">
        <h2 data-rise><Words>Have something to build?</Words></h2>
        <p className="lead">{person.status}</p>
        <p><a className="button" href="/contact">Write to me</a></p>
      </section>
    </div>
  );
};
export default Home;
