import type { PictureData } from "@/components/Picture";
import buakaw from "@/assets/field/buakaw-portrait.jpg?as=picture";
import rajadamnern from "@/assets/field/rajadamnern.jpg?as=picture";
import airbase from "@/assets/work/photography/16.jpg?as=picture";
import takeoff from "@/assets/work/photography/18.jpg?as=picture";
import homerun from "@/assets/work/event/homerun-homeroom.jpg?as=picture";
import zolzaBeach from "@/assets/field/zolza-beach.jpg?as=picture";

/** Six selected frames, all from the portfolio. The caption names the project
 *  the picture belongs to and what is in it — not who held the camera, and
 *  nothing here may be stock or generated.
 *
 *  STAGING — the two Air Force photographs need their source confirmed, and
 *  the blueprint's sea, border and diving frames replace these as they arrive. */

export type Frame = { title: string; kind: string; image: PictureData };

export const frameRows: Frame[][] = [
  [
    { title: "TAT Soft Power", kind: "Film", image: buakaw },
    { title: "Royal Thai Air Force", kind: "Airbase", image: airbase },
    { title: "Homerun Homeroom", kind: "Live event", image: homerun },
  ],
  [
    { title: "Rajadamnern Stadium", kind: "Film", image: rajadamnern },
    { title: "Royal Thai Air Force", kind: "Aviation", image: takeoff },
    { title: "ZOLZA", kind: "Campaign film", image: zolzaBeach },
  ],
];
