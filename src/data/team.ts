// The people who lead the work. Read by /about.

import founderPortrait from "@/assets/team/founder-portrait.jpg?as=picture";
import directorPortrait from "@/assets/team/director-niti.jpg?as=picture";
import creativePortrait from "@/assets/team/creative-rommy.jpg?as=picture";
import audiQ8 from "@/assets/credits/audi-q8.jpg?as=picture";
import zolza from "@/assets/credits/zolza.jpg?as=picture";
import koetKaeChepTo from "@/assets/credits/koet-kae-chep-to.jpg?as=picture";
import theLastNote from "@/assets/credits/the-last-note.jpg?as=picture";
import type { PictureData } from "@/components/Picture";

export type Credit = {
  title: string;
  /** Client or broadcaster, shown as a mono meta line. */
  client: string;
  /** What the piece is, in a few words. */
  line: string;
  image: PictureData;
  url: string;
};

export type Person = {
  name: string;
  role: string;
  portrait: PictureData;
  /** A short bio in Thai — what they bring, not a list of adjectives. */
  bio?: string;
  credits?: Credit[];
  /** Where to see more of their work. */
  more?: { label: string; url: string };
};

export const founder: Person = {
  name: "Ratthakans",
  role: "Founder & Creative Director",
  portrait: founderPortrait,
  bio: "Leads every ORIONS project, from the brief, the story and the script to the direction of the image. Has worked for brands including Audi Thailand and ZOLZA.",
  credits: [
    {
      title: "Audi Q8 TFSI e edition one",
      client: "Audi Thailand",
      line: "Brand film — sport and luxury on a grand scale",
      image: audiQ8,
      url: "https://www.youtube.com/watch?v=_aEZ3MWhjV4",
    },
    {
      title: "ZOLZA — Reset Fresh Life",
      client: "ZOLZA",
      line: "Short films & website for a sparkling cider vinegar",
      image: zolza,
      url: "https://www.zolzadrink.com",
    },
  ],
  more: { label: "See all work", url: "/work" },
};

export const director: Person = {
  name: "Niti Paladkong",
  role: "Director",
  portrait: directorPortrait,
  bio: "Director of the Thai PBS series “The Summer We Met” and “Finding the Last Note”, and founder of Fin-land Studio. Tells stories of life, relationships and family through layered characters and emotion an audience can recognise.",
  credits: [
    {
      title: "The Summer We Met",
      client: "Thai PBS · 2025",
      line: "Friendship and openness between two generations",
      image: koetKaeChepTo,
      url: "https://www.thaipbs.or.th/program/TheSummerWeMet",
    },
    {
      title: "Finding the Last Note",
      client: "Thai PBS · 2026",
      line: "A family that music once held together, and once pulled apart",
      image: theLastNote,
      url: "https://www.thaipbs.or.th/program/TheLastNote",
    },
  ],
  more: { label: "krafx.com", url: "https://krafx.com" },
};

export const creative: Person = {
  name: "Rommy",
  role: "Creative · Content Strategy",
  portrait: creativePortrait,
  bio: "Turns a brief into a content strategy that performs. Uses data to read how an audience behaves, then plans who to speak to, what to say and in which format, so every piece is right before the shoot rather than fixed after release.",
};
