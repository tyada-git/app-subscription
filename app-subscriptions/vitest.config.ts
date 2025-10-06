import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    // Enable jsdom environment for React component testing
    environment: "jsdom",
    // Setup file to configure testing library
    setupFiles: ["./src/test/setup.ts"],
    // Include test files
    include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    // Exclude node_modules and build directories
    exclude: ["node_modules", ".next", "dist"],
    // Enable globals like describe, it, expect
    globals: true,
  },
  resolve: {
    alias: {
      // Set up path aliases for cleaner imports in tests
      "@": path.resolve(__dirname, "./src"),
      "@/components": path.resolve(__dirname, "./src/components"),
      "@/lib": path.resolve(__dirname, "./src/lib"),
      "@/pages": path.resolve(__dirname, "./src/pages"),
      "@/types": path.resolve(__dirname, "./src/types"),
    },
  },
});
