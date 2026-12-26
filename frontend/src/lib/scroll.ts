// Scrolling the page to an element over a set time (the browser's own smooth
// scrolling has no duration).
import { prefersReducedMotion } from './motion';

/** Cubic ease-in-out (CSS's ease-in-out, near enough). */
const easeInOut = (t: number): number => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Scroll the page to where the browser itself would bring `target` to the
 * top of the screen (its CSS scroll-margin counted), in `duration` ms,
 * easing in and out. At once when the reader asks for less motion.
 */
export const scrollToElement = (target: Element, duration: number): void => {
  const land = (): void => target.scrollIntoView({ block: 'start', behavior: 'instant' });

  if (prefersReducedMotion()) {
    land();
    return;
  }

  const from = window.scrollY;
  const start = window.performance.now();
  // Each frame lands, to read where that is, and steps back to its place on
  // the way before anything is painted. Read once at the start, it would be
  // off if the page's layout changed on the way (the scrollbar comes back as
  // the menu shuts, and the page gets narrower).
  const step = (now: number): void => {
    land();
    const t = Math.min((now - start) / duration, 1);
    if (t === 1) return;
    const top = from + (window.scrollY - from) * easeInOut(Math.max(t, 0));
    window.scrollTo({ top, behavior: 'instant' });
    window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
};
