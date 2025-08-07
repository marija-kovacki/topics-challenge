import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    globals: true,
    css: true,
    coverage: {
      reporter: ["text", "lcov"],
      reportsDirectory: "./coverage",
    },
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
});
