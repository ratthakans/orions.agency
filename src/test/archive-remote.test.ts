import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { fetchRemoteArchive, rewriteSitemap } from "@/lib/archive-remote";
import { publishable } from "@/lib/archive-language";
import type { RemotePost } from "@/lib/archive-remote";
import { archive } from "@/data/archive";

const URL_ = "https://office.example/admin/api/public/posts";

const post = (over: Record<string, unknown> = {}) => ({
  slug: "a-new-piece",
  n: "13",
  theme: "Method",
  title: "A new piece.",
  dek: "คำโปรย",
  imageUrl: "https://abc.public.blob.vercel-storage.com/cover.jpg",
  credit: "Photo by Someone on Pexels",
  source: "https://www.pexels.com/photo/1/",
  focus: "center 30%",
  body: ["ย่อหน้าแรก", "> A pull line."],
  ...over,
});

/** A mocked endpoint: answers with `body` as JSON, or with `status`. */
const endpoint = (body: unknown, status = 200) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } })) as unknown as typeof fetch;

const read = (body: unknown, status = 200) => {
  const log = vi.fn();
  return { log, result: fetchRemoteArchive(URL_, { fetch: endpoint(body, status), log }) };
};

describe("archive from the back office", () => {
  it("builds the static archive when BLOG_API_URL is unset", async () => {
    const fetchImpl = vi.fn() as unknown as typeof fetch;
    expect(await fetchRemoteArchive(undefined, { fetch: fetchImpl })).toBeNull();
    expect(await fetchRemoteArchive("", { fetch: fetchImpl })).toBeNull();
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(archive).toHaveLength(12);
  });

  it("reads published posts and sorts them by n", async () => {
    const { result } = read({ posts: [post({ slug: "second", n: "14" }), post({ slug: "first", n: "02" })] });
    const posts = await result;
    expect(posts?.map((p) => p.slug)).toEqual(["first", "second"]);
    expect(posts?.[0]).toMatchObject({ theme: "Method", focus: "center 30%", body: ["ย่อหน้าแรก", "> A pull line."] });
  });

  it("fills optional fields and neutralises an unsafe focus", async () => {
    const { credit, source, focus, ...bare } = post();
    const posts = await read({ posts: [bare, post({ slug: "b", n: "14", focus: "center; background:url(x)" })] }).result;
    expect(posts?.[0]).toMatchObject({ credit: "", source: "", focus: "center" });
    expect(posts?.[1].focus).toBe("center");
  });

  it.each([
    ["an HTTP error", { posts: [post()] }, 500],
    ["a body without posts", { items: [] }, 200],
    ["no published posts", { posts: [] }, 200],
    ["an unknown theme", { posts: [post({ theme: "News" })] }, 200],
    ["a cover that is not https", { posts: [post({ imageUrl: "http://x.test/a.jpg" })] }, 200],
    ["a source that is not a web link", { posts: [post({ source: "javascript:alert(1)" })] }, 200],
    ["a malformed slug", { posts: [post({ slug: "Not A Slug" })] }, 200],
    ["a duplicate slug", { posts: [post(), post({ n: "14" })] }, 200],
    ["an empty body", { posts: [post({ body: [] })] }, 200],
  ])("falls back to the static archive on %s", async (_, body, status) => {
    const { result, log } = read(body, status);
    expect(await result).toBeNull();
    expect(log).toHaveBeenCalledWith(expect.stringContaining("static archive"));
  });

  it("falls back when the endpoint cannot be reached", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError("fetch failed");
    }) as unknown as typeof fetch;
    const log = vi.fn();
    expect(await fetchRemoteArchive(URL_, { fetch: fetchImpl, log })).toBeNull();
    expect(log).toHaveBeenCalledWith(expect.stringContaining("fetch failed"));
  });

  it("swaps the static pieces in sitemap.xml for the fetched ones", () => {
    const xml = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    const next = rewriteSitemap(xml, "https://www.orions.agency", ["a-new-piece", "another"], "2026-12-14");
    const locs = Array.from(next.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
    expect(locs.filter((l) => l.includes("/archive/"))).toEqual([
      "https://www.orions.agency/archive/a-new-piece",
      "https://www.orions.agency/archive/another",
    ]);
    expect(locs).toContain("https://www.orions.agency/archive");
    expect(locs.filter((l) => !l.includes("/archive/"))).toEqual(
      Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]).filter((l) => !l.includes("/archive/")),
    );
    expect(next.trim().endsWith("</urlset>")).toBe(true);
  });
});

describe("English-only archive", () => {
  const thai = { ...post({ slug: "behavior-is-the-brand" }), title: "หัวข้อ" } as RemotePost;
  it("keeps English posts, and Thai ones that have an English piece", () => {
    const english = { ...post({ slug: "new-note" }), dek: "A dek", body: ["A paragraph."] } as RemotePost;
    const untranslated = { ...post({ slug: "thai-only" }), title: "หัวข้อ" } as RemotePost;
    expect(publishable([english, thai, untranslated], ["behavior-is-the-brand"])?.map((p) => p.slug)).toEqual(["new-note", "behavior-is-the-brand"]);
  });
  it("falls back to the static archive when nothing is left", () => {
    expect(publishable([thai], [])).toBeNull();
    expect(publishable(null, ["behavior-is-the-brand"])).toBeNull();
  });
});
