import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["_test_/**/*.test.ts", "_test_/**/*.test.tsx"],
  },
});
