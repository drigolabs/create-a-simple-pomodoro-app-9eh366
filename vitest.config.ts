import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    // Mirror tsconfig.json's `"~/*": ["./app/*"]` path mapping. The key here is
    // `"~"` (no glob) because Rollup/Vite's alias is prefix-replacement, not
    // glob-based. `~/foo` resolves to `./app/foo`. If you add more aliases,
    // use the same prefix shape (e.g., `"~lib"`, not `"~lib/*"`).
    alias: {
      "~": fileURLToPath(new URL("./app", import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["app/**/*.{test,spec}.{ts,tsx}"],
  },
});
