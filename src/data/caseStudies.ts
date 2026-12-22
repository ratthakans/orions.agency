import workRtaf from "@/assets/work/photography/17.jpg?as=picture";
import workAudi from "@/assets/credits/audi-q8.jpg?as=picture";
import workZolza from "@/assets/credits/zolza.jpg?as=picture";
import workEnchanted from "@/assets/work/event/enchanted-fest.jpg?as=picture";
import type { PictureData } from "@/components/Picture";

/** A case is told in three lines: the angle, how it was carried out, and what
 *  it left behind. */
export type CaseFilm = { title: string; youtube?: string; file?: string; poster?: string };

export type CaseStudy = {
  slug: string;
  n: string;
  title: string;
  /** Category label */
  niche: string;
  year?: string;
  /** What ORIONS delivered. Only what can be seen in the work itself. */
  scope: string[];
  cover: PictureData;
  /** Silent clip played over the cover on hover. */
  preview?: string;
  films?: CaseFilm[];
  /** One-line essence, shown on the card and as the page description. */
  summary: string;
  /** Challenge / Angle. This and the next two are absent until the team
   *  supplies them: the page then shows the row as pending, not a guess. */
  challenge?: string;
  /** Access & Execution */
  access?: string;
  /** Narrative / Impact */
  narrative?: string;
  /** Where to see it — the film, or the client's live site. */
  link?: { label: string; url: string };
};

/** STAGING — Audi and ZOLZA are drafted from what is public (the films and the
 *  live site); the wording needs the team's check before launch. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "royal-thai-air-force",
    n: "01",
    title: "Royal Thai Air Force",
    niche: "Government",
    year: "2024",
    scope: ["Public information content"],
    cover: workRtaf,
    summary: "ยิ่งตอบแรง ยิ่งขยายข่าวปลอม",
    challenge:
      "โจทย์คือคอนเทนต์ที่ตอบโต้ข่าวปลอมได้เร็วและหนักแน่น แต่ยิ่งตอบแรงยิ่งขยายข่าวนั้น เราจึงเลือกพูดให้ทันโดยไม่เพิ่มน้ำหนักให้เรื่องที่ไม่จริง",
    access:
      "ทำงานในภาวะตึงเครียดและใต้ข้อจำกัดของความลับทางราชการ ทุกข้อมูลอยู่ในกรอบที่เปิดเผยได้และตรวจสอบได้",
    narrative:
      "คอนเทนต์ข้อมูลที่ตรวจสอบได้ พร้อมแนวทางตอบข่าวผิดที่ทีมใช้ได้ทันทีโดยไม่หลุดเส้นความมั่นคง",
    link: { label: "rtaf.mi.th", url: "https://rtaf.mi.th" },
  },
  {
    slug: "audi-q8",
    n: "02",
    title: "Audi Q8 TFSI e edition one",
    niche: "Automotive",
    scope: ["Brand film"],
    cover: workAudi,
    films: [{ title: "Sport and luxury on a grand scale", youtube: "_aEZ3MWhjV4" }],
    summary: "Sport and luxury on a grand scale",
    challenge: "เล่ารถ plug-in hybrid รุ่นใหม่ให้เห็นทั้งความสปอร์ตและความหรูในเรื่องเดียวกัน",
    narrative: "ภาพยนตร์แบรนด์ภายใต้ประโยค “Sport and luxury on a grand scale” เผยแพร่ผ่านช่องทางของ Audi Thailand",
    link: { label: "Watch the film", url: "https://www.youtube.com/watch?v=_aEZ3MWhjV4" },
  },
  {
    slug: "zolza",
    n: "03",
    title: "ZOLZA",
    niche: "Beverage",
    scope: ["Brand world", "Five campaign films", "Website"],
    cover: workZolza,
    preview: "/work/film/zolza-beach.mp4",
    films: ["Beach", "Party", "BBQ", "Pineapple", "Football"].map((name) => ({
      title: name,
      file: `/work/film/zolza-${name.toLowerCase()}.mp4`,
      poster: `/work/film/zolza-${name.toLowerCase()}.jpg`,
    })),
    summary: "SET ชีวิตให้ FRESH",
    challenge: "Sparkling cider vinegar ยังเป็นของใหม่สำหรับหลายคน เราจึงเล่าผ่านช่วงเวลาที่คนหยิบมันขึ้นมาดื่มจริง",
    access: "หนังสั้นห้าเรื่องจากห้าช่วงเวลา ตั้งแต่ริมทะเล วงบาร์บีคิว ปาร์ตี้ ไปจนถึงคืนดูบอล",
    narrative: "โลกของแบรนด์และเว็บไซต์ที่พูดประโยคเดียวกันทุกที่ “SET ชีวิตให้ FRESH”",
    link: { label: "zolzadrink.com", url: "https://www.zolzadrink.com" },
  },
  {
    slug: "enchanted-fest",
    n: "04",
    title: "Enchanted Fest",
    niche: "Live event",
    scope: ["Large-scale concert"],
    cover: workEnchanted,
    summary: "งานสดไม่มีรอบสอง",
    challenge: "คอนเสิร์ตขนาดใหญ่เกิดขึ้นครั้งเดียว ทุกอย่างต้องพร้อมก่อนไฟเวทีเปิด",
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);

export const getNext = (slug: string) => {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return i === -1 ? null : caseStudies[(i + 1) % caseStudies.length];
};
