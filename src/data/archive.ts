/** The Archive — twelve short pieces, three per layer of the blueprint, each
 *  with a Pexels photograph chosen for what it says.
 *
 *  Voice: observational, precise, human, unexpected. No buzzwords. Any client
 *  named here is quoted only from what src/data/caseStudies.ts already records;
 *  nothing about a client is added in an essay that the case file does not say.
 *
 *  Pieces are numbered, not dated: they are published together, and a
 *  backdated byline would claim a history the archive does not have.
 *
 *  Body format: one string per paragraph. A paragraph that starts with "> "
 *  renders as a pull line. */

import type { PictureData } from "@/components/Picture";
import remotePosts from "virtual:archive-remote";
import { isThai, type RemotePost } from "@/lib/archive-language";
import photo01 from "@/assets/archive/01.jpg?as=picture";
import photo02 from "@/assets/archive/02.jpg?as=picture";
import photo03 from "@/assets/archive/03.jpg?as=picture";
import photo04 from "@/assets/archive/04.jpg?as=picture";
import photo05 from "@/assets/archive/05.jpg?as=picture";
import photo06 from "@/assets/archive/06.jpg?as=picture";
import photo07 from "@/assets/archive/07.jpg?as=picture";
import photo08 from "@/assets/archive/08.jpg?as=picture";
import photo09 from "@/assets/archive/09.jpg?as=picture";
import photo10 from "@/assets/archive/10.jpg?as=picture";
import photo11 from "@/assets/archive/11.jpg?as=picture";
import photo12 from "@/assets/archive/12.jpg?as=picture";

type ArchiveTheme = "Point of View" | "Brand Idea" | "Method" | "Signature Approaches";

type ArchivePiece = {
  slug: string;
  n: string;
  theme: ArchiveTheme;
  title: string;
  dek: string;
  /** Static pieces: a Pexels photograph (free to use under the Pexels
   *  licence), saved in src/assets/archive and credited to its photographer
   *  with a link back. Back-office posts: the public URL of their cover. */
  image: PictureData | string;
  credit: string;
  /** Empty for a back-office post with no link: the credit renders as text. */
  source: string;
  /** object-position for the 3:2 and 4:3 crops */
  focus: string;
  body: string[];
};

/** The twelve pieces the site shipped with — the archive whenever the back
 *  office is not configured or cannot be read at build time. */
const staticArchive: ArchivePiece[] = [
  {
    slug: "more-isnt-the-answer",
    n: "01",
    theme: "Point of View",
    title: "More isn't the answer.",
    dek: "Why the brands that say the most are often remembered the least",
    image: photo01,
    credit: "Photo by Kyle Miller on Pexels",
    source: "https://www.pexels.com/photo/18335917/",
    focus: "center",
    body: [
      "Think of three brands you genuinely remember, then ask yourself why. Almost nobody answers: because they posted every day.",
      "Frequency used to be an advantage, when space was scarce and speaking was expensive. Today every brand can produce content almost without limit. When everyone can speak equally, speaking more does not get you heard more. It only blends your voice into the noise faster.",
      "The trouble with more is that it never says what matters. Every piece carries the same weight and every message competes with the next. The audience is left to do the choosing, and most choose to remember nothing.",
      "> More = Better is an easy equation, because it is easy to measure.",
      "Posts, reach and campaigns can all be counted. What a brand actually needs is to be understood, which is far harder to count. And because it is hard to count, it is forgotten in meetings more often than it should be.",
      "In our political work, the law pressed on every sentence until there was visibly less we could say. The way out was not to find room to say as much as before. It was to make the remaining sentences sharp enough to do the work of the missing ones. That constraint taught us something that holds for every brand.",
      "We are not saying a brand should be silent. But everything it says should have a reason to exist. If you remove a piece and nobody feels the gap, it was not helping the story. It was filling space.",
      "> More isn't the answer. Better is.",
    ],
  },
  {
    slug: "the-cost-of-one-more-post",
    n: "02",
    theme: "Point of View",
    title: "The cost of one more post",
    dek: "Content without a reason quietly wears a brand away",
    image: photo02,
    credit: "Photo by Leon on Pexels",
    source: "https://www.pexels.com/photo/2341258/",
    focus: "center",
    body: [
      "No single post can ruin a brand. That is what makes it dangerous.",
      "Work made because the calendar says so has a cost that never appears on a quotation, and it is paid in instalments small enough that nobody notices.",
      "The first instalment is attention. Each time a brand talks about something unnecessary, people learn they do not need to listen. By the day there is something important to say, they have already scrolled past.",
      "The second is identity. Each piece is made by a different person, on a different day, in a different mood. Without a shared position to guide them, together they slowly draw a brand nobody meant to build.",
      "The third is the team. Time spent producing what is not needed is time not spent thinking about what is.",
      "> Before asking what to post, ask why post at all.",
      "The question does not slow the work down. It makes the content calendar shorter, and gives every piece left on it a job of its own.",
      "Nothing exists without intention. For us that is not a slogan. It is the test for what to cut.",
    ],
  },
  {
    slug: "refinement-is-not-polish",
    n: "03",
    theme: "Point of View",
    title: "Refinement is not polish.",
    dek: "The difference between making it beautiful and making it sharp",
    image: photo03,
    credit: "Photo by Tima Miroshnichenko on Pexels",
    source: "https://www.pexels.com/photo/6713852/",
    focus: "center",
    body: [
      "When people hear the word refine, they tend to picture the last step before delivery. Adjust the colour a little, smooth a few words, nudge the spacing into place.",
      "That is polish, and polish has value. But it works on the surface of a piece. Refining works on its core.",
      "Work that is well polished but never refined is beautiful and fluent, yet ask what it says and the answer comes back long and unsure. Refined work may not be the most beautiful on day one, but it can tell you in one sentence why it exists.",
      "To refine is to decide, again and again, what does not need to be there. Each time something is removed, what remains carries more weight.",
      "When we worked with HONG MOVE, a VIP EV taxi service at the airport, passengers did not share a language. We produced communication in four, but what truly had to be designed was not the amount of media. It was the speed of understanding. So the message was refined until it was short, sharp and able to cross a language barrier.",
      "Precision like this is invisible in the finished work. People only see that it is easy. Nobody sees the hundred options that were cut.",
      "> Refinement is not polish. It is precision.",
    ],
  },
  {
    slug: "a-story-is-what-people-understand",
    n: "04",
    theme: "Brand Idea",
    title: "A story is what people come to understand",
    dek: "A brand's story does not live in its tagline",
    image: photo04,
    credit: "Photo by Ketut Subiyanto on Pexels",
    source: "https://www.pexels.com/photo/5054673/",
    focus: "center",
    body: [
      "Most brands believe their story is what is written in the brand book: a paragraph revised ten times, a tagline that survived a vote.",
      "But the story people remember is not what a brand says. It is what they conclude for themselves after meeting the brand many times, in many places.",
      "It is how we come to know a person. Not from how they describe themselves, but from what they do repeatedly, how they answer when asked, and the feeling that stays after the conversation.",
      "So we look at a brand's story in four layers. Story is what it means. Behavior is how it acts. Aesthetic is what form it takes. Experience is how it is remembered.",
      "If one layer tells a different story from the rest, people will always believe the layer they can touch over the layer that was written down.",
      "> A story is not what a brand says. It is what people come to understand.",
      "Our work, then, does not end with writing the story well. It lies in making every layer lead people to the same understanding. A good story should not only be told. It should be experienced.",
    ],
  },
  {
    slug: "behavior-is-the-brand",
    n: "05",
    theme: "Brand Idea",
    title: "Behavior is the brand",
    dek: "What a brand does is louder than what it says",
    image: photo05,
    credit: "Photo by Kampus Production on Pexels",
    source: "https://www.pexels.com/photo/6684768/",
    focus: "center",
    body: [
      "The advertisement says the company cares about its customers. The hotline keeps them waiting twenty minutes. Which one do people believe?",
      "Behavior is the part of a brand that almost nobody designs on purpose. The returns policy, the tone of a reply to a comment, the speed of fixing a problem. These are usually decided by operations, not by the brand team. The audience does not separate the two. They only see that this is how the brand acts.",
      "HEAVY ORGANIZER wanted festival-goers to know that this was a green, low-carbon music festival. The most direct way was to tell them. What we saw was that people cooperate when they feel ownership, not when they are lectured. So sustainability had to become part of the fun, not a rule posted at the entrance.",
      "The story of that event did not live in any single message. It lived in what people did while they were there.",
      "> Identity should be embedded, not applied.",
      "Behavior does not have to be grand. Often it is a small detail repeated so consistently that people begin to predict how the brand will act in a situation they have never seen. That kind of predictability is what we call trust.",
    ],
  },
  {
    slug: "aesthetic-is-a-decision",
    n: "06",
    theme: "Brand Idea",
    title: "Aesthetic is a decision, not a style",
    dek: "Taste is choosing, not decorating",
    image: photo06,
    credit: "Photo by H&CO on Pexels",
    source: "https://www.pexels.com/photo/29939683/",
    focus: "center",
    body: [
      "Many projects begin with a set of reference images and one sentence: we want it like this.",
      "What those images contain is style, the result you can see. Aesthetic is the reason behind it. Why this colour, why this much empty space, why type of this weight.",
      "Style can be copied in a week. Aesthetic cannot, because it does not come from one decision. It comes from hundreds of them, all resting on the same reason.",
      "At a time when anyone can make a beautiful image in seconds, beauty is no longer rare. What is rare is beauty with a reason. The kind that, if you changed it, would cost the brand something real.",
      "The question we test with is this: if this became something else, what would the brand lose? If there is no answer, it is decoration, and decoration is the first thing to cut.",
      "> Aesthetic is what form a story takes.",
    ],
  },
  {
    slug: "see-what-others-overlook",
    n: "07",
    theme: "Method",
    title: "See what others overlook",
    dek: "The work begins before the brief arrives",
    image: photo07,
    credit: "Photo by Pixabay on Pexels",
    source: "https://www.pexels.com/photo/247781/",
    focus: "center",
    body: [
      "Most briefs arrive with the answer already inside. We want a campaign. We want a new website. We want a launch video.",
      "Observe is the first step in how we work. It is where we ask what the real problem is, before hurrying to solve the one we were sent.",
      "My Hotel came to us with a brief for a website and launch content for a hotel booking platform. But the platform had no rooms to sell, because no hotel yet trusted it enough to list any. The real work was on the side of the hotels, not the guests.",
      "GCOO wanted to bring a campaign that had worked in its home market to Thailand. It looked like a translation problem. What was actually missing was trust, in something Thai people had never used.",
      "In both cases, what others overlooked was not hidden. It was right in front of them, but everyone was too used to it to see it.",
      "> See what others overlook.",
      "Observation is not thicker research. It is agreeing to slow down a little at the start, so there is no need to go back and fix the ending.",
    ],
  },
  {
    slug: "a-different-reason-to-care",
    n: "08",
    theme: "Method",
    title: "Same product, a different reason to care",
    dek: "Sometimes the product is fine. It is the frame that has to change",
    image: photo08,
    credit: "Photo by Bob Jenkin on Pexels",
    source: "https://www.pexels.com/photo/39589737/",
    focus: "center",
    body: [
      "When sales stop moving, the first reaction is usually to fix the product. Change the packaging, add a feature, lower the price.",
      "Sometimes there is nothing wrong with the product. The problem is that we still look at it through the old frame, and that frame only means something to the same people as before.",
      "Khao Yai Country Club wanted a rebrand that felt new and reached more lifestyle customers. What we found, before getting to the image at all, was that as long as people inside the club held different positionings, anything it communicated would contradict itself. So the first job was to find a positioning every side could accept, then to shift the old perception one step at a time, without losing those who loved what was already there.",
      "To reframe is not to make something old look new as a trick. It is to find the context in which it already has meaning, for other people, at another time, for another reason.",
      "> Find another way forward.",
      "The aim is not only to find a new audience. It is to find a new reason for people to care.",
    ],
  },
  {
    slug: "turning-meaning-into-form",
    n: "09",
    theme: "Method",
    title: "Turning meaning into form",
    dek: "From meaning to image, word and experience",
    image: photo09,
    credit: "Photo by Greta Hoffman on Pexels",
    source: "https://www.pexels.com/photo/7858845/",
    focus: "center",
    body: [
      "Every project has a moment when everyone agrees with the idea, but nobody has actually seen it.",
      "Shape is the work of translating a meaning that is still abstract into something you can hold. Which word, what colour, what rhythm, whether the image should be quiet or loud.",
      "The common mistake is to jump from strategy to execution and skip this step. The result is work that is beautiful but does not say what the strategy intended, or a strategy that is correct but nobody wants to look at.",
      "Movement Party was a new party that had to launch in limited time. The first question everyone asked was how to become known as fast as possible. The more important one was: known as what? Once the position was clear, there was a standard for choosing the words, the images and the order of the message.",
      "Every decision about form should be able to say which meaning it serves. If it cannot, it is simply somebody's preference.",
      "> Turn meaning into form.",
    ],
  },
  {
    slug: "what-havent-we-seen-yet",
    n: "10",
    theme: "Signature Approaches",
    title: "What haven't we seen yet?",
    dek: "Creative Unlock: a new S-curve begins with what a brand already has",
    image: photo10,
    credit: "Photo by Buğra on Pexels",
    source: "https://www.pexels.com/photo/14350482/",
    focus: "center",
    body: [
      "When growth begins to slow, the first answer is usually to do more. More budget, more channels, more campaigns.",
      "Creative Unlock begins with a different question. What have we not seen yet, even though it has been in the brand's hands all along?",
      "A brand that has been around for a while usually has assets it has not used. Trust it has accumulated, a capability used at half strength, a cultural meaning nobody has picked up. Any of these could become a new product, a new service, a new audience or an entirely new category.",
      "What separates Creative Unlock from innovation for the sake of looking new is the reason. Every new S-curve has to answer why it must be this brand. If a competitor could do the same thing equally well, it is not the brand's growth. It is entering someone else's field.",
      "So it was never a single service. We take what the problem needs from strategy, creative and experience, and assemble it. Some problems start with positioning. Others start with what happens on site.",
      "> Creative Unlock = Possibility",
    ],
  },
  {
    slug: "embedded-not-applied",
    n: "11",
    theme: "Signature Approaches",
    title: "Identity should be embedded, not applied",
    dek: "Stories Embed: a real identity does not live in the logo",
    image: photo11,
    credit: "Photo by K on Pexels",
    source: "https://www.pexels.com/photo/3794748/",
    focus: "center",
    body: [
      "Many brands pass every point of their guidelines. The logo is in the right place, the colour has the right value, the type has the right weight. Yet lay every touchpoint side by side and they do not feel like the same brand.",
      "That is an applied identity. It is stuck on the outside, correct at every point, and absent within.",
      "An embedded identity lives in decisions. How the message reads when the system goes down. How staff speak when they have no answer. The pace of a website when someone is in a hurry. The logo cannot help at any of these points.",
      "The Royal Thai Air Force had to communicate in a tense situation, and wanted to answer fake news quickly and firmly. But the harder you answer, the further fake news travels. The real work was a system that let them speak in time without crossing a line. The identity of that communication was not in how the content looked. It was in how it answered.",
      "Stories Embed is for brands that already have a direction, but whose product, channels, communication and experience do not yet feel like one story. We bring strategy, narrative, identity, creative, digital, behavior and experience together until every touchpoint carries the same DNA.",
      "> Stories Embed = Coherence",
    ],
  },
  {
    slug: "one-story-many-expressions",
    n: "12",
    theme: "Signature Approaches",
    title: "One story. Many expressions.",
    dek: "Consistency does not mean everything has to match",
    image: photo12,
    credit: "Photo by Lars Mai on Pexels",
    source: "https://www.pexels.com/photo/5583574/",
    focus: "center",
    body: [
      "Brand consistency is often taken to mean making everything look alike. The same template, the same tone, the same closing line.",
      "But a person does not talk to friends the way they talk in a meeting, or text their mother the way they write a work email. We still know it is the same person. What stays constant is not the form. It is the point of view.",
      "Brands are no different. The sign outside the shop does not have to speak like a post. The app does not have to look like the launch event. Touchpoints do not have to match, but they have to see the world from the same place.",
      "Too much sameness has its own cost. It makes a brand rigid, and predictable in a dull way. Difference without a shared core breaks it into pieces. The hard part is in the middle: knowing what must hold and what deserves freedom.",
      "> One story. Many expressions.",
      "This is what we promise every brand we work with. First, we find what matters. Then, we make it matter everywhere.",
    ],
  },
];

/** Posts from the back office (see src/lib/archive-remote.ts) when the build
 *  could fetch them; otherwise the static pieces above. The site is in English
 *  only: a post still written in Thai shows the English piece with its slug,
 *  and one with no English piece never reaches this list (vite.config.ts). */
const fromBackOffice = ({ imageUrl, ...post }: RemotePost): ArchivePiece[] => {
  if (!isThai(post)) return [{ ...post, image: imageUrl }];
  const english = staticArchive.find((piece) => piece.slug === post.slug);
  return english ? [{ ...english, n: post.n }] : [];
};

export const archive: ArchivePiece[] = remotePosts ? remotePosts.flatMap(fromBackOffice) : staticArchive;

export const archiveThemes: ArchiveTheme[] = ["Point of View", "Brand Idea", "Method", "Signature Approaches"];

export const getPiece = (slug: string) => archive.find((p) => p.slug === slug);

export const getAdjacentPieces = (slug: string) => {
  const i = archive.findIndex((p) => p.slug === slug);
  return { prev: i > 0 ? archive[i - 1] : null, next: i < archive.length - 1 ? archive[i + 1] : null };
};
