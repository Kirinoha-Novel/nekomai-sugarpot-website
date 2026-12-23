// Her motion: the idle clip, and petting, as in Blue Archive's memorial
// lobby. Pressing on her forehead (a mouse button, a finger) pets her: she
// shuts her eyes at once and keeps them shut while the press lasts, and
// dragging pulls her fringe, ears and hair along with the hand. Letting go
// ends it, and she opens her eyes again.
//
// The idle clip sets every param on every frame, so nothing can be laid over
// it. From the press, the clip is stopped and the params are driven here;
// once she is back in the pose the clip starts from, it plays again from its
// start, with no jump.
//
// Each param is a spring heading for her pose petted while the press lasts,
// and her pose at rest after. The springs differ in speed: her eyes shut and
// her fringe follows the hand at once; her back hair trails behind.
import type { Player } from '@catchlight/player';
import { IDLE_CLIP } from './character';
import { clamp } from './math';
import { atRest, frameStep, stepSpring, type SpringState } from './spring';

const PARAMS = ['blink', 'breathing', 'ear-sway', 'tail-sway', 'hair-sway', 'hair-follow'] as const;
type Param = (typeof PARAMS)[number];
type Pose = Record<Param, number>;

/** One `value` of each param. */
const perParam = <T>(value: (param: Param) => T): Record<Param, T> =>
  Object.fromEntries(PARAMS.map((param) => [param, value(param)])) as Record<Param, T>;

/**
 * How fast each param's spring follows (rad/s). A spring at ω comes nine
 * tenths of the way in about 3.9 / ω seconds: her eyes shut in a fifth of a
 * second, as the game's pat blends in.
 */
const FREQUENCY: Pose = {
  blink: 20,
  breathing: 6,
  'ear-sway': 15,
  // quick enough to keep up with the swing of her tail
  'tail-sway': 15,
  'hair-sway': 25,
  'hair-follow': 8,
};

/** How far the hand must drag, in widths of her forehead, to pull her hair all the way. */
const FULL_DRAG = 0.5;
/** How near her pose at rest the params must come for the clip to take over again. */
const SETTLED = 0.01;
/**
 * Seconds per breath while petted, slow and content, and per swing of her
 * tail, quick and wide (her idle swing takes about 4), so it shows she likes
 * it.
 */
const BREATH = 5;
const SWING = 1.2;

/**
 * Petted, at `seconds` on any clock, with her hair pulled `pull` (-1..1)
 * across her face: eyes shut, the fringe, ears and hair pulled the hand's
 * way, breathing slowly, tail swinging.
 */
const pettedPose = (pull: number, seconds: number): Pose => ({
  blink: 1,
  breathing: (1 - Math.cos((2 * Math.PI * seconds) / BREATH)) / 2,
  'ear-sway': pull,
  'tail-sway': Math.sin((2 * Math.PI * seconds) / SWING),
  'hair-sway': pull,
  'hair-follow': pull,
});

/**
 * Plays her idle motion, and lets the pointer pet her over `forehead`, an
 * element laid over her forehead whose width runs across her face (see
 * FOREHEAD in lib/character.ts). It is marked data-petting while she is
 * petted, for the page to go by (the closed hand in FirstView.astro, and
 * first-view/PettingHint.astro). Returns what stops it listening.
 */
export const animate = (player: Player, forehead: HTMLElement): (() => void) => {
  const valueOf = (param: Param) => player.paramValue(param) ?? 0;
  const idle = () => {
    player.play(IDLE_CLIP);
    player.setBlinking(true);
  };

  // playing poses the clip's first frame at once: her pose at rest
  idle();
  const rest = perParam(valueOf);

  /** Where across her face the press began, in px; unset when not pressed. */
  let pressedAt: number | undefined;
  /** How far the hand has dragged her hair, -1..1. */
  let pull = 0;
  /** The params' springs; unset while the clip plays. */
  let springs: Record<Param, SpringState> | undefined;
  let then = 0;
  let frame = 0;

  const tick = (now: number) => {
    if (!springs) return;
    const dt = frameStep(then, now);
    then = now;
    const pressed = pressedAt !== undefined;
    const target = pressed ? pettedPose(pull, now / 1000) : rest;
    let settled = !pressed;
    for (const param of PARAMS) {
      const spring = stepSpring(FREQUENCY[param], springs[param], target[param], dt);
      springs[param] = spring;
      player.setParam(param, spring.position);
      settled &&= atRest(spring, rest[param], SETTLED);
    }
    if (settled) {
      springs = undefined;
      idle();
    } else {
      frame = window.requestAnimationFrame(tick);
    }
  };

  // offsetX is in the element's own terms, turned with it: across her face
  const onDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;
    // no text selection or image drag
    event.preventDefault();
    // the press lasts until let go, wherever the hand goes
    forehead.setPointerCapture(event.pointerId);
    forehead.toggleAttribute('data-petting', true);
    pressedAt = event.offsetX;
    pull = 0;
    if (!springs) {
      // take over from the clip, from where it has got to
      springs = perParam((param) => ({ position: valueOf(param), velocity: 0 }));
      player.stop();
      player.setBlinking(false);
      then = event.timeStamp;
      frame = window.requestAnimationFrame(tick);
    }
  };
  const onMove = ({ offsetX }: PointerEvent) => {
    if (pressedAt === undefined) return;
    pull = clamp((offsetX - pressedAt) / (FULL_DRAG * forehead.offsetWidth), -1, 1);
  };
  // let go, cancelled by the browser, or the capture otherwise lost: the
  // capture ends with the press, whatever ended it
  const onEnd = () => {
    pressedAt = undefined;
    forehead.toggleAttribute('data-petting', false);
  };

  const listening = new AbortController();
  const { signal } = listening;
  forehead.addEventListener('pointerdown', onDown, { signal });
  forehead.addEventListener('pointermove', onMove, { signal });
  forehead.addEventListener('lostpointercapture', onEnd, { signal });
  return () => {
    listening.abort();
    window.cancelAnimationFrame(frame);
  };
};
