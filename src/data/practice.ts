/** The ORIONS blueprint, as the site renders it. Every page reads from here.
 *
 *  The master idea (Stories, Grounded.), three services in the order the work
 *  happens — shape, clear, shoot — the field units that do the shooting, and
 *  two signature approaches. Operational discipline sits under all of it. */

export const brand = {
  descriptor: "Creative Studio & Field Production",
  master: "Stories, Grounded.",
  oneLiner: "Original stories. Cleared access. Real places.",
  belief: {
    th: "เราคิดเรื่องที่ลึกจริง เปิดทางเข้าพื้นที่ยาก และลงมือถ่ายทำในโลกความจริง",
    en: "We shape the story, clear the access, and shoot where real things happen.",
  },
  promise: "Real places. Deeper stories.",
};

export const pointOfView = "Natural light. Real weather. The place as it stands.";

export const principles = [
  "The place leads. The camera follows.",
  "Permission is part of the craft.",
  "Small crews reach further.",
  "Every frame carries its conditions.",
];

type ServiceSlug = "creative-direction" | "access-operations" | "field-production";

type Service = { slug: ServiceSlug; n: string; name: string; line: string; th: string; items: string[] };

export const services: Service[] = [
  {
    slug: "creative-direction",
    n: "01",
    name: "Creative Direction",
    line: "Find the deeper layer.",
    th: "คอนเซปต์ โครงเรื่อง บทสารคดี และทิศทางงานภาพแบบ non-fiction สำหรับแบรนด์ พื้นที่ หรือภารกิจที่ต้องการความลึกมากกว่างานโฆษณา",
    items: ["Concept", "Field Research", "Story Structure", "Documentary Script", "Treatment", "Visual Direction"],
  },
  {
    slug: "access-operations",
    n: "02",
    name: "Access & Operations",
    line: "Turn friction into locations.",
    th: "สำรวจโลเคชัน ประสานหน่วยงานภาครัฐ ทหาร และชุมชนท้องถิ่น จัดการใบอนุญาต โลจิสติกส์ภาคสนาม และมาตรการความปลอดภัย",
    items: ["Location Scouting", "Permits & Clearances", "Government & Military Liaison", "Community Liaison", "Field Logistics", "Safety Planning"],
  },
  {
    slug: "field-production",
    n: "03",
    name: "Field Production",
    line: "Shoot in real conditions.",
    th: "ทีมถ่ายทำเฉพาะกิจสำหรับพื้นที่เข้าถึงยาก ทั้งมุมสูง ใต้น้ำ ทะเลเปิด ป่าลึก ภูเขา สัตว์ป่า สภาพอากาศสุดขั้ว และพื้นที่ความมั่นคงหรือชายแดน",
    items: ["Aerial", "Underwater & Open Sea", "Forest & Mountain", "Wildlife", "Extreme Weather", "Border & Restricted Areas"],
  },
];

export type Terrain = "aerial" | "underwater" | "sea" | "mountain" | "border" | "rain";

type FieldUnit = { slug: string; name: string; line: string; th: string; items: string[]; terrain: Terrain };

/** Field Production, opened up by environment. Aerial leads: it scouts the
 *  ground for the other three before it films anything. */
export const fieldUnits: FieldUnit[] = [
  {
    slug: "aerial",
    name: "Aerial",
    line: "Read the land from above.",
    th: "ภาพมุมสูงที่เล่าขนาด ระยะ และรูปทรงของพื้นที่ เริ่มจากบินสำรวจเพื่อวางแผน แล้วจึงบินถ่ายเพื่อเล่าเรื่อง ทุกเที่ยวบินวางแผนเส้นทาง ขออนุญาต และประเมินสภาพอากาศก่อนขึ้น",
    items: ["Drone Cinematography", "Aerial Survey & Scouting", "Flight Planning & Clearance", "Coastline, Forest & Mountain"],
    terrain: "aerial",
  },
  {
    slug: "marine",
    name: "Underwater & Sea",
    line: "Work with the tide.",
    th: "ถ่ายทำใต้น้ำ บนเรือ และในทะเลเปิด โดยวางแผนตามคลื่น กระแสน้ำ และทัศนวิสัย",
    items: ["Underwater", "On Board", "Open Sea"],
    terrain: "underwater",
  },
  {
    slug: "terrain",
    name: "Forest & Mountain",
    line: "Carry the camera in.",
    th: "ทีมเล็กที่เดินเข้าไปพร้อมอุปกรณ์ และอยู่กับพื้นที่นานพอจะเห็นจังหวะของมัน",
    items: ["Deep Forest", "High Ground", "Wildlife"],
    terrain: "mountain",
  },
  {
    slug: "restricted",
    name: "Border & Restricted",
    line: "Enter with clearance.",
    th: "พื้นที่ชายแดนและความมั่นคง ทำงานร่วมกับหน่วยงานเจ้าของพื้นที่ภายในขอบเขตที่ได้รับอนุญาต",
    items: ["Border Areas", "Government Sites", "Escorted Access"],
    terrain: "border",
  },
];

type ApproachSlug = "deep-narrative" | "calculated-access";

type Approach = { slug: ApproachSlug; name: string; line: string; th: string };

/** Not two more services — the way ORIONS works through all three. The site
 *  must never list them alongside the services as peers. */
export const approaches: Approach[] = [
  {
    slug: "deep-narrative",
    name: "Deep Narrative",
    line: "Meaning before noise.",
    th: "ขุดลงไปหาแก่นความจริงของคน พื้นที่ และภารกิจ ก่อนตัดสินใจลั่นชัตเตอร์",
  },
  {
    slug: "calculated-access",
    name: "Calculated Access",
    line: "Preparation before entry.",
    th: "ประเมินความเสี่ยง เคลียร์ใบอนุญาตตามกฎหมาย และวางแผนสำรองหน้างานก่อนพากองถ่ายเข้าพื้นที่",
  },
];

/** The trust anchor: what happens before any crew enters a location. */
export const discipline = {
  line: "Calculated access. Controlled execution.",
  th: "ทุกโปรเจกต์ของ ORIONS เริ่มต้นด้วยการประเมินความเสี่ยง การขออนุญาตที่ถูกต้อง และการวางแผนสำรองหน้างาน",
  steps: [
    { name: "Assess", line: "Risk, weather and terrain." },
    { name: "Clear", line: "Permits, agencies and communities." },
    { name: "Prepare", line: "Crew, safety and a second plan." },
    { name: "Execute", line: "Shoot inside the plan." },
  ],
};
