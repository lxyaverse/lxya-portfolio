import { useLayoutEffect } from 'react';
import { ensureGsap, prefersReducedMotion } from '../lib/gsapSetup';
import { introWillPlay, onReveal } from '../lib/intro';

/**
 * One-shot entrance animation for the hero, built on SplitText so the name
 * and tagline come in character-by-character rather than as flat blocks.
 * `refs` points at the DOM nodes to animate; everything is additive to the
 * existing `.reveal` system elsewhere on the page, not a replacement for it.
 *
 * When the opening sequence plays, it brings the name in itself, so the rest
 * waits for its curtain to lift and the heading is left alone.
 */
export default function useHeroIntro(refs) {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const { roleRef, headingRef, taglineRef, bioRef, ctaRef, portraitRef } = refs;
    if (!headingRef?.current) return undefined;

    const { gsap, SplitText } = ensureGsap();
    let splitHeading;
    let splitTagline;
    let ctx;
    let cancelled = false;
    let stopListening = () => {};
    const afterIntro = introWillPlay();

    document.fonts?.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        if (!afterIntro) {
          splitHeading = new SplitText(headingRef.current, { type: 'chars, words', charsClass: 'char' });
          gsap.set(splitHeading.chars, { yPercent: 130, rotate: 6, opacity: 0 });
        }
        splitTagline = taglineRef?.current
          ? new SplitText(taglineRef.current, { type: 'words', wordsClass: 'word' })
          : null;

        // The name travels across this line, so it waits until the name has landed.
        if (afterIntro && roleRef?.current) gsap.set(roleRef.current, { opacity: 0 });
        if (splitTagline) gsap.set(splitTagline.words, { yPercent: 100, opacity: 0 });
        if (bioRef?.current) gsap.set(bioRef.current, { y: 14, opacity: 0 });
        if (ctaRef?.current) gsap.set(ctaRef.current.children, { y: 14, opacity: 0 });
        if (portraitRef?.current) gsap.set(portraitRef.current, { scale: 0.8, opacity: 0 });

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: afterIntro });

        if (splitHeading) {
          tl.to(splitHeading.chars, {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.022,
          });
        }

        if (portraitRef?.current) {
          tl.to(portraitRef.current, { scale: 1, opacity: 1, duration: 1.4 }, 0.1);
        }

        if (afterIntro && roleRef?.current) {
          tl.to(roleRef.current, { opacity: 1, duration: 0.6, ease: 'power1.out' }, 0.55);
        }

        if (splitTagline) {
          tl.to(splitTagline.words, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.035 }, afterIntro ? 0.4 : '-=0.6');
        }

        if (bioRef?.current) {
          tl.to(bioRef.current, { y: 0, opacity: 1, duration: 0.7 }, '-=0.5');
        }

        if (ctaRef?.current) {
          tl.to(ctaRef.current.children, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, '-=0.45');
        }

        if (afterIntro) stopListening = onReveal(() => tl.play());
      });
    });

    return () => {
      cancelled = true;
      stopListening();
      ctx?.revert();
      splitHeading?.revert();
      splitTagline?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
