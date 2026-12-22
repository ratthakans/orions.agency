/** The ORIONS 2027 blueprint, as the site renders it. Every page reads from here.
 *
 *  Three core services in the order the work happens, six capabilities, four
 *  terrains, one promise — and the operational standards under all of it. */

export const brand = {
  descriptor: "Creative Agency & Field Production",
  master: "Stories, Unfiltered.",
  telemetry: "13.7563° N, 100.5018° E · Thailand & SEA (GMT+7)",
  belief: {
    en: "We develop the story, secure the access, and film where standard crews stop.",
    th: "เราคิดเรื่องจากโลกความจริง เปิดทางเข้าพื้นที่ยาก และลงมือถ่ายทำในที่ที่กองถ่ายทั่วไปหยุดทำงาน",
  },
  workLine: "Stories made visible.",
  fieldLine: "Built for the field.",
  promise: "Real places. Deeper stories.",
  invitation: "เล่าโจทย์ พื้นที่ หรือภารกิจของคุณให้เราฟัง เราจะช่วยวางโครงเรื่อง เปิดทาง และพามันลงสู่ภาคสนามจริง",
  inquiries: "Creative, Field Production, Aerial & Fixer Inquiries",
};

export const about = {
  headline: "Agency mind. Field backbone.",
  bridge: "Most creative agencies stop at the deck. Most field fixers stop at the permit. ORIONS bridges both.",
  bridgeTh: "เอเจนซี่ส่วนใหญ่จบงานที่สไลด์นำเสนอ ส่วน Fixer ส่วนใหญ่จบงานที่ใบอนุญาต ORIONS เชื่อมทั้งสองโลกเข้าด้วยกัน",
  en: [
    "We operate as a creative agency with the operational muscle to deploy where standard crews stop — from early story architecture and visual direction to restricted-area clearance, aerial units, and remote field capture across Thailand and Southeast Asia.",
    "Led directly by Ratthakans (Founder & Creative Director), every project stays close to the eye that conceived it — from the first script page to the final day on location.",
  ],
  th: [
    "เราทำงานในฐานะ Creative Agency ที่มีกำลังรบภาคสนามจริง ตั้งแต่การวางโครงเรื่องและกำกับภาษาภาพ ไปจนถึงการขออนุญาตพื้นที่จำกัด กองถ่ายทางอากาศ และการลงพื้นที่ห่างไกลทั่วไทยและเอเชียตะวันออกเฉียงใต้",
    "นำทีมโดย Ratthakans (รัฐกันต์ สุวรรณภักดี) เพื่อให้ทุกโปรเจกต์ถูกดูแลโดยคนชุดเดียวกับที่คิดมันขึ้นมา ตั้งแต่วันแรกจนถึงวันสุดท้ายหน้างาน",
  ],
  byline: "Bangkok-based · Thailand & Southeast Asia (GMT+7) · Specialist Network on Demand",
};

/** STAGING — the blueprint also asks for "CAAT-Licensed" operators, "Safety
 *  Divers" and "Remote Medics". Those are licence and safety claims: restore
 *  the words once there is a named person or a document behind each one. */
export const specialists = [
  "Line Producers & Local Fixers",
  "Aerial & Drone Operators",
  "Marine & Underwater Crew",
  "Wilderness Guides",
];

type ServiceSlug = "creative-direction" | "access-operations" | "field-production";

type Service = { slug: ServiceSlug; n: string; stage: string; name: string; line: string; items: { name: string; th: string }[] };

export const services: Service[] = [
  {
    slug: "creative-direction",
    n: "01",
    stage: "Concept",
    name: "Creative & Narrative Direction",
    line: "Find the deeper angle.",
    items: [
      { name: "Concept & Story Architecture", th: "คิดคอนเซปต์และโครงเรื่องสำหรับแบรนด์และองค์กรสาย Outdoor / Adventure ที่ต้องการความจริงมากกว่างานโฆษณาสตูดิโอ" },
      { name: "Documentary Scripting", th: "พัฒนาบทสารคดีและจังหวะการเล่าเรื่องจากข้อเท็จจริงและบริบทของพื้นที่จริง" },
      { name: "Field Visual Direction", th: "กำกับภาษาภาพและอารมณ์ของเรื่องให้ดิบ จริง และมีน้ำหนักระดับภาพยนตร์" },
    ],
  },
  {
    slug: "access-operations",
    n: "02",
    stage: "Access",
    name: "Access, Permits & Fixer Ops",
    line: "Turn friction into locations.",
    items: [
      { name: "Deep Location Scouting", th: "ค้นหาและสำรวจโลเคชันที่เข้าถึงยาก ทั้งป่าลึก ยอดเขา ชายแดน และกลางทะเล" },
      { name: "Permits & Local Clearance", th: "ประสานงานหน่วยงานภาครัฐ ทหาร อุทยาน และชุมชนท้องถิ่น เพื่อขออนุญาตเข้าพื้นที่ทุกขั้นตอน" },
      { name: "Field Logistics & Safety", th: "จัดการการเดินทาง ขนส่งอุปกรณ์ ทีมเฉพาะทางท้องถิ่น และมาตรการความปลอดภัยหน้างาน" },
    ],
  },
  {
    slug: "field-production",
    n: "03",
    stage: "Capture",
    name: "Field, Aerial & Specialist Production",
    line: "Execute where real things happen.",
    items: [
      { name: "Field Unit Capture", th: "ทีมถ่ายทำเฉพาะกิจสำหรับพื้นที่เข้าถึงยาก ทั้งบนเรือ ใต้น้ำ ภูเขา ป่าลึก และพื้นที่ข้อจำกัดสูง" },
      { name: "Aerial & Drone Unit", th: "งานถ่ายทำทางอากาศสำหรับภูมิประเทศที่ซับซ้อน พร้อมการขออนุญาตบินตามกฎหมาย" },
      { name: "Rugged Crew & Gear Deployment", th: "จัดทัพทีมงานและอุปกรณ์ภาคสนามที่ทนทานต่อทุกสภาพอากาศ เพื่อเก็บภาพจริงในหน้างาน" },
    ],
  },
];

/** What a client can ask for by name. Kept to one line each: the services
 *  above already explain how the work is done. */
export const capabilities: { name: string; th: string }[] = [
  { name: "Documentary & Outdoor Film", th: "สารคดีเชิงลึกและภาพยนตร์สาย Outdoor / Adventure" },
  { name: "Aerial & Drone Unit", th: "ถ่ายทำทางอากาศในภูมิประเทศที่ซับซ้อนและสภาพอากาศจริง" },
  { name: "Marine & Coastal", th: "บนเรือ กลางทะเลเปิด แนวชายฝั่ง และใต้น้ำ" },
  { name: "Remote & Challenging Terrain", th: "ภูเขา ป่าลึก และจุดอับสัญญาณ" },
  { name: "Border & Restricted Access", th: "พื้นที่ความมั่นคง แนวชายแดน และพื้นที่ข้อจำกัดสูง" },
  { name: "Location Scouting & Permits", th: "สำรวจโลเคชันจริง ประสานงานรัฐและท้องถิ่น และเคลียร์ใบอนุญาต" },
];

export type Terrain = "aerial" | "underwater" | "sea" | "mountain" | "border" | "road" | "industrial";

export const terrains: { name: string; th: string; terrain: Terrain }[] = [
  { name: "Border & Restricted Zones", th: "แนวชายแดน พื้นที่ความมั่นคง จุดผ่านแดนเฉพาะ", terrain: "border" },
  { name: "Maritime & Sub-Surface", th: "น่านน้ำเปิด หมู่เกาะห่างไกล จุดดำน้ำลึกและซากเรือ", terrain: "underwater" },
  { name: "Highlands & Dense Jungle", th: "เทือกเขา ป่าดิบชื้น จุดอับสัญญาณที่เข้าถึงด้วย 4x4 หรือเดินเท้า", terrain: "mountain" },
  { name: "Industrial & Remote Infrastructure", th: "เขตอุตสาหกรรมหนัก ถนนสายเปลี่ยว พื้นที่ปิด", terrain: "industrial" },
];

/** STAGING — held back from the blueprint until each is confirmed: evacuation
 *  plans and backup comms, production insurance, and the "CAAT Drone
 *  Compliance", "Remote Comms" and "Marine & Underwater Safety" micro-specs. */
export const standards = {
  headline: "Access is cleared. Risk is managed.",
  en: "Every field deployment operates under strict local compliance, clear command chains, and contingency planning before a single camera rolls.",
  items: [
    { name: "Legal & Permits", meta: "2–4 weeks lead time recommended", th: "ประสานงานภาครัฐ อุทยาน ทหาร และชุมชน พร้อมขออนุญาตบินโดรนตามกฎหมาย" },
    { name: "Field Safety & Contingency", meta: "Risk assessment", th: "ประเมินความเสี่ยงตามภูมิประเทศและฤดูกาล พร้อมแผนสำรองหน้างาน" },
    { name: "Confidentiality & Commercial Readiness", meta: "NDA & closed-set protocols", th: "รองรับ NDA กองถ่ายแบบปิด และโครงสร้างสัญญาผ่าน ORIONS Creative Co., Ltd." },
  ],
  specs: ["Government & Park Liaison", "Drone Flight Permits", "Restricted Area Clearance", "NDA Ready"],
};
