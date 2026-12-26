// The cup on its saucer, seen from above (components/utils/Cup.astro), in a
// 100-unit box centred on the cup. What is in the cup is drawn by whoever
// uses it, to the sizes here. The lines are in the colour of the drink.

// Angles are in degrees clockwise from the right, so negative is upwards.

/** The point at `degrees` on the circle of `radius` round the middle, as "x y". */
const pointAt = (degrees: number, radius: number): string => {
  const angle = (degrees * Math.PI) / 180;
  return `${radius * Math.cos(angle)} ${radius * Math.sin(angle)}`;
};

/** An arc of the circle of `radius` round the middle, from `from` to `to` degrees. */
const arcPath = (radius: number, from: number, to: number): string => {
  const largeArc = Math.abs(to - from) > 180 ? 1 : 0;
  const clockwise = to > from ? 1 : 0;
  return `M ${pointAt(from, radius)} A ${radius} ${radius} 0 ${largeArc} ${clockwise} ${pointAt(to, radius)}`;
};

// Where pieces meet, a line of the drink's colour, CUT wide, keeps them apart:
// between the cup and the saucer, and round the handle.
export const CUT = 1.5;

// The saucer: a thick ring at the edge of the box.
const SAUCER_OUTER = 48;
export const SAUCER_WIDTH = 15;
const SAUCER_INNER = SAUCER_OUTER - SAUCER_WIDTH;
export const SAUCER_RADIUS = SAUCER_OUTER - SAUCER_WIDTH / 2;

// The well the cup sits in: a faint hairline a little way out from the cup.
export const WELL_RADIUS = SAUCER_INNER + 2.5;
export const WELL_WIDTH = CUT / 2;

// The cup's rim: a ring just inside the saucer.
export const RIM_WIDTH = 5;
const RIM_OUTER = SAUCER_INNER - CUT;
export const RIM_RADIUS = RIM_OUTER - RIM_WIDTH / 2;

/** The inside of the cup, up to the rim: what is in it fills this circle. */
export const CUP_INSIDE_RADIUS = RIM_RADIUS - RIM_WIDTH / 2;

// A hairline of the drink's colour just outside the rim, all the way round: it
// only shows where the handle meets the cup (elsewhere it lies in the gap),
// and keeps the two apart.
export const SEAM_WIDTH = CUT / 2;
export const SEAM_RADIUS = RIM_OUTER + SEAM_WIDTH / 2;

// The gap between the rim and the saucer, the whole of it: filled in, it is
// the cup's outline (under the handle, so the handle stays whole).
export const GAP_WIDTH = CUT;
export const GAP_RADIUS = RIM_OUTER + GAP_WIDTH / 2;

// The handle: a bar from the rim out to the right, onto the saucer and
// stopping short of its edge, round at its far end only. Its outline is
// half hidden under it, so it is drawn twice CUT wide.
const HANDLE_HEIGHT = 7;
const HANDLE_END = SAUCER_OUTER - 3;
export const HANDLE_PATH = [
  `M ${RIM_RADIUS} ${-HANDLE_HEIGHT / 2}`,
  `H ${HANDLE_END - HANDLE_HEIGHT / 2}`,
  `a ${HANDLE_HEIGHT / 2} ${HANDLE_HEIGHT / 2} 0 0 1 0 ${HANDLE_HEIGHT}`,
  `H ${RIM_RADIUS}`,
  'Z',
].join(' ');

// The light on what is in the cup: an arc in the upper right, a little
// inside the rim, with round ends.
export const HIGHLIGHT_WIDTH = 2.5;
export const HIGHLIGHT_PATH = arcPath(CUP_INSIDE_RADIUS - 4, -75, -25);

// The writing on the saucer, each line centred on its arc:
// - the label along the bottom from left to right (anticlockwise, its
//   letters' tops towards the cup), in the middle of the saucer's width;
// - the shop's name, smaller, round the upper right (clockwise, tops
//   outwards), hard by the saucer's edge and high enough to stay clear of
//   the handle.
export const LABEL_SIZE = 8;
export const LABEL_PATH = arcPath(SAUCER_RADIUS, 180, 0);
export const SHOP_NAME = 'nekomai * sugarpot';
export const SHOP_NAME_SIZE = 5.5;
const SHOP_NAME_AT = -50;
const SHOP_NAME_RADIUS = SAUCER_OUTER - CUT - SHOP_NAME_SIZE / 2;
export const SHOP_NAME_PATH = arcPath(SHOP_NAME_RADIUS, SHOP_NAME_AT - 90, SHOP_NAME_AT + 90);
