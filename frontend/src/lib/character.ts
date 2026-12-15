// The catchlight character in the first view.
import type { Camera, Player } from '@catchlight/player';
// ?url: emitted with a content hash, so it can be cached for good
import MODEL_URL from '../assets/models/nekomai.clm?url';

export const IDLE_CLIP = 'Idle';

/**
 * The key visual the model was cut out of is 1920x1080 world units, centred on
 * the origin (Y-up).
 */
export const PICTURE_WIDTH = 1920;
export const PICTURE_HEIGHT = 1080;

/**
 * How far right and down her face reaches in the picture, in pixels from its
 * top left: where the model's `face` part is drawn in front, over her idle
 * motion (measured with its hit tester). The first view keeps the title clear
 * of it.
 */
export const FACE = { right: 642, bottom: 578 };

/**
 * Her forehead in the picture, where she can be petted: an ellipse centred
 * `x`, `y` pixels from its top left, `width` across her face and `height`
 * along it. Her head is tilted: across her face is the line through her
 * eyes, which points `angle` degrees clockwise from the picture's x axis (up
 * and to the right), the way a positive `hair-sway` sweeps her fringe. It
 * reaches from her headband down to her eyebrows (measured with the hit
 * tester).
 */
export const FOREHEAD = { x: 275, y: 325, width: 400, height: 200, angle: -62 };

/**
 * A camera that makes the picture cover a canvas of `aspect` (width / height),
 * like `object-fit: cover` anchored at the top left: what does not fit is cut
 * off on the right (narrow canvases) or at the bottom (wide canvases). A 16:9
 * canvas shows the whole picture.
 */
export const coverCamera = (aspect: number): Camera => {
  const height = Math.min(PICTURE_HEIGHT, PICTURE_WIDTH / aspect);
  const width = height * aspect;
  return {
    center: [-PICTURE_WIDTH / 2 + width / 2, PICTURE_HEIGHT / 2 - height / 2],
    height,
  };
};

/**
 * Draws her on `canvas`, its background left clear. The runtime (3.6MB of
 * wasm) and the model are only fetched now, so they never hold up the page.
 */
export const createPlayer = async (canvas: HTMLCanvasElement, signal?: AbortSignal): Promise<Player> => {
  const [{ Player }, wasm] = await Promise.all([import('@catchlight/player'), import('@catchlight/player/wasm')]);
  await wasm.default();
  const response = await fetch(MODEL_URL, { signal });
  if (!response.ok) throw new Error(`the model could not be fetched: ${response.status}`);
  const clm = await response.arrayBuffer();
  return Player.create(wasm, canvas, clm, { background: 'transparent' });
};
