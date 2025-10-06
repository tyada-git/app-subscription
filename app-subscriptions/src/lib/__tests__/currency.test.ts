import { describe, it, expect } from "vitest";
import FormatCurrency from "../currency";

describe("FormatCurrency", () => {
  it("should format currency correctly for positive amounts", () => {
    // Test with 11490 cents (€114.90)
    expect(FormatCurrency(11490)).toBe("€114.90");

    // Test with 15990 cents (€159.90)
    expect(FormatCurrency(15990)).toBe("€159.90");

    // Test with 100 cents (€1.00)
    expect(FormatCurrency(100)).toBe("€1.00");
  });

  it("should handle zero amount", () => {
    expect(FormatCurrency(0)).toBe("€0.00");
  });

  it("should handle decimal amounts correctly", () => {
    // Test with 1050 cents (€10.50)
    expect(FormatCurrency(1050)).toBe("€10.50");

    // Test with 99 cents (€0.99)
    expect(FormatCurrency(99)).toBe("€0.99");
  });

  it("should handle large amounts", () => {
    // Test with 1000000 cents (€10,000.00)
    expect(FormatCurrency(1000000)).toBe("€10,000.00");
  });

  it("should use EUR currency and en-GB locale formatting", () => {
    const result = FormatCurrency(12345);
    // Should include € symbol and proper decimal formatting
    expect(result).toMatch(/€\d+\.\d{2}/);
    expect(result).toBe("€123.45");
  });
});
