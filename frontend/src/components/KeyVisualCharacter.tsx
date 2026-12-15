import { useEffect, useRef, useState, type FC } from 'react';
import { coverCamera, createPlayer } from '../lib/character';
import { prefersReducedMotion } from '../lib/motion';
import { animate } from '../lib/petting';
import { nextFrame } from '../lib/time';

/**
 * Starts her on `canvas`, to be petted over `forehead`, until `signal`
 * aborts: everything set up here is torn down then. Resolves once her first
 * frame is on screen.
 */
const draw = async (canvas: HTMLCanvasElement, forehead: HTMLElement, signal: AbortSignal): Promise<void> => {
  const player = await createPlayer(canvas, signal);
  if (signal.aborted) {
    player.dispose();
    return;
  }

  // Keep the picture covering the canvas whatever its shape. Fitted at once
  // too: created, she is framed whole, smaller, and the observer only reports
  // a frame or so later, so that framing showed for a moment.
  const cover = () => player.setCamera(coverCamera(canvas.clientWidth / canvas.clientHeight));
  cover();
  const fit = new ResizeObserver(cover);
  fit.observe(canvas);

  // still, as drawn, when the reader asks for less motion
  const stopMotion = prefersReducedMotion() ? () => {} : animate(player, forehead);

  // stop drawing while she is off screen
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) player.resume();
    else player.pause();
  });
  visibility.observe(canvas);

  signal.addEventListener('abort', () => {
    stopMotion();
    fit.disconnect();
    visibility.disconnect();
    player.dispose();
  });

  // her first frame is on screen two frames after she starts
  await nextFrame();
  await nextFrame();
};

/**
 * The catchlight character, drawn to cover the whole canvas, and where she can
 * be petted, which the page lays over her forehead. The canvas is marked
 * `data-drawn` once her first frame is on screen, for the page to put away
 * the still that stands in for her until then (FirstView.astro).
 */
export const KeyVisualCharacter: FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const foreheadRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const forehead = foreheadRef.current;
    if (!canvas || !forehead) return;
    const abort = new AbortController();
    draw(canvas, forehead, abort.signal)
      .then(() => {
        if (!abort.signal.aborted) setDrawn(true);
      })
      .catch((error: unknown) => {
        if (!abort.signal.aborted) console.warn('catchlight: the character could not be drawn', error);
      });
    return () => abort.abort();
  }, []);

  // decorative: the page's heading carries the content; sized and placed by the page
  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" data-drawn={drawn || undefined} />
      <div ref={foreheadRef} className="forehead" aria-hidden="true" />
    </>
  );
};
