import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, heroProof } from '../data/mock';
import useHeroIntro from '../hooks/useHeroIntro';
import { useParallax } from '../hooks/useScrollFX';
import Magnetic from './ui/Magnetic';
import { prefersReducedMotion } from '../lib/gsapSetup';

// three.js is heavy, so it loads after the text has painted.
const Scene3D = lazy(() => import('./three/Scene3D'));

const FLOATING = [
  { label: 'Next.js', position: 'left-[16%] top-[2%]' },
  { label: 'TypeScript', position: 'right-0 top-[40%]' },
  { label: 'Kubernetes', position: 'left-0 top-[48%]' },
  { label: 'AWS', position: 'right-[28%] bottom-0' },
];

const Hero = () => {
  const mailto = `mailto:${personalInfo.email}`;

  const sectionRef = useRef(null);
  const blobRef = useRef(null);
  const roleRef = useRef(null);
  const headingRef = useRef(null);
  const taglineRef = useRef(null);
  const bioRef = useRef(null);
  const ctaRef = useRef(null);
  const sceneRef = useRef(null);

  useParallax(blobRef, { distance: 120, scrub: 0.8 });

  // Pointer position feeds CSS variables, so aurora, chips and scene shift at different depths.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) return undefined;
    let frame = 0;
    const move = (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const r = section.getBoundingClientRect();
        section.style.setProperty('--mx', ((event.clientX - r.left) / r.width - 0.5).toFixed(3));
        section.style.setProperty('--my', ((event.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    section.addEventListener('pointermove', move, { passive: true });
    return () => {
      section.removeEventListener('pointermove', move);
      window.cancelAnimationFrame(frame);
    };
  }, []);
  useHeroIntro({ roleRef, headingRef, taglineRef, bioRef, ctaRef, portraitRef: sceneRef });

  return (
    <section ref={sectionRef} id="top" className="hero relative overflow-hidden bg-paper pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-48">
      {/* warm wash behind the fold */}
      <div
        ref={blobRef}
        aria-hidden="true"
        className="aurora aurora-a pointer-events-none absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full"
      />
      <div aria-hidden="true" className="aurora aurora-b pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full" />
      <div aria-hidden="true" className="aurora aurora-c pointer-events-none absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full" />

      <div aria-hidden="true" className="grid-floor" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-accent">00</span>
          <span className="h-px flex-1 bg-rule" aria-hidden="true" />
          <span className="label">{personalInfo.location}</span>
        </div>

        <div className="mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p ref={roleRef} className="label mb-6">{personalInfo.title} · CSE 2028</p>

            <h1 ref={headingRef} data-hero-name className="font-display text-display font-normal text-ink">
              {personalInfo.shortName}
              <span className="block text-accent">Mittal</span>
            </h1>

            <p ref={taglineRef} className="mt-8 max-w-prose font-display text-xl leading-snug text-ink sm:text-2xl">
              {personalInfo.tagline}
            </p>

            <p ref={bioRef} className="mt-5 max-w-prose text-base leading-relaxed text-ink-muted">
              {personalInfo.bio}
            </p>

            <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic strength={10}>
                <a href="#work" className="btn-accent">
                  See the work
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={10}>
                <a href={mailto} className="btn-ghost">
                  Get in touch
                </a>
              </Magnetic>

              <div className="ml-1 flex items-center gap-1">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="rounded-full p-2.5 text-ink-muted transition-colors hover:bg-paper-alt hover:text-ink"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="rounded-full p-2.5 text-ink-muted transition-colors hover:bg-paper-alt hover:text-ink"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={mailto}
                  aria-label="Send an email"
                  className="rounded-full p-2.5 text-ink-muted transition-colors hover:bg-paper-alt hover:text-ink"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* interactive 3D scene */}
          <div ref={sceneRef} className="relative order-first lg:order-none">
            <div className="relative mx-auto h-[19rem] w-full max-w-[32rem] sm:h-[28rem]">
              <Suspense fallback={null}>
                <Scene3D />
              </Suspense>
              {FLOATING.map((chip, i) => (
                <span
                  key={chip.label}
                  aria-hidden="true"
                  className={`float-chip ${chip.position}`}
                  style={{ animationDelay: `${i * -1.4}s`, '--depth': 14 + i * 9 }}
                >
                  {chip.label}
                </span>
              ))}
            </div>
            <p className="label mt-2 text-center">Drag to rotate</p>
          </div>
        </div>

        {/* proof strip */}
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule/70 bg-rule/70 sm:mt-16 lg:grid-cols-4">
          {heroProof.map((item) => (
            <div key={item.label} className="bg-paper px-5 py-5">
              <dt className="font-display text-lg leading-tight text-ink">{item.label}</dt>
              <dd className="label mt-1.5">{item.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex justify-center">
          <a
            href="#work"
            aria-label="Scroll to work"
            className="rounded-full border border-rule p-3 text-ink-faint transition-colors hover:border-accent/60 hover:text-accent"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
