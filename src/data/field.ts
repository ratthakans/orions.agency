import type { PictureData } from "@/components/Picture";
import type { Terrain } from "@/data/practice";

/** STAGING — slots for the field record.
 *
 *  A frame or case without an `image` renders as a drawn survey plate marked
 *  "pending". Nothing here may be filled with stock or generated pictures: the
 *  whole claim of the site is that ORIONS was there. Add the real photograph
 *  as `image` and the mark disappears. */

export type Frame = { title: string; place: string; terrain: Terrain; ar: number; image?: PictureData };

export const frameRows: Frame[][] = [
  [
    { title: "Aerial", place: "Coastline from above", terrain: "aerial", ar: 16 / 9 },
    { title: "Underwater", place: "At depth", terrain: "underwater", ar: 4 / 5 },
    { title: "On board", place: "Open sea", terrain: "sea", ar: 4 / 3 },
  ],
  [
    { title: "Mountain", place: "Mist, high ground", terrain: "mountain", ar: 4 / 3 },
    { title: "Border", place: "Restricted area", terrain: "border", ar: 4 / 5 },
    { title: "Behind the camera", place: "Rain", terrain: "rain", ar: 16 / 9 },
  ],
];

export type FieldCase = {
  title: string;
  terrain: Terrain;
  environment: string;
  access: string;
  narrative: string;
  image?: PictureData;
};

export const fieldCases: FieldCase[] = [
  {
    title: "Field case 01",
    terrain: "sea",
    environment: "คลื่นลม ระยะทาง และข้อจำกัดของการบินเหนือทะเล",
    access: "หน่วยงานที่ประสาน ใบอนุญาต และวิธีพาทีมเข้าไป",
    narrative: "แก่นเรื่องที่ได้กลับมาจากพื้นที่ ในหนึ่งประโยค",
  },
  {
    title: "Field case 02",
    terrain: "underwater",
    environment: "ความลึก กระแสน้ำ และทัศนวิสัยในวันถ่าย",
    access: "ทีมดำน้ำ เรือ และมาตรการความปลอดภัย",
    narrative: "แก่นเรื่องที่ได้กลับมาจากพื้นที่ ในหนึ่งประโยค",
  },
  {
    title: "Field case 03",
    terrain: "mountain",
    environment: "ภูมิประเทศ ความสูง และสภาพอากาศ",
    access: "ชุมชน ผู้นำทาง และการขนอุปกรณ์เข้าพื้นที่",
    narrative: "แก่นเรื่องที่ได้กลับมาจากพื้นที่ ในหนึ่งประโยค",
  },
];
