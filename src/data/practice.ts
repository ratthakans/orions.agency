/** What ORIONS says about itself. Every page reads from here.
 *
 *  The position: a creative agency, strongest in documentary, happy to go
 *  wherever the story is. Say that once and calmly — no hardship, no danger,
 *  no comparison with other crews. */

export const brand = {
  descriptor: "Creative Agency & Documentary Studio",
  master: "Stories, Refined.",
  place: "Thailand & Southeast Asia",
  belief: {
    en: "We find the story that is already there, and film it where it lives.",
    th: "เราถนัดงานสารคดี หาเรื่องที่มีอยู่จริง แล้วตามไปเล่าถึงที่",
  },
  workLine: "Stories made visible.",
  capabilityLine: "Documentary at heart.",
  promise: "True stories, told well.",
  invitation: "เล่าให้เราฟังว่ากำลังคิดเรื่องอะไรอยู่ ยังไม่ต้องมีบรีฟก็ได้ เราจะช่วยหามุมที่น่าเล่า แล้วคิดต่อไปด้วยกัน",
  inquiries: "New projects",
};

export const about = {
  headline: "Agency mind. Documentary eye.",
  bridge: "An agency decides what to say. A documentary listens first. We do both.",
  bridgeTh: "เอเจนซี่เริ่มจากคิดว่าจะพูดอะไร คนทำสารคดีเริ่มจากการฟัง เราทำทั้งสองอย่าง",
  en: [
    "ORIONS is a creative agency in Bangkok. We make concepts, films and campaigns, and documentary is what we do best: time with real people, the detail that matters, and an honest picture at the end of it.",
    "Some stories happen in a studio. Others are up a hill or out at sea. We are comfortable in both.",
    "Ratthakans, Founder & Creative Director, stays with every project from the first idea to the last day of the shoot.",
  ],
  th: [
    "ORIONS เป็นครีเอทีฟเอเจนซี่ในกรุงเทพฯ เราทำคอนเซปต์ ภาพยนตร์ และแคมเปญ โดยถนัดงานสารคดีที่สุด ใช้เวลากับคนจริง มองหารายละเอียดที่สำคัญ และเล่าออกมาอย่างซื่อตรง",
    "บางเรื่องเกิดในสตูดิโอ บางเรื่องอยู่บนเขาหรือกลางทะเล เราไปได้ทั้งนั้น",
    "Ratthakans (รัฐกันต์ สุวรรณภักดี) ดูแลทุกโปรเจกต์ด้วยตัวเอง ตั้งแต่ไอเดียแรกจนถึงวันถ่ายวันสุดท้าย",
  ],
  byline: "Bangkok · Thailand & Southeast Asia",
};

/** STAGING — the blueprint also asks for "CAAT-Licensed" operators, "Safety
 *  Divers" and "Remote Medics". Those are licence and safety claims: restore
 *  the words once there is a named person or a document behind each one. */
export const specialists = [
  "Line Producers",
  "Local Coordinators",
  "Aerial & Drone Operators",
  "Marine & Underwater Crew",
];

type ServiceSlug = "creative-direction" | "documentary-film" | "production";

type Service = { slug: ServiceSlug; n: string; stage: string; name: string; line: string; items: { name: string; th: string }[] };

export const services: Service[] = [
  {
    slug: "creative-direction",
    n: "01",
    stage: "The idea",
    name: "Creative Direction",
    line: "Find the angle.",
    items: [
      { name: "Concept & Story", th: "หามุมที่น่าเล่าของแบรนด์ แล้ววางโครงเรื่องให้ชัดก่อนลงมือทำ" },
      { name: "Script & Treatment", th: "เขียนบทและออกแบบจังหวะการเล่า จากข้อมูลและคนจริง" },
      { name: "Art Direction", th: "กำหนดภาพ โทน และอารมณ์ ให้ทุกชิ้นเป็นเรื่องเดียวกัน" },
    ],
  },
  {
    slug: "documentary-film",
    n: "02",
    stage: "The film",
    name: "Documentary & Film",
    line: "Listen first, then film.",
    items: [
      { name: "Research & Interviews", th: "คุยกับคน ทำความเข้าใจเรื่อง ก่อนตัดสินใจว่าจะถ่ายอะไร" },
      { name: "Directing & Filming", th: "ถ่ายให้เห็นชีวิตจริง โดยไม่ต้องจัดฉากมากเกินไป" },
      { name: "Edit & Finish", th: "ตัดต่อให้เรื่องเดินด้วยตัวเอง และดูจบแล้วยังจำได้" },
    ],
  },
  {
    slug: "production",
    n: "03",
    stage: "The way there",
    name: "Production & Locations",
    line: "If the story is there, so are we.",
    items: [
      { name: "Locations & Permits", th: "หาโลเคชัน ประสานงาน และขออนุญาตให้เรียบร้อยก่อนวันถ่าย" },
      { name: "Crew & Logistics", th: "จัดทีม อุปกรณ์ และการเดินทางให้พอดีกับงาน" },
      { name: "Outdoor, Sea & Aerial", th: "ออกนอกสตูดิโอได้สบาย ทั้งภูเขา ทะเล และภาพจากโดรน" },
    ],
  },
];

/** What a client can ask for by name. Kept to one line each: the services
 *  above already explain how the work is done. */
export const capabilities: { name: string; th: string }[] = [
  { name: "Documentary", th: "สารคดีเกี่ยวกับคน แบรนด์ และสถานที่" },
  { name: "Brand & Campaign Film", th: "ภาพยนตร์แบรนด์และแคมเปญที่มีเรื่องให้เล่า" },
  { name: "Creative & Art Direction", th: "คอนเซปต์ คีย์วิชวล และทิศทางภาพ" },
  { name: "Photography", th: "ภาพนิ่งสำหรับแคมเปญ พอร์ตเทรต และงานสารคดี" },
  { name: "Live Events", th: "บันทึกคอนเสิร์ตและงานสด" },
  { name: "Aerial & Outdoor", th: "ภาพจากโดรนและงานถ่ายนอกสถานที่" },
];

/** STAGING — held back from the blueprint until each is confirmed: evacuation
 *  plans and backup comms, production insurance, and the "CAAT Drone
 *  Compliance", "Remote Comms" and "Marine & Underwater Safety" micro-specs. */
export const standards = {
  headline: "Prepared, so the day feels easy.",
  en: "Permits, schedule and a plan B are settled before the camera comes out.",
  items: [
    { name: "Locations & Permits", meta: "Allow 2–4 weeks", th: "ติดต่อเจ้าของพื้นที่และหน่วยงานที่เกี่ยวข้อง รวมถึงขออนุญาตบินโดรน" },
    { name: "Planning", meta: "Schedule, weather, plan B", th: "วางตารางตามฤดูกาลและสภาพอากาศ พร้อมแผนสำรองเสมอ" },
    { name: "Confidentiality", meta: "NDA & closed set", th: "รองรับ NDA และกองถ่ายแบบปิด ทำสัญญาในนาม ORIONS Creative Co., Ltd." },
  ],
};
