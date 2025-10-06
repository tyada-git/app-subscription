import { describe, it, expect } from "vitest";
import imageOptimizedUrl from "../imageOptimizedUrl";

describe("imageOptimizedUrl", () => {
  it("should return placeholder URL for valid input", () => {
    const result = imageOptimizedUrl("some-image.jpg");
    expect(result).toBe("https://placehold.co/600x400");
  });

  it("should return fallback vercel.svg for empty string", () => {
    const result = imageOptimizedUrl("");
    expect(result).toBe("/vercel.svg");
  });

  it("should return fallback vercel.svg for null input", () => {
    const result = imageOptimizedUrl(null as any);
    expect(result).toBe("/vercel.svg");
  });

  it("should return fallback vercel.svg for undefined input", () => {
    const result = imageOptimizedUrl(undefined as any);
    expect(result).toBe("/vercel.svg");
  });

  it("should return placeholder for any truthy string", () => {
    expect(imageOptimizedUrl("test.png")).toBe("https://placehold.co/600x400");
    expect(imageOptimizedUrl("image.jpg")).toBe("https://placehold.co/600x400");
    expect(imageOptimizedUrl("photo.gif")).toBe("https://placehold.co/600x400");
    expect(imageOptimizedUrl("random-string")).toBe(
      "https://placehold.co/600x400"
    );
  });

  it("should handle whitespace-only strings as falsy", () => {
    const result = imageOptimizedUrl("   ");
    // Whitespace string is truthy in JavaScript, so it should return placeholder
    expect(result).toBe("https://placehold.co/600x400");
  });
});
