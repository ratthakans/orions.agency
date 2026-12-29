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
  belief: "We make documentaries and brand films, from script to final cut.",
  promise: { first: "First, we find the story.", then: "Then, we film it." },
  /** Range, said once and calmly. Never sold as hardship. */
  range: "In the studio or on location, we go where the story is.",
};

type Service = { slug: string; n: string; name: string; line: string; text: string; items: string[] };

export const services: Service[] = [
  {
    slug: "documentary",
    n: "01",
    name: "Documentary",
    line: "Real people, real places.",
    text: "Films about people, brands, organisations and places.",
    items: ["Research & Interviews", "Story & Script", "Directing", "Filming", "Edit & Final Cut"],
  },
  {
    slug: "brand-film",
    n: "02",
    name: "Brand Film",
    line: "One film, one story.",
    text: "Brand films and short films, each complete in itself.",
    items: ["Concept & Script", "Art Direction", "Directing", "Cinematography", "Edit & Final Cut"],
  },
  {
    slug: "production",
    n: "03",
    name: "Production",
    line: "You have the script. We shoot it.",
    text: "For agencies and teams that already know what they want to make.",
    items: ["Crew & Equipment", "Locations", "Music Video", "Live Events", "Post-production"],
  },
];

/** The working order of any film, in plain words. */
export const stages = [
  { name: "Script", text: "Talk to people, find the story, and write it down before anyone picks up a camera." },
  { name: "Shoot", text: "Direct and film, with the same creative director on every frame." },
  { name: "Cut", text: "Edit, sound and colour, through to the final cut." },
];
