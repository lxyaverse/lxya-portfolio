import { useLayoutEffect } from 'react';
import { ensureGsap, prefersReducedMotion } from '../lib/gsapSetup';
import { introWillPlay } from '../components/Intro';

/**
 * One-shot entrance animation for the hero, built on SplitText so the name
 * and tagline come in character-by-character rather than as flat blocks.
 * `refs` points at the DOM nodes to animate; everything is additive to the
 * existing `.reveal` system elsewhere on the page, not a replacement for it.
 */
export default function useHeroIntro(refs) {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const { headingRef, taglineRef, bioRef, ctaRef, portraitRef } = refs;
    if (!headingRef?.current) return undefined;

    const { gsap, SplitText } = ensureGsap();
    let splitHeading;
    let splitTagline;
    let ctx;

    document.fonts?.ready.then(() => {
      ctx = gsap.context(() => {
        splitHeading = new SplitText(headingRef.current, { type: 'chars, words', charsClass: 'char' });
        splitTagline = taglineRef?.current
          ? new SplitText(taglineRef.current, { type: 'words', wordsClass: 'word' })
          : null;

        gsap.set(splitHeading.chars, { yPercent: 130, rotate: 6, opacity: 0 });
        if (splitTagline) gsap.set(splitTagline.words, { yPercent: 100, opacity: 0 });
        if (bioRef?.current) gsap.set(bioRef.current, { y: 14, opacity: 0 });
        if (ctaRef?.current) gsap.set(ctaRef.current.children, { y: 14, opacity: 0 });
        if (portraitRef?.current) gsap.set(portraitRef.current, { scale: 0.8, opacity: 0 });

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: introWillPlay() ? 2.1 : 0 });

        tl.to(splitHeading.chars, {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.022,
        });

        if (portraitRef?.current) {
          tl.to(portraitRef.current, { scale: 1, opacity: 1, duration: 1.4 }, 0.1);
        }

        if (splitTagline) {
          tl.to(splitTagline.words, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.035 }, '-=0.6');
        }

        if (bioRef?.current) {
          tl.to(bioRef.current, { y: 0, opacity: 1, duration: 0.7 }, '-=0.5');
        }

        if (ctaRef?.current) {
          tl.to(ctaRef.current.children, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, '-=0.45');
        }
      });
    });

    return () => {
      ctx?.revert();
      splitHeading?.revert();
      splitTagline?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
