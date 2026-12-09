import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, "packages/@deckjam/ui/**"],
    include: [
      "tooling/**/*.test.mjs",
      "{apps,modules,packages}/**/src/**/*.test.{ts,tsx}",
    ],
  },
});
