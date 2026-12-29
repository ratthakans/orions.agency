import { defineConfig, type Plugin } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { imagetools } from "vite-imagetools";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { publishable } from "./src/lib/archive-language";
import { fetchRemoteArchive, rewriteSitemap, type RemotePost } from "./src/lib/archive-remote";

/** Slugs read from the data files as text: importing them here would pull in
 *  their `?as=picture` image imports before any plugin exists to resolve them. */
const slugsIn = (file: string) =>
  Array.from(readFileSync(new URL(file, import.meta.url), "utf8").matchAll(/^ {4}slug: "([a-z0-9-]+)",$/gm), (m) => m[1]);

const SITE_URL = "https://www.orions.agency";

/** Archive posts from the back office, read once per build. Unset or failing
 *  BLOG_API_URL → null, and the static pieces in src/data/archive.ts are built.
 *  Posts still in Thai are shown through their English piece, or left out. */
const remotePosts = publishable(await fetchRemoteArchive(process.env.BLOG_API_URL), slugsIn("./src/data/archive.ts"));

/** Serves the fetched posts to the app as `virtual:archive-remote`, and swaps
 *  the static pieces in the emitted sitemap.xml for them. */
const archiveRemote = (posts: RemotePost[] | null): Plugin => ({
  name: "orions:archive-remote",
  resolveId: (id) => (id === "virtual:archive-remote" ? "\0virtual:archive-remote" : undefined),
  load: (id) => (id === "\0virtual:archive-remote" ? `export default ${JSON.stringify(posts)};` : undefined),
  writeBundle(options) {
    const file = options.dir && join(options.dir, "sitemap.xml");
    if (!posts || !file || !existsSync(file)) return;
    const today = new Date().toISOString().slice(0, 10);
    writeFileSync(file, rewriteSitemap(readFileSync(file, "utf8"), SITE_URL, posts.map((p) => p.slug), today));
  },
});

const archiveSlugs = remotePosts ? remotePosts.map((p) => p.slug) : slugsIn("./src/data/archive.ts");

/** Every public URL, listed rather than only crawled: a page nothing links to
 *  (404, privacy) would otherwise be skipped silently. crawlLinks still runs,
 *  so a link to a page missing from this list is found too. */
const pages = [
  "/",
  "/work",
  "/services",
  "/about",
  "/archive",
  "/contact",
  "/privacy",
  "/404",
  ...slugsIn("./src/data/caseStudies.ts").map((slug) => `/work/${slug}`),
  ...archiveSlugs.map((slug) => `/archive/${slug}`),
].map((path) => ({ path }));

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: { overlay: false },
  },
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.app.json"] }),
    archiveRemote(remotePosts),
    // The whole site is static content, so every page is prerendered to HTML at
    // build time and served from the CDN — no server runs in production.
    // autoSubfolderIndex:false keeps the old file shape (about.html, 404.html),
    // which vercel.json's cleanUrls and the 404 fallback rely on.
    tanstackStart({
      pages,
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoSubfolderIndex: false,
        failOnError: true,
        // The page list above is complete. Auto-discovery would add the index
        // routes again as "/work/" and "/archive/" — duplicate files — and the
        // crawler must not render ?pkg= or #section variants of a page that
        // already exists: they would race to write the same file.
        autoStaticPathsDiscovery: false,
        filter: (page) => !/[?#]/.test(page.path),
      },
    }),
    viteReact(),
    // `?as=picture` → AVIF/WebP/JPEG <picture> variants. Untagged image imports
    // pass through untouched. In dev (`serve`) we emit the ORIGINAL format only
    // (no avif/webp encoding) so the dev server stays fast — sharp would
    // otherwise re-encode every image on first request (avif is very slow).
    // The full set is generated only in the production build.
    imagetools({
      defaultDirectives: (url) => {
        if (url.searchParams.get("as") !== "picture") return new URLSearchParams();
        return command === "build"
          ? new URLSearchParams({ format: "avif;webp;jpg", as: "picture" })
          : new URLSearchParams({ as: "picture" });
      },
    }),
    // Recompress remaining bundled images at build time (sharp/mozjpeg). Source
    // files untouched; only the emitted dist assets are optimised.
    ViteImageOptimizer({
      jpg: { quality: 72 },
      jpeg: { quality: 72 },
      png: { quality: 80 },
    }),
  ],
  build: {
    target: "esnext",
    minify: "esbuild",
  },
}));
