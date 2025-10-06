import { describe, it, expect } from "vitest";
import { createMocks } from "node-mocks-http";
import handler from "../subscriptions/[sid]";

describe("/api/subscriptions/[sid]", () => {
  it("should update subscription for PATCH request", async () => {
    const { req, res } = createMocks({
      method: "PATCH",
      query: {
        sid: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
      },
      body: {
        period: 6,
      },
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);

    const data = JSON.parse(res._getData());
    expect(data).toHaveProperty("id");
    expect(data).toHaveProperty("rentalPeriod");
    expect(data).toHaveProperty("monthlyPrice");
    expect(data).toHaveProperty("activeUntil");

    // Check that the mock data reflects the update
    expect(data.rentalPeriod).toBe(6);
    expect(data.monthlyPrice).toBe(8990);
  });

  it("should handle different subscription IDs", async () => {
    const testId = "test-subscription-id";
    const { req, res } = createMocks({
      method: "PATCH",
      query: {
        sid: testId,
      },
      body: {
        period: 12,
      },
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);

    // Should still return mock data regardless of ID (since it's mocked)
    const data = JSON.parse(res._getData());
    expect(data).toHaveProperty("id");
  });

  it("should handle different period values", async () => {
    const { req, res } = createMocks({
      method: "PATCH",
      query: {
        sid: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
      },
      body: {
        period: 12,
      },
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);

    const data = JSON.parse(res._getData());
    expect(data).toHaveProperty("rentalPeriod");
    expect(data).toHaveProperty("monthlyPrice");
  });

  it("should return subscription with product and rental plans", async () => {
    const { req, res } = createMocks({
      method: "PATCH",
      query: {
        sid: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
      },
      body: {
        period: 6,
      },
    });

    await handler(req, res);

    const data = JSON.parse(res._getData());

    // Verify complete subscription structure
    expect(data).toHaveProperty("product");
    expect(data.product).toHaveProperty("rentalPlans");
    expect(Array.isArray(data.product.rentalPlans)).toBe(true);

    // Verify rental plans structure
    data.product.rentalPlans.forEach((plan: any) => {
      expect(plan).toHaveProperty("id");
      expect(plan).toHaveProperty("period");
      expect(plan).toHaveProperty("price");
      expect(plan).toHaveProperty("productId");
    });
  });

  it("should handle missing query parameters", async () => {
    const { req, res } = createMocks({
      method: "PATCH",
      query: {}, // No sid parameter
      body: {
        period: 6,
      },
    });

    await handler(req, res);

    // Should still return 200 with mock data (current implementation doesn't validate)
    expect(res._getStatusCode()).toBe(200);
  });

  it("should handle missing body parameters", async () => {
    const { req, res } = createMocks({
      method: "PATCH",
      query: {
        sid: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
      },
      body: {}, // No period parameter
    });

    await handler(req, res);

    // Should still return 200 with mock data (current implementation doesn't validate)
    expect(res._getStatusCode()).toBe(200);
  });

  it("should return updated activeUntil date", async () => {
    const { req, res } = createMocks({
      method: "PATCH",
      query: {
        sid: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
      },
      body: {
        period: 6,
      },
    });

    await handler(req, res);

    const data = JSON.parse(res._getData());

    // Check that activeUntil is updated (mock data shows November date)
    expect(data.activeUntil).toBe("2023-11-02T19:32:49.681Z");
    expect(new Date(data.activeUntil)).toBeInstanceOf(Date);
  });
});
