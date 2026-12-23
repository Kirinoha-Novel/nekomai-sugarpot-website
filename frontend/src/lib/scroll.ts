// Scrolling the page to an element over a set time (the browser's own smooth
// scrolling has no duration).
import { prefersReducedMotion } from './motion';

/** Cubic ease-in-out (CSS's ease-in-out, near enough). */
const easeInOut = (t: number): number => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

const jumpTo = (top: number): void => window.scrollTo({ top, behavior: 'instant' });

/**
 * Scroll the page so `target`'s top is at the top of the screen, in
 * `duration` ms, easing in and out. At once when the reader asks for less
 * motion.
 */
export const scrollToElement = (target: Element, duration: number): void => {
  const from = window.scrollY;
  const to = from + target.getBoundingClientRect().top;

  if (prefersReducedMotion()) {
    jumpTo(to);
    return;
  }

  const start = window.performance.now();
  const step = (now: number): void => {
    const t = Math.min((now - start) / duration, 1);
    jumpTo(from + (to - from) * easeInOut(t));
    if (t < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
};
