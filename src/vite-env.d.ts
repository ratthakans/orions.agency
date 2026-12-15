/// <reference types="vite/client" />

// vite-imagetools — `?as=picture` imports resolve to a <picture> descriptor.
declare module "*?as=picture" {
  const value: {
    img: { src: string; w: number; h: number };
    sources: Record<string, string>;
  };
  export default value;
}

// Archive posts fetched from the back office at build time (vite.config.ts);
// null when BLOG_API_URL is unset or unreadable.
declare module "virtual:archive-remote" {
  const posts: import("@/lib/archive-remote").RemotePost[] | null;
  export default posts;
}
