// The record of one work of art shown in the app (2026-12-15). Data only, small enough for the browser.

export type Artwork = {
  id: string; // Also the file name: public/art/<id>-l.jpg (large) and <id>-s.jpg (half its width).
  title: string; // The work's usual English title.
  artist: string; // As usually attributed: "Fra Angelico", "Workshop of Rogier van der Weyden", "Unknown photographer".
  date?: string; // Approximate when known: "about 1425–26".
  collection: string; // Where the original is: "Museo del Prado, Madrid".
  institutionUrl?: string; // The holding institution's own page for the work, when the source gives one.
  source: string; // The page of the reproduction used (Wikimedia Commons file page), where its licence is recorded.
  licence: string; // As recorded at the source, e.g. "Public domain".
  credit: string; // The attribution line shown on the Sacred Art page.
  /** What it is: an artist's interpretation (painting, fresco, icon…) or a photograph that documents a person or place. */
  kind:
    | "painting"
    | "fresco"
    | "icon"
    | "mosaic"
    | "illumination"
    | "drawing"
    | "photograph";
  context: string; // One or two sentences: what it shows and why it is here (educational or devotional context).
  alt: string; // What is visible, for people who cannot see the image.
  width: number; // Of the large file (at most 1280 wide and 1440 high), so the page reserves its space.
  height: number;
  focus?: string; // CSS object-position when the image is cropped: "50% 30%".
};
