// What headMask.ts and still.ts draw on: her, on a canvas the size of the
// picture, with the camera covering it, so a CSS pixel is a pixel of the
// picture.
import type { Player } from '@catchlight/player';
import { PICTURE_HEIGHT, PICTURE_WIDTH, coverCamera, createPlayer } from '../src/lib/character';

/** Runs `use` on her drawn the size of the picture, then frees her and the canvas. */
export const withPicture = async <T>(use: (player: Player) => Promise<T>): Promise<T> => {
  // unstyled, a canvas is as many CSS pixels as its width and height
  const canvas = document.createElement('canvas');
  canvas.width = PICTURE_WIDTH;
  canvas.height = PICTURE_HEIGHT;
  document.body.append(canvas);
  try {
    const player = await createPlayer(canvas);
    try {
      player.setCamera(coverCamera(PICTURE_WIDTH / PICTURE_HEIGHT));
      return await use(player);
    } finally {
      player.dispose();
    }
  } finally {
    canvas.remove();
  }
};
