import workHongmove from "@/assets/hongmove.jpg?as=picture";
import workKhaoyai from "@/assets/golf-hero.jpg?as=picture";
import workKhaoyaiB from "@/assets/golf-clubhouse.jpg?as=picture";
import workKhaoyaiC from "@/assets/golf-lifestyle.jpg?as=picture";
import workRtaf from "@/assets/rtaf.jpg?as=picture";
import workDemocrat from "@/assets/democrat.jpg?as=picture";
import workHeavy from "@/assets/heavy-organizer.jpg?as=picture";
import workHeavyB from "@/assets/concert-crowd.jpg?as=picture";
import workHeavyC from "@/assets/concert-backstage.jpg?as=picture";
import workGcoo from "@/assets/gcoo.jpg?as=picture";
import workMyHotel from "@/assets/work-myhotel.jpg?as=picture";
import workPalawat from "@/assets/work-palawat.jpg?as=picture";
import type { PictureData } from "@/components/Picture";


export type CaseStudy = {
  slug: string;
  n: string;
  title: string;
  /** Public domain / handle shown as a meta line */
  domain: string;
  /** Category label */
  niche: string;
  year: string;
  cover: PictureData;
  gallery: PictureData[];
  /** One-line essence of the engagement */
  summary: string;
  /**
   * §33 patient file. The format is fixed; the weight is not — each case
   * leads with whichever field is the hero. These two turn /work from a
   * portfolio into a record of diagnoses:
   *   symptom — what the client walked in asking for
   *   verdict — what the real problem turned out to be
   */
  symptom: string;
  verdict: string;
  /**
   * The verdict compressed to a single card-length line. Cards lead with this
   * rather than `summary` — a scope line ("localize + payment gateway") is
   * supplier language; the verdict is the consultancy talking.
   */
  verdictShort: string;
  /** Short challenge line (deck "Challenge") */
  challenge: string;
  /** Live site URL — "" if none (card shows no external link) */
  url: string;
  /** The constraint — the hardest part of the brief */
  constraint: string;
  /** What we did */
  whatWeDid: string;
  /** What we refused to do — the thing the client wanted that we cut */
  whatWeKilled: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "democrat-party",
    n: "01",
    title: "Democrat Party",
    domain: "democrat.or.th",
    niche: "Politics",
    year: "2023",
    cover: workDemocrat,
    gallery: [workDemocrat], // real cover only — gallery hidden until real frames exist
    summary: "Creative politics through activities, not electioneering",
    symptom: "A communication campaign to bring younger people back to the party.",
    verdict: "They came asking for a louder voice, when election law already pressed on every sentence. Inside a frame like that, the only way out is to be sharper, not to say more.",
    verdictShort: "When every sentence is constrained, be sharper, not louder.",
    challenge: "Political resistance / election law",
    url: "https://democrat.or.th",
    constraint: "Creative politics through activities, not electioneering. Under election law and political resistance, every sentence had limits, and every word had to be checked against them.",
    whatWeDid: "An activity concept, and content that stated a position without becoming electioneering. The message was refined until it was sharp enough to fit what the law allows, without losing its force.",
    whatWeKilled: "A slogan the team wanted that came close to outright electioneering. We cut it at the first brief: it was easier to remember, but it would have breached election law.",
  },
  {
    slug: "gcoo",
    n: "02",
    title: "GCOO",
    domain: "gcoo.io",
    niche: "Mobility",
    year: "2023",
    cover: workGcoo,
    gallery: [workGcoo], // real cover only — gallery hidden until real frames exist
    summary: "Opening the Thai market with localization and a payment gateway",
    symptom: "To bring the brand from its home market into Thailand with a campaign that had already worked.",
    verdict: "The problem was not translation but trust. Thai people had never used anything like it, and something moved over wholesale reads as not from here.",
    verdictShort: "Not a language problem. A trust problem.",
    challenge: "Regulation / securing places to park the vehicles",
    url: "https://gcoo.io",
    constraint: "Opening the Thai market with localization and a payment gateway, under regulation and real negotiations for parking space, in a market that had not yet learned to trust something like this.",
    whatWeDid: "A localized brand, market-launch content and communication to win location partners. A foreign brand's story, refined until it felt like it belonged here.",
    whatWeKilled: "The launch campaign the parent company had used in other markets. We cut it because people here do not trust something that looks moved over wholesale.",
  },
  {
    slug: "my-hotel",
    n: "03",
    title: "My Hotel",
    domain: "pzentsmart.com",
    niche: "Hospitality / OTA",
    year: "2024",
    cover: workMyHotel,
    gallery: [workMyHotel],
    summary: "Positioned as Thailand's first smart hotel OTA",
    symptom: "A website and launch content for a new hotel booking platform.",
    verdict: "The platform had nothing to sell yet, because no hotel trusted it enough to hand over rooms. The real work was on the supply side, not with the guests.",
    verdictShort: "The real work was with the hotels, not the guests.",
    challenge: "Earning the trust of hotel operators",
    url: "https://pzentsmart.com",
    constraint: "Positioned as Thailand's first smart hotel OTA. Something new that had to earn the trust of operators before there were deals, or anything to sell.",
    whatWeDid: "Brand positioning, launch content and communication to win hotel partners. Credibility for a new platform from its first day.",
    whatWeKilled: "Leading with technology features. We cut it because hotels did not want to know how clever the system was. They wanted to know whether they could trust it.",
  },
  {
    slug: "hongmove",
    n: "04",
    title: "HONG MOVE",
    domain: "hongmove.co.th",
    niche: "Airport Mobility",
    year: "2025",
    cover: workHongmove,
    gallery: [workHongmove], // real cover only — gallery hidden until real frames exist
    summary: "Launching a VIP EV taxi at AOT airports",
    symptom: "Publicity for the launch of a VIP EV taxi service at the airport.",
    verdict: "In an airport, a message has a few seconds and has to cross four languages at once. What needed designing was the speed of understanding, not the amount of media.",
    verdictShort: "Design the speed of understanding, not the amount of media.",
    challenge: "Several languages: Malay, Chinese, Arabic, Hindi",
    url: "https://hongmove.co.th",
    constraint: "Launching a VIP EV taxi at AOT airports. Passengers spoke many languages, in a place where everyone has to understand within seconds.",
    whatWeDid: "Communication and content in four languages (Malay, Chinese, Arabic, Hindi) for the airport. The message was refined until it was short, sharp and able to cross a language barrier.",
    whatWeKilled: "A mascot and jokes the team proposed to make the publicity feel friendly. We cut them because an airport calls for credibility more than charm.",
  },
  {
    slug: "heavy-organizer",
    n: "05",
    title: "HEAVY ORGANIZER",
    domain: "heavyorganizer.com",
    niche: "Music Festival",
    year: "2024",
    cover: workHeavy,
    gallery: [workHeavy, workHeavyB, workHeavyC],
    summary: "A green, low-carbon music festival that needed its audience to take part",
    symptom: "To let festival-goers know this was a green, low-carbon event.",
    verdict: "Sustainability told as a lecture swallows all the fun of a festival. People cooperate when they feel ownership, not when they are told to.",
    verdictShort: "People cooperate when they feel ownership, not when they are lectured.",
    challenge: "Building awareness and participation among festival-goers",
    url: "https://heavyorganizer.com",
    constraint: "A green, low-carbon music festival. It had to build awareness and participation without letting sustainability become the dull part that hides the fun.",
    whatWeDid: "Sustainability told as part of the fun, with activity that invited people in. They joined because it felt like theirs, not because they were told to.",
    whatWeKilled: "Lecturing environmental signs the event team wanted across the site. We cut them because they made people feel taught, not invited.",
  },
  {
    slug: "khaoyai-country-club",
    n: "06",
    title: "Khao Yai Country Club",
    domain: "brc-kycgolf.com",
    niche: "Leisure Golf",
    year: "2024",
    cover: workKhaoyai,
    gallery: [workKhaoyai, workKhaoyaiB, workKhaoyaiC],
    summary: "Moving toward leisure golf without losing the original image",
    symptom: "To rebrand the course so it felt new and reached more lifestyle customers.",
    verdict: "Image was not the first hurdle. As long as each side of the club held a different positioning, whatever it communicated would contradict itself.",
    verdictShort: "While each side holds its own positioning, every message contradicts the next.",
    challenge: "Politics inside the club / divided management",
    url: "https://brc-kycgolf.com",
    constraint: "Moving toward leisure golf without losing the original image, amid club politics and divided management. Every side had to agree before anything could be communicated.",
    whatWeDid: "A new positioning every side accepted before anything went out. Then the old perception was shifted one step at a time, without losing those who loved what was there.",
    whatWeKilled: "A campaign that leaned toward one group of members, as part of the board wanted. We cut it because it would have deepened the divisions already there.",
  },
  {
    slug: "royal-thai-air-force",
    n: "07",
    title: "Royal Thai Air Force",
    domain: "rtaf.mi.th",
    niche: "Government",
    year: "2024",
    cover: workRtaf,
    gallery: [workRtaf], // real cover only — gallery hidden until real frames exist
    summary: "Accurate, engaging information in a tense situation",
    symptom: "Content that could answer fake news quickly and firmly.",
    verdict: "The problem was not the speed of the answer. The harder you answer, the further fake news travels. It needed a system that could speak in time, within what could be disclosed, without adding weight to what was untrue.",
    verdictShort: "The harder you answer, the further fake news travels.",
    challenge: "Fake news / official confidentiality",
    url: "https://rtaf.mi.th",
    constraint: "Accurate, engaging information in a tense situation, amid fake news and official confidentiality. It had to be both disclosable and fast enough to keep up.",
    whatWeDid: "Verifiable content, and guidance for answering false news in real time within what could be disclosed. A system for speaking in time without crossing a security line.",
    whatWeKilled: "The aggressive rebuttals the internal communications team wanted. We cut them because the harder you answer, the more interesting and believable the untrue thing becomes.",
  },
  {
    slug: "palawat-party",
    n: "08",
    title: "Movement Party",
    domain: "",
    niche: "Politics",
    year: "2023",
    cover: workPalawat,
    gallery: [workPalawat],
    summary: "A new party presenting its political view in limited time",
    symptom: "To make a new party known as fast as possible in the time available.",
    verdict: "Limited time makes every new party want to be loud first. But a party that gets loud by pointing at others is remembered as the one that attacks, not the one with a position.",
    verdictShort: "The question is not whether people know you, but as what.",
    challenge: "No existing base / election law",
    url: "",
    constraint: "A new party presenting its political view in limited time. It had no existing base, and everything it said fell under election law.",
    whatWeDid: "A clear position and core message in a short time, with content to introduce the party. The story was refined so people could remember it quickly, within the law.",
    whatWeKilled: "Comparing itself directly with the big parties to win attention. We cut it because a new party that wins by pointing at others tends to be remembered for attacking, not for its position.",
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
