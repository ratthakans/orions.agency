import type { PictureData } from "@/components/Picture";
import type { Terrain } from "@/data/practice";
import audiQ8 from "@/assets/credits/audi-q8.jpg?as=picture";

/** STAGING — the six selected frames.
 *
 *  A frame without an `image` renders as a drawn survey plate marked
 *  "pending". The label must describe the photograph that sits under it, and
 *  nothing here may be stock or generated: the claim is that ORIONS was there.
 *  Add the real photograph as `image` and the mark disappears. */

export type Frame = { title: string; terrain: Terrain; ar: number; image?: PictureData };

export const frameRows: Frame[][] = [
  [
    { title: "Aerial / Maritime", terrain: "aerial", ar: 4 / 3 },
    { title: "Field Study / Border Range", terrain: "border", ar: 4 / 3 },
    { title: "Brand Film / Audi Q8", terrain: "road", ar: 16 / 9, image: audiQ8 },
  ],
  [
    { title: "Marine / Coastal Access", terrain: "sea", ar: 16 / 9 },
    { title: "Remote Terrain / Expedition", terrain: "mountain", ar: 4 / 3 },
    { title: "Sub-Surface / Diving Unit", terrain: "underwater", ar: 4 / 5 },
  ],
];
