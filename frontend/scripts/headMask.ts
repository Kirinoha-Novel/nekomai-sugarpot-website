// Traces where her head is in the key visual, for the mask of the frame in
// front of her in the first view (see FirstView.astro). Run in a browser on
// the dev server by head-mask.sh, whenever the model changes.
//
// The model draws on a canvas the size of the picture, so a CSS pixel is a
// pixel of the picture. Every STEP pixels it is asked which part it draws in
// front; where that part belongs to her head, a disc PAD pixels wider is
// cleared from the mask, a pixel per STEP. This is done for several poses
// through her idle motion, so the mask holds wherever she sways to.
import { IDLE_CLIP, PICTURE_HEIGHT, PICTURE_WIDTH, coverCamera, createPlayer } from '../src/lib/character';
import { sleep } from '../src/lib/time';

/** The model's parts (by id) that make up her head. */
const HEAD = new Set([
  'twintails',
  'rear-hair',
  'bangs',
  'cowlick',
  'ear-high',
  'ear-low',
  'brim-front',
  'brim-rear',
  'face',
  'eyebrows',
  'eye-left',
  'eye-right',
  'lid-left',
  'lid-right',
]);

/** Picture pixels between the points asked about, and per pixel of the mask. */
const STEP = 4;
/** Picture pixels the mask reaches past her head. */
const PAD = 8;
/** How many poses of her idle motion are traced, and the time between them. */
const POSES = 12;
const POSE_GAP_MS = 500;

/** The mask as a PNG data URL: clear where her head is, opaque elsewhere. */
export const traceHead = async (): Promise<string> => {
  // unstyled, a canvas is as many CSS pixels as its width and height
  const canvas = document.createElement('canvas');
  canvas.width = PICTURE_WIDTH;
  canvas.height = PICTURE_HEIGHT;
  document.body.append(canvas);
  const mask = document.createElement('canvas');
  mask.width = PICTURE_WIDTH / STEP;
  mask.height = PICTURE_HEIGHT / STEP;
  const context = mask.getContext('2d');
  if (!context) throw new Error('no 2D canvas');
  context.fillRect(0, 0, mask.width, mask.height);
  context.globalCompositeOperation = 'destination-out';

  const player = await createPlayer(canvas);
  try {
    player.setCamera(coverCamera(PICTURE_WIDTH / PICTURE_HEIGHT));
    const tester = await player.hitTester();
    player.play(IDLE_CLIP);

    for (let pose = 0; pose < POSES; pose += 1) {
      await sleep(POSE_GAP_MS);
      player.pause();
      for (let row = 0; row < mask.height; row += 1) {
        // let the page answer between rows: a whole pose takes seconds
        await sleep(0);
        for (let column = 0; column < mask.width; column += 1) {
          const x = (column + 0.5) * STEP;
          const y = (row + 0.5) * STEP;
          const front = tester.hit(x, y) ? tester.touch(x, y)?.parts[0] : undefined;
          if (!front || !HEAD.has(front.id)) continue;
          context.beginPath();
          context.arc(column + 0.5, row + 0.5, (PAD + STEP) / STEP, 0, 2 * Math.PI);
          context.fill();
        }
      }
      player.resume();
    }
    return mask.toDataURL('image/png');
  } finally {
    player.dispose();
    canvas.remove();
  }
};
