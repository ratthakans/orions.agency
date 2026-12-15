/** Archive posts written in the ORIONS back office, fetched once at build time.
 *
 *  vite.config.ts calls fetchRemoteArchive(process.env.BLOG_API_URL) and serves
 *  the result to the app as the `virtual:archive-remote` module. Any failure —
 *  no URL, network error, bad status, a response that does not match the
 *  contract — returns null, and src/data/archive.ts falls back to the twelve
 *  static pieces, so the build never breaks on the back office.
 *
 *  Contract: GET → { posts: [{ slug, n, theme, title, dek, imageUrl, credit,
 *  source, focus, body: string[] }] }, published posts only. A body paragraph
 *  that starts with "> " renders as a pull line. */

import { z } from "zod";

export const ARCHIVE_THEMES = ["Point of View", "Brand Idea", "Method", "Signature Approaches"] as const;

const httpUrl = (protocols: RegExp) =>
  z.string().refine((value) => {
    try {
      return protocols.test(new URL(value).protocol);
    } catch {
      return false;
    }
  }, "must be an absolute URL");

const remotePost = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase-and-hyphens slug"),
  n: z.string().regex(/^\d{2,}$/, "two or more digits"),
  theme: z.enum(ARCHIVE_THEMES),
  title: z.string().trim().min(1),
  dek: z.string().trim().min(1),
  imageUrl: httpUrl(/^https:$/),
  credit: z.string().default(""),
  // Empty means no link: the credit renders as plain text.
  source: z.union([z.literal(""), httpUrl(/^https?:$/)]).default(""),
  // Lands in style.objectPosition: keywords, lengths and percentages only.
  focus: z
    .string()
    .default("center")
    .transform((value) => (/^[a-z0-9 .%-]{1,40}$/i.test(value.trim()) ? value.trim() : "center")),
  body: z.array(z.string()).min(1),
});

export type RemotePost = z.infer<typeof remotePost>;

const response = z.object({ posts: z.array(remotePost) });

type Options = {
  fetch?: typeof fetch;
  timeoutMs?: number;
  log?: (message: string) => void;
};

/** Published posts sorted by n, or null when the static archive should be used. */
export const fetchRemoteArchive = async (url: string | undefined, options: Options = {}): Promise<RemotePost[] | null> => {
  const { fetch: fetchImpl = globalThis.fetch, timeoutMs = 15_000, log = (m) => console.warn(m) } = options;
  if (!url) return null;
  const fallback = (reason: string) => {
    log(`[archive] ${reason} — building the static archive instead.`);
    return null;
  };

  let json: unknown;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error(`no answer in ${timeoutMs} ms`)), timeoutMs);
  try {
    const res = await fetchImpl(url, { headers: { accept: "application/json" }, signal: controller.signal });
    if (!res.ok) return fallback(`BLOG_API_URL answered ${res.status}`);
    json = await res.json();
  } catch (error) {
    return fallback(`BLOG_API_URL could not be read (${error instanceof Error ? error.message : String(error)})`);
  } finally {
    clearTimeout(timer);
  }

  const parsed = response.safeParse(json);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return fallback(`BLOG_API_URL sent posts that do not match the contract (${issue.path.join(".")}: ${issue.message})`);
  }

  const posts = parsed.data.posts;
  if (posts.length === 0) return fallback("BLOG_API_URL has no published posts");
  const slugs = new Set(posts.map((p) => p.slug));
  if (slugs.size !== posts.length) return fallback("BLOG_API_URL sent two posts with the same slug");

  log(`[archive] ${posts.length} posts from the back office.`);
  return [...posts].sort((a, b) => Number(a.n) - Number(b.n));
};

/** The <url> entries for the Archive pieces, in the shape public/sitemap.xml uses. */
export const sitemapEntries = (siteUrl: string, slugs: string[], lastmod: string) =>
  slugs
    .map(
      (slug) =>
        `  <url>\n    <loc>${siteUrl}/archive/${slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>\n`,
    )
    .join("");

/** public/sitemap.xml lists the static pieces; swap them for the fetched ones. */
export const rewriteSitemap = (xml: string, siteUrl: string, slugs: string[], lastmod: string) => {
  const piece = new RegExp(`  <url>\\s*<loc>${siteUrl.replace(/[.]/g, "\\.")}/archive/[^<]+</loc>[\\s\\S]*?</url>\\n`, "g");
  const index = new RegExp(`(  <url>\\s*<loc>${siteUrl.replace(/[.]/g, "\\.")}/archive</loc>[\\s\\S]*?</url>\\n)`);
  return xml.replace(piece, "").replace(index, `$1${sitemapEntries(siteUrl, slugs, lastmod)}`);
};
