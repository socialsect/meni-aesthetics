/** Values the page writes and the WebGL frame loop reads, without re-rendering React. */
export type Stage = {
  cover: number;
  zoom: number;
  /** True once the cloth hides everything, and the gallery waits behind it. */
  gallery: boolean;
  /** Which picture faces the viewer. Fractions are between two pictures. */
  turn: number;
  /** 1: the pictures stand in a closed ring. 0: they surround the viewer. */
  ring: number;
};

/** How far the satin reaches, as a share of the screen. */
export const COVER_START = 1.2;
export const COVER_REST = 0.5;
export const COVER_FULL = 1.2;
export const COVER_GONE = -0.32;

/** The gallery is already turning when the cloth uncovers it. */
export const TURN_START = -4;

export const createStage = (): Stage => ({
  cover: COVER_START,
  zoom: 0,
  gallery: false,
  turn: TURN_START,
  ring: 1,
});

/** Same test as the `wide` variant in globals.css. */
export const isUpright = (width: number, height: number) =>
  width < 768 || width / height < 0.95;

/** Where the front picture sits, in px. The canvas and the link over it share this. */
export function pictureFrame(width: number, height: number) {
  const upright = isUpright(width, height);
  const top = upright ? 76 : 112;
  const name = Math.min(96, Math.max(44, width * 0.06));
  const bottom = upright ? (width < 640 ? 232 : 300) : name + 84;
  const room = Math.max(160, height - top - bottom);
  if (upright) {
    // As tall as the space allows, between 2:3 and 4:5.
    const h = Math.min(room * 0.97, (width * 0.8) / 0.66);
    return { w: Math.min(width * 0.8, h * 0.8), h, y: top + room / 2, upright };
  }
  const h = Math.min(room * 0.93, (width * 0.52) / 1.25);
  return { w: h * 1.25, h, y: top + room / 2, upright };
}
