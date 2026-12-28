/** What ORIONS says about itself, as the site renders it. Every page reads
 *  from here.
 *
 *  A production studio: documentary and brand film, plus production for teams
 *  that already have a script. No campaigns, no brand strategy, no named
 *  method — the creative work (finding the story, the script, the direction)
 *  is part of every film, never sold on its own. */

export const brand = {
  descriptor: "Documentary & Film Production Studio",
  master: "Stories, Refined.",
  belief: {
    th: "โปรดักชันสตูดิโอที่ทำสารคดีและภาพยนตร์แบรนด์ ดูแลตั้งแต่บทจนถึงไฟนอลคัต",
    en: "We make documentaries and brand films, from script to final cut.",
  },
  promise: { first: "First, we find the story.", then: "Then, we film it." },
  /** Range, said once and calmly. Never sold as hardship. */
  range: "ในสตูดิโอหรือนอกสถานที่ เราไปได้หมด",
};

type Service = { slug: string; n: string; name: string; line: string; th: string; items: string[] };

export const services: Service[] = [
  {
    slug: "documentary",
    n: "01",
    name: "Documentary",
    line: "Real people, real places.",
    th: "สารคดีเรื่องคน แบรนด์ องค์กร และสถานที่",
    items: ["Research & Interviews", "Story & Script", "Directing", "Filming", "Edit & Final Cut"],
  },
  {
    slug: "brand-film",
    n: "02",
    name: "Brand Film",
    line: "One film, one story.",
    th: "ภาพยนตร์แบรนด์และหนังสั้น จบเป็นเรื่องๆ",
    items: ["Concept & Script", "Art Direction", "Directing", "Cinematography", "Edit & Final Cut"],
  },
  {
    slug: "production",
    n: "03",
    name: "Production",
    line: "You have the script. We shoot it.",
    th: "รับถ่ายให้เอเจนซี่และทีมที่มีบทอยู่แล้ว",
    items: ["Crew & Equipment", "Locations", "Music Video", "Live Events", "Post-production"],
  },
];

/** The working order of any film, in plain words. */
export const stages = [
  { name: "Script", th: "คุยกับคน หาเรื่อง แล้วเขียนบทให้ชัดก่อนออกกอง" },
  { name: "Shoot", th: "กำกับและถ่ายทำ โดยมีครีเอทีฟไดเรกเตอร์คนเดิมดูทุกเฟรม" },
  { name: "Cut", th: "ตัดต่อ ใส่เสียง ปรับสี จนเป็นไฟนอลคัต" },
];
