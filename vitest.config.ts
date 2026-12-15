import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    // Tests build the static archive; src/test/archive-remote.test.ts covers the fetch.
    {
      name: "orions:archive-remote",
      resolveId: (id) => (id === "virtual:archive-remote" ? "\0virtual:archive-remote" : undefined),
      load: (id) => (id === "\0virtual:archive-remote" ? "export default null;" : undefined),
    },
  ],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
