import { prefersReducedMotion } from './gsapSetup';

const INTRO_KEY = 'lm-intro-seen';
let revealed = false;
const listeners = new Set();

/** Whether the opening sequence plays on this visit: once per session, never on deep links. */
export const introWillPlay = () => {
  try {
    return !prefersReducedMotion() && !window.location.hash && !window.sessionStorage.getItem(INTRO_KEY);
  } catch (error) {
    return false;
  }
};

export const markIntroSeen = () => {
  try {
    window.sessionStorage.setItem(INTRO_KEY, '1');
  } catch (error) {
    // storage can be unavailable; the intro would just play again
  }
};

/** Called by the intro when its curtain starts to lift. */
export const announceReveal = () => {
  revealed = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
};

/** Runs `listener` once the curtain starts to lift. Returns an unsubscribe function. */
export const onReveal = (listener) => {
  if (revealed) {
    listener();
    return () => {};
  }
  listeners.add(listener);
  return () => listeners.delete(listener);
};
