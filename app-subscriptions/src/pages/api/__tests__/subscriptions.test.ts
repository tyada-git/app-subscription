import { describe, it, expect, vi } from "vitest";
import { createMocks } from "node-mocks-http";
import handler from "../subscriptions/index";

describe("/api/subscriptions", () => {
  it("should return subscriptions data for GET request", async () => {
    const { req, res } = createMocks({
      method: "GET",
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);

    const data = JSON.parse(res._getData());
    expect(Array.isArray(data)).toBe(true);
    expect(data).toHaveLength(3);

    // Check first subscription structure
    const firstSub = data[0];
    expect(firstSub).toHaveProperty("id");
    expect(firstSub).toHaveProperty("referenceId");
    expect(firstSub).toHaveProperty("state");
    expect(firstSub).toHaveProperty("product");
    expect(firstSub.product).toHaveProperty("rentalPlans");
    expect(Array.isArray(firstSub.product.rentalPlans)).toBe(true);
  });

  it("should return 405 for non-GET requests", async () => {
    const { req, res } = createMocks({
      method: "POST",
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(405);
    expect(res._getData()).toBe("Method Not Allowed");
    expect(res.getHeader("Allow")).toBe("GET");
  });

  it("should return 405 for PUT requests", async () => {
    const { req, res } = createMocks({
      method: "PUT",
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(405);
  });

  it("should return 405 for DELETE requests", async () => {
    const { req, res } = createMocks({
      method: "DELETE",
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(405);
  });

  it("should return subscriptions with correct data structure", async () => {
    const { req, res } = createMocks({
      method: "GET",
    });

    await handler(req, res);

    const data = JSON.parse(res._getData());

    // Verify each subscription has required fields
    data.forEach((subscription: any) => {
      expect(subscription).toHaveProperty("id");
      expect(subscription).toHaveProperty("referenceId");
      expect(subscription).toHaveProperty("createdAt");
      expect(subscription).toHaveProperty("updatedAt");
      expect(subscription).toHaveProperty("activatedAt");
      expect(subscription).toHaveProperty("activeUntil");
      expect(subscription).toHaveProperty("rentalPeriod");
      expect(subscription).toHaveProperty("monthlyPrice");
      expect(subscription).toHaveProperty("state");
      expect(subscription).toHaveProperty("productId");
      expect(subscription).toHaveProperty("product");

      // Verify product structure
      expect(subscription.product).toHaveProperty("id");
      expect(subscription.product).toHaveProperty("slug");
      expect(subscription.product).toHaveProperty("title");
      expect(subscription.product).toHaveProperty("coreAttribute");
      expect(subscription.product).toHaveProperty("image");
      expect(subscription.product).toHaveProperty("rentalPlans");

      // Verify rental plans structure
      expect(Array.isArray(subscription.product.rentalPlans)).toBe(true);
      subscription.product.rentalPlans.forEach((plan: any) => {
        expect(plan).toHaveProperty("id");
        expect(plan).toHaveProperty("period");
        expect(plan).toHaveProperty("price");
        expect(plan).toHaveProperty("productId");
      });
    });
  });

  it("should return different subscription states", async () => {
    const { req, res } = createMocks({
      method: "GET",
    });

    await handler(req, res);

    const data = JSON.parse(res._getData());
    const states = data.map((sub: any) => sub.state);

    expect(states).toContain("ACTIVE");
    expect(states).toContain("TERMINATED");
    expect(states).toContain("FULFILLING");
  });
});
