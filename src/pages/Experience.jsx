import React, { useRef } from 'react';
import { education, experience, wins } from '../data/about';
import { person } from '../data/site';
import { gsap, rise, ScrollTrigger, useMotion } from '../motion';
import Figure from '../parts/Figure';
import { Letters, Out, Words } from '../parts/Text';
import { pose, S } from '../scene/state';

const figures = [
  { name: 'exploded', label: 'A device taken apart into layers. The layers spread under the pointer.' },
  { name: 'relay', label: 'Small blocks passing a signal along a line.' },
];

const Experience = () => {
  const page = useRef(null);
  useMotion(page, ({ wide }) => {
    const pick = gsap.utils.selector(page);
    document.documentElement.classList.add('ready');
    gsap.killTweensOf(S);
    Object.assign(S, { focus: 0, piece: 0, tint: -1, spin: 1, dim: 1, band: 0, globe: 0 });
    const first = wide ? { x: 0.7, y: 1.04, size: 1, open: 0.1, lines: 0.35 } : { x: 0.6, y: 0.8, size: 0.4, open: 0.1, lines: 0.7 };
    pose(first, 1.6);
    gsap.from(pick('.exp-top .ch > span'), { yPercent: 115, duration: 1.2, stagger: 0.035, ease: 'expo.out', delay: 0.1 });
    gsap.from(pick('.exp-top > p'), { opacity: 0, y: 20, duration: 0.9, ease: 'expo.out', delay: 0.7 });
    const away = { x: wide ? 1.8 : 2.6, y: 0.5, size: 0.7, lines: 0 };
    ScrollTrigger.create({ trigger: pick('.job')[0], start: 'top 70%', onEnter: () => pose(away, 1.1), onLeaveBack: () => pose(first) });

    // Each job is a sheet that slides over the one before it.
    const jobs = pick('.job');
    jobs.forEach((job, i) => {
      gsap.fromTo(job.querySelector('.job-name'), { xPercent: i % 2 ? 14 : -14, fontVariationSettings: '"wght" 900, "wdth" 50' }, { xPercent: 0, fontVariationSettings: '"wght" 900, "wdth" 92', ease: 'none', scrollTrigger: { trigger: job, start: 'top bottom', end: 'top 12%', scrub: 0.4 } });
      gsap.from(job.querySelectorAll('.job-in > *'), { y: 60, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: job, start: 'top 45%', toggleActions: 'play none none reverse' } });
      if (jobs[i + 1]) gsap.to(job.firstElementChild, { scale: 0.93, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: jobs[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
    });
    gsap.utils.toArray(pick('.wins li')).forEach((row) => gsap.from(row, { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 92%', once: true } }));
    rise(page.current);
  });
  return (
    <div ref={page}>
      <section className="exp-top wrap">
        <h1 tabIndex={-1} aria-label="Two teams, one summer"><Letters className="line">Two teams,</Letters><Letters className="line two">one summer</Letters></h1>
        <p className="lead">June to July 2026: a product company on one side, a Linux Foundation project on the other.</p>
      </section>

      <div className="jobs">{experience.map((job, i) => (
        <section className={`job job-${i}`} key={job.place} data-tone={i === 1 || undefined}>
          <div className="job-sheet wrap">
            <h2 className="job-name">{i ? job.place.split(',')[0] : <>Ascure<br />Technologies</>}</h2>
            <div className="job-in">
              <div><p className="job-role">{job.role}</p><p>{job.when}</p><p>{job.where}</p>{job.place.includes(',') && <p>{job.place.split(', ')[1]}</p>}</div>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <Figure {...figures[i]} play={i === 1} />
            </div>
          </div>
        </section>
      ))}</div>

      <section className="study wrap">
        <h2 data-rise><Words>Studying the whole time</Words></h2>
        {education.map((one) => <div key={one.title}><p className="lead">{one.title}</p><p>{one.place}, {one.when}</p><p className="dim">{one.detail}</p></div>)}
      </section>

      <section className="wins wrap">
        <h2 data-rise><Words>Selections, results and certificates</Words></h2>
        {wins.map((group) => (
          <div className="wins-group" key={group.title}>
            <div><h3>{group.title}</h3>{group.note && <p className="dim">{group.note}</p>}</div>
            <ul>{group.items.map((item) => <li key={item.name}><b>{item.name}</b><span>{item.by}</span><span>{item.when}</span></li>)}</ul>
          </div>
        ))}
        <p className="row"><Out href={person.resume} className="button">Read my resume</Out><a className="link" href="/contact">Write to me</a></p>
      </section>
    </div>
  );
};
export default Experience;
