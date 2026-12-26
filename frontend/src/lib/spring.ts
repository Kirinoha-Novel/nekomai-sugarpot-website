// A critically damped spring: it closes in on its target as fast as it can
// without overshooting, so it never sways. Stepped with its exact solution
// rather than numerically, so it moves the same at any frame rate and never
// blows up on a long frame.

import { clamp } from './math';

/**
 * Longest step taken at once (s), so that after a long frame (a background
 * tab, say) the spring carries on rather than jumps.
 */
const MAX_STEP = 1 / 20;

/**
 * Seconds to step a spring by between frames stamped `then` and `now` (ms,
 * as requestAnimationFrame stamps them): at most MAX_STEP, and never less
 * than none, as a frame may be stamped a little before the event that asked
 * for it.
 */
export const frameStep = (then: number, now: number): number => clamp((now - then) / 1000, 0, MAX_STEP);

/** Where a spring is and how fast it moves, along one axis. */
export type SpringState = {
  position: number;
  velocity: number;
};

/**
 * Advance `state` by `dt` seconds towards `target`, which is held still for
 * the step. `frequency` is the natural angular frequency ω (rad/s); higher
 * follows faster. Solves x'' + 2ωx' + ω²x = 0 for the offset from the target.
 */
export const stepSpring = (
  frequency: number,
  { position, velocity }: SpringState,
  target: number,
  dt: number
): SpringState => {
  const a = position - target;
  const b = velocity + frequency * a;
  const envelope = Math.exp(-frequency * dt);
  return {
    position: target + (a + b * dt) * envelope,
    velocity: (velocity - frequency * b * dt) * envelope,
  };
};

/**
 * Whether the spring has come to rest on `target`: less than `epsilon` away
 * (px) and slower than `epsilon` per second.
 */
export const atRest = ({ position, velocity }: SpringState, target: number, epsilon = 0.1): boolean =>
  Math.abs(position - target) < epsilon && Math.abs(velocity) < epsilon;
