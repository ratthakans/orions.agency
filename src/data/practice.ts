/** ORIONS 2027 — Master Brand & Website Blueprint. Every page and the
 *  structured data read from here so nothing drifts out of sync.
 *
 *  Identity: Stories, Grounded. · Creative Studio & Field Production.
 *  Three linear services (คิด → ถ่าย → จบงาน), two signature approaches
 *  (Deep Narrative · Calculated Execution), and ORIONS Originals. */

export const brand = {
  descriptor: "Creative Studio & Field Production",
  location: "Bangkok, Thailand · Founder-led",
  master: "Stories, Grounded.",
  oneLiner: "Original Stories. Real Locations. Disciplined Craft.",
  belief: {
    en: "We shape the visual language, clear the access, and shoot where real things happen.",
    th: "เราคิดภาษาภาพที่ลึกจริง ผลิตสื่อสร้างสรรค์ที่มีชั้นเชิง และลงมือถ่ายทำในโลกความจริง — ตั้งแต่สตูดิโอไปจนถึงพื้นที่ Outdoor, Survival และ Extreme",
  },
  about: {
    headline: "Small by choice. Built for the field.",
    subcopy:
      "งานสารคดีและภาพยนตร์ที่ดี ไม่ได้เกิดจากกองถ่ายขนาดใหญ่ แต่เกิดจากทีมที่คิดลึก เข้าถึงจริง และคุมทุกเฟรมได้ในทุกสถานการณ์",
  },
  promise: {
    headline: "Real places. Deeper stories.",
    subcopy:
      "เล่าโจทย์ พื้นที่ หรือแคมเปญของคุณให้เราฟัง เราจะช่วยวางภาษาภาพและพามันลงสู่การผลิตจริง",
  },
  inquiryLabel: "Production, Creative & Original Inquiries",
};

export const pointOfView = "Original Stories. Real Locations. Disciplined Craft.";

export const principles = [
  "Meaning before noise.",
  "Preparation before entry.",
  "Show only what exists.",
  "Small crew. Full control over every frame.",
];

export const fieldEnvironments = [
  "Studio",
  "Outdoor & Remote",
  "Deep Forest",
  "Mountains",
  "Open Sea & Underwater",
  "High-Security Zones",
];

export type ServiceSlug =
  | "creative-direction"
  | "film-field-production"
  | "post-production-sound";

export type Service = {
  slug: ServiceSlug;
  n: string;
  stage: string;
  name: string;
  line: string;
  descriptionTh: string;
  items: string[];
};

/** Linear production architecture: คิด → ถ่าย → จบงาน */
export const services: Service[] = [
  {
    slug: "creative-direction",
    n: "01",
    stage: "คิด",
    name: "Creative & Direction",
    line: "Shape the visual language.",
    descriptionTh:
      "คอนเซปต์ โครงเรื่อง บท และกำกับทิศทางงานภาพ (Visual & Editorial Direction) เปลี่ยนโจทย์หรือแบรนด์ให้กลายเป็นสื่อที่มีรสนิยมและมีน้ำหนัก",
    items: [
      "Concept & Story Architecture",
      "Script & Treatment",
      "Visual & Editorial Direction",
      "Creative Direction",
      "Campaign Concept",
      "Key Art Direction",
    ],
  },
  {
    slug: "film-field-production",
    n: "02",
    stage: "ถ่าย",
    name: "Film & Field Production",
    line: "Execute in any environment.",
    descriptionTh:
      "ผลิตภาพยนตร์ สารคดี แบรนด์ฟิล์ม และรายการสาย Outdoor, Survival & Extreme รวมถึงพื้นที่เข้าถึงยาก (ใต้น้ำ, ป่าลึก, กลางทะเล, ภูเขา, พื้นที่ความมั่นคง) ภายใต้ทีมที่เข้าใจหน้างานจริงและควบคุมความเสี่ยงเป็น",
    items: [
      "Brand Film & Commercial",
      "Documentary Production",
      "Outdoor & Survival Shows",
      "Extreme & Remote Locations",
      "Field Risk & Access Planning",
      "Event & Live Coverage",
    ],
  },
  {
    slug: "post-production-sound",
    n: "03",
    stage: "จบงาน",
    name: "Post-Production & Sound",
    line: "Refine the rhythm and weight.",
    descriptionTh:
      "ตัดต่อ เกรดสี ออกแบบเสียง (Sound Design) และกราฟิก/คีย์อาร์ต เก็บรายละเอียดทุกเฟรมเพื่อดึงอารมณ์และความลึกให้ออกมาคมที่สุด",
    items: [
      "Offline & Online Editing",
      "Color Grading",
      "Sound Design & Mixing",
      "Motion Graphics",
      "Key Art & Title Design",
      "Multi-format Delivery",
    ],
  },
];

export type ApproachSlug = "deep-narrative" | "calculated-execution";

export type Approach = {
  slug: ApproachSlug;
  name: string;
  line: string;
  descriptionTh: string;
  pivot: string;
};

/** Signature approaches & trust anchors — how ORIONS thinks and prepares
 *  before entering any studio or field location. Never listed as extra services. */
export const approaches: Approach[] = [
  {
    slug: "deep-narrative",
    name: "Deep Narrative",
    line: "Meaning before noise.",
    descriptionTh:
      "ขุดลงไปหาแก่นความจริงของคน พื้นที่ และแบรนด์ก่อนลั่นชัตเตอร์",
    pivot: "Understand the truth of the place before raising the camera.",
  },
  {
    slug: "calculated-execution",
    name: "Calculated Execution",
    line: "Preparation before entry.",
    descriptionTh:
      "ประเมินความเสี่ยง วางแผนภาคสนาม และคุมมาตรฐานการผลิตทุกเฟรมก่อนเข้าพื้นที่",
    pivot: "Discipline on the ground makes every frame possible.",
  },
];

export const getApproach = (slug: string) =>
  approaches.find((a) => a.slug === slug);

export type OriginalProject = {
  slug: string;
  n: string;
  title: string;
  status: string;
  genre: string;
  tagline?: string;
  summaryTh: string;
  descriptionTh: string;
};

/** ORIONS Originals — studio-owned IP & proof of capability in Outdoor,
 *  Survival & Extreme storytelling. No stock/placeholder photos are used
 *  until real production frames are cleared for release. */
export const originals: OriginalProject[] = [
  {
    slug: "unmapped",
    n: "01",
    title: "UNMAPPED",
    status: "ORIONS Original",
    genre: "Documentary · Off-Grid Exploration",
    summaryTh: "สารคดีเชิงสำรวจและพื้นที่นอกแผนที่",
    descriptionTh:
      "สารคดีที่พาทีมลงพื้นที่นอกเส้นทางหลัก เพื่อบันทึกผู้คน ภูมิประเทศ และเรื่องจริงที่อยู่นอกกรอบการเล่าเรื่องแบบเดิม",
  },
  {
    slug: "no-signal",
    n: "02",
    title: "NO SIGNAL",
    status: "Coming Soon",
    genre: "Outdoor · Survival · Extreme",
    tagline: "เมื่อสัญญาณตัดขาด เรื่องจริงถึงเริ่มต้น",
    summaryTh: "รายการสาย Outdoor, Survival & Extreme",
    descriptionTh:
      "รายการภาคสนามที่ตัดขาดจากโครงสร้างอำนวยความสะดวกทั้งหมด เพื่อให้เหลือเพียงพื้นที่จริง การตัดสินใจจริง และกล้องที่อยู่ร่วมในสถานการณ์จริง",
  },
];
