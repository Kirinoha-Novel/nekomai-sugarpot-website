// Draws her pose at rest, the first frame the first view shows of her, as a
// still picture: shown in her place until the live model has drawn its first
// frame (see FirstView.astro). Run in a browser on the dev server by
// still.sh, whenever the model changes. The still is the whole picture,
// pixel for pixel, background left clear (picture.ts).
import { encodeImage } from '@catchlight/player';
import { IDLE_CLIP } from '../src/lib/character';
import { withPicture } from './picture';

/** WebP quality, 0..1. */
const QUALITY = 0.9;

const toDataUrl = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(String(reader.result)));
    reader.addEventListener('error', () => reject(reader.error));
    reader.readAsDataURL(blob);
  });

/** Her pose at rest as a WebP data URL. */
export const drawStill = (): Promise<string> =>
  withPicture(async (player) => {
    // playing poses the clip's first frame at once (lib/petting.ts); held there
    player.play(IDLE_CLIP);
    player.pause();
    return toDataUrl(await encodeImage(await player.capture(), 'image/webp', QUALITY));
  });
