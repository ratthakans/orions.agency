import workHongmove from "@/assets/hongmove.jpg?as=picture";
import workKhaoyai from "@/assets/golf-hero.jpg?as=picture";
import workKhaoyaiB from "@/assets/golf-clubhouse.jpg?as=picture";
import workKhaoyaiC from "@/assets/golf-lifestyle.jpg?as=picture";
import workHeavy from "@/assets/heavy-organizer.jpg?as=picture";
import workHeavyB from "@/assets/concert-crowd.jpg?as=picture";
import workHeavyC from "@/assets/concert-backstage.jpg?as=picture";
import workGcoo from "@/assets/gcoo.jpg?as=picture";
import workMyHotel from "@/assets/work-myhotel.jpg?as=picture";
import type { PictureData } from "@/components/Picture";
import type { ApproachSlug } from "@/data/practice";

/** Iron Rule: Show Only What Exists.
 *  Every entry here has verified visual assets in src/assets/.
 *  Case studies are told through craft: Direction · Execution · Craft / Post. */
export type CaseStudy = {
  slug: string;
  n: string;
  approach: ApproachSlug;
  title: string;
  domain: string;
  /** Short format & category label from the 2027 blueprint */
  niche: string;
  year: string;
  cover: PictureData;
  gallery: PictureData[];
  /** One-line editorial summary shown on cards and SEO descriptions */
  summary: string;
  /** Live site URL — "" if none */
  url: string;
  /** 01 · Direction — แนวคิดและภาษาภาพที่ออกแบบ */
  direction: string;
  /** 02 · Execution — วิธีถ่ายทำจริงและสภาพแวดล้อมหน้างาน */
  execution: string;
  /** 03 · Craft / Post — การตัดต่อ เกรดสี และออกแบบเสียงที่ทำให้งานจบคม */
  craftPost: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "gcoo",
    n: "01",
    approach: "deep-narrative",
    title: "GCOO",
    domain: "gcoo.io",
    niche: "Mobility Campaign / Visuals",
    year: "2023",
    cover: workGcoo,
    gallery: [workGcoo],
    summary: "แปลภาษาภาพของแบรนด์ไมโครโมบิลิตีจากต่างประเทศให้เข้ากับบริบทเมืองและความเชื่อใจของคนไทย",
    url: "https://gcoo.io",
    direction:
      "วางทิศทางภาพและภาษาสื่อสารเปิดตัวแบรนด์ในไทยใหม่ทั้งหมด แทนการหยิบแคมเปญจากตลาดแม่มาแปลตรงตัว — เปลี่ยนความรู้สึกจากของต่างชาติให้กลายเป็นพาหนะที่อยู่ร่วมกับชีวิตเมืองและพื้นที่จริงในไทยได้อย่างเป็นธรรมชาติ",
    execution:
      "ถ่ายทำและผลิตชุดภาพจริงในบริบทเมืองและจุดเชื่อมต่อการเดินทางของไทย ควบคู่กับสื่อประกอบการดีลพาร์ตเนอร์เจ้าของพื้นที่ เพื่อให้เห็นการใช้งานจริงบนท้องถนนและพื้นที่สาธารณะภายใต้ข้อจำกัดหน้างาน",
    craftPost:
      "คุมโทนสี คอมโพสิชัน และชุดคีย์อาร์ตให้คมและสะอาดตาทั้งในงานเปิดตัวและสื่อพาร์ตเนอร์ เพื่อสร้างความน่าเชื่อถือตั้งแต่วินาทีแรกที่ผู้ใช้งานและเจ้าของพื้นที่มองเห็นแบรนด์",
  },
  {
    slug: "my-hotel",
    n: "02",
    approach: "deep-narrative",
    title: "MY HOTEL",
    domain: "pzentsmart.com",
    niche: "Hospitality Film / Photography",
    year: "2024",
    cover: workMyHotel,
    gallery: [workMyHotel],
    summary: "งานภาพยนตร์และภาพนิ่งสาย Hospitality ที่โฟกัสความเชื่อใจของฝั่งโรงแรมก่อนฟีเจอร์เทคโนโลยี",
    url: "https://pzentsmart.com",
    direction:
      "ออกแบบภาษาภาพที่วางน้ำหนักไปที่บรรยากาศการต้อนรับและความน่าเชื่อถือของธุรกิจโรงแรมจริง ลดการขายฟีเจอร์เทคนิคที่แข็งกระด้าง เพื่อให้ผู้ประกอบการโรงแรมรู้สึกเชื่อใจที่จะนำห้องพักเข้ามาอยู่บนแพลตฟอร์มตั้งแต่วันแรก",
    execution:
      "ลงพื้นที่ถ่ายทำภาพนิ่งและวิดีโอในโรงแรมจริง เก็บรายละเอียดแสงธรรมชาติ สเปซห้องพัก และจังหวะการทำงานของทีมหน้างานโดยไม่รบกวนการให้บริการแขก",
    craftPost:
      "คัดเลือกเฟรมที่นิ่งที่สุด เกรดสีโทนอุ่นขรึมและเรียบสะอาด ให้ภาพยนตร์และชุดภาพนิ่งสื่อสารมาตรฐานระดับ Hospitality ได้อย่างต่อเนื่องทั่วทั้งแพลตฟอร์มและงานเปิดตัว",
  },
  {
    slug: "hongmove",
    n: "03",
    approach: "calculated-execution",
    title: "HONG MOVE",
    domain: "hongmove.co.th",
    niche: "Airport Mobility / Creative Campaign",
    year: "2025",
    cover: workHongmove,
    gallery: [workHongmove],
    summary: "แคมเปญและภาษาภาพเปิดตัวแท็กซี่ VIP EV ในสนามบิน AOT ที่สื่อสารข้าม 4 ภาษาในไม่กี่วินาที",
    url: "https://hongmove.co.th",
    direction:
      "ออกแบบระบบสื่อสารและทิศทางภาพที่เน้นความเร็วในการเข้าใจและความน่าเชื่อถือระดับสนามบิน ตัดทอนลูกเล่นที่ไม่จำเป็นออกทั้งหมด เพื่อให้ผู้โดยสารที่เพิ่งลงเครื่องเข้าใจบริการได้ทันทีในไม่กี่วินาที",
    execution:
      "วางแผนการถ่ายทำและผลิตสื่อภายใต้ข้อจำกัดของพื้นที่สนามบิน AOT และบริบทผู้โดยสารนานาชาติ พร้อมจัดเตรียมโครงสร้างคอนเทนต์รองรับ 4 ภาษา (มาเลย์ · จีน · อาหรับ · ฮินดี) ให้ใช้งานจริงได้ทันทีหน้างาน",
    craftPost:
      "จัดวางกราฟิก คีย์อาร์ต และการเกรดสีโทนคมชัดที่อ่านง่ายทั้งบนจอสนามบินและสื่อดิจิทัล คุมลำดับสายตาและจังหวะข้อมูลให้สั้น หนักแน่น และข้ามกำแพงภาษาได้โดยไม่ลดทอนความพรีเมียม",
  },
  {
    slug: "heavy-organizer",
    n: "04",
    approach: "calculated-execution",
    title: "HEAVY ORGANIZER",
    domain: "heavyorganizer.com",
    niche: "Music Festival / Event Film & Visuals",
    year: "2024",
    cover: workHeavy,
    gallery: [workHeavy, workHeavyB, workHeavyC],
    summary: "ภาพยนตร์และงานภาพเทศกาลดนตรีคาร์บอนต่ำ ที่เล่าความยั่งยืนผ่านพลังงานจริงของฝูงชน",
    url: "https://heavyorganizer.com",
    direction:
      "วางภาษาภาพและทิศทางแคมเปญให้เรื่องเทศกาลสีเขียวเป็นส่วนหนึ่งของวัฒนธรรมดนตรีและความสนุก ไม่ใช่ป้ายรณรงค์โทนสั่งสอน เพื่อให้ผู้ร่วมงานรู้สึกเป็นเจ้าของบรรยากาศร่วมกัน",
    execution:
      "ลงภาคสนามเก็บภาพทั้งหน้าเวที ท่ามกลางฝูงชน และพื้นที่หลังเวทีในสภาพแสงและจังหวะโชว์ที่เปลี่ยนตลอดเวลา วางตำแหน่งกล้องและแผนการทำงานของทีมให้จับโมเมนต์จริงได้ครบโดยไม่พลาดจังหวะสำคัญ",
    craftPost:
      "ตัดต่อคุมจังหวะภาพรับกับพลังเสียงดนตรีจริง ออกแบบเสียงบรรยากาศฝูงชนควบคู่กับการเกรดสีคอนทราสต์จัดที่ยังคงรายละเอียดของแสงเวทีและอารมณ์หน้างานอย่างครบถ้วน",
  },
  {
    slug: "khaoyai-country-club",
    n: "05",
    approach: "deep-narrative",
    title: "KHAO YAI COUNTRY CLUB",
    domain: "brc-kycgolf.com",
    niche: "Leisure & Landscape / Brand Direction",
    year: "2024",
    cover: workKhaoyai,
    gallery: [workKhaoyai, workKhaoyaiB, workKhaoyaiC],
    summary: "ทิศทางแบรนด์และงานภาพภูมิประเทศเขาใหญ่ ขยับภาพจำสู่ Leisure Golf โดยเคารพรากเดิมของสนาม",
    url: "https://brc-kycgolf.com",
    direction:
      "วางทิศทางแบรนด์และภาษาภาพใหม่ที่ผสานความสง่างามดั้งเดิมของสนามเข้ากับไลฟ์สไตล์การพักผ่อนกลางธรรมชาติเขาใหญ่ ให้ทุกฝ่ายภายในสนามและผู้เล่นรุ่นใหม่มองเห็นภาพเดียวกันโดยไม่ทิ้งคุณค่าเดิม",
    execution:
      "ลงพื้นที่ถ่ายทำตามช่วงเวลาแสงจริงของภูมิประเทศเขาใหญ่ ตั้งแต่แฟร์เวย์ยามเช้า คลับเฮาส์ ไปจนถึงบรรยากาศการพักผ่อนรอบสนาม เพื่อเก็บสเกลพื้นที่และแสงธรรมชาติจริงโดยไม่ปรุงแต่งเกินจริง",
    craftPost:
      "ตัดต่อด้วยจังหวะที่นิ่งและมีพื้นที่หายใจ เกรดสีให้คงความลึกของภูมิประเทศและเฉดเขียวธรรมชาติ พร้อมงานเสียงบรรยากาศพื้นที่จริงที่ขับอารมณ์ความสงบและสเกลของสนามให้ชัดเจน",
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);

export const getAdjacent = (slug: string) => {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? caseStudies[i - 1] : caseStudies[caseStudies.length - 1],
    next: i < caseStudies.length - 1 ? caseStudies[i + 1] : caseStudies[0],
  };
};
