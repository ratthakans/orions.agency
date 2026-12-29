import type { RemotePost } from "./archive-remote";

export type { RemotePost };

const THAI = /[\u0E00-\u0E7F]/;

/** The site is published in English only. */
export const isThai = (post: Pick<RemotePost, "title" | "dek" | "body">) => THAI.test([post.title, post.dek, ...post.body].join(" "));

/** The back-office posts the site can show: those in English, and Thai ones
 *  whose slug has an English piece in src/data/archive.ts. Null — build the
 *  static archive — when nothing is left. */
export const publishable = (posts: RemotePost[] | null, englishSlugs: string[]): RemotePost[] | null => {
  const kept = posts?.filter((post) => !isThai(post) || englishSlugs.includes(post.slug)) ?? [];
  return kept.length > 0 ? kept : null;
};
