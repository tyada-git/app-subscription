import { describe, it, expect } from "vitest";
import type { RentalPlan, Product, SubscriptionsData } from "../types";

describe("Type Definitions", () => {
  describe("RentalPlan", () => {
    it("should accept valid RentalPlan object", () => {
      const rentalPlan: RentalPlan = {
        id: "plan-123",
        period: 6,
        price: 9990,
        productId: "product-456",
      };

      expect(rentalPlan.id).toBe("plan-123");
      expect(rentalPlan.period).toBe(6);
      expect(rentalPlan.price).toBe(9990);
      expect(rentalPlan.productId).toBe("product-456");
    });

    it("should handle different period values", () => {
      const shortPlan: RentalPlan = {
        id: "short-plan",
        period: 1,
        price: 15990,
        productId: "product-1",
      };

      const longPlan: RentalPlan = {
        id: "long-plan",
        period: 12,
        price: 7490,
        productId: "product-1",
      };

      expect(shortPlan.period).toBe(1);
      expect(longPlan.period).toBe(12);
    });
  });

  describe("Product", () => {
    it("should accept valid Product object", () => {
      const product: Product = {
        id: "product-123",
        slug: "test-product-slug",
        title: "Test Product Title",
        coreAttribute: "Test core attributes",
        image: "test-image.jpg",
        rentalPlans: [
          {
            id: "plan-1",
            period: 3,
            price: 11490,
            productId: "product-123",
          },
        ],
      };

      expect(product.id).toBe("product-123");
      expect(product.slug).toBe("test-product-slug");
      expect(product.title).toBe("Test Product Title");
      expect(product.coreAttribute).toBe("Test core attributes");
      expect(product.image).toBe("test-image.jpg");
      expect(Array.isArray(product.rentalPlans)).toBe(true);
      expect(product.rentalPlans).toHaveLength(1);
    });

    it("should handle multiple rental plans", () => {
      const product: Product = {
        id: "product-multi",
        slug: "multi-plan-product",
        title: "Multi Plan Product",
        coreAttribute: "Multiple plans available",
        image: "multi.jpg",
        rentalPlans: [
          { id: "plan-1", period: 1, price: 15990, productId: "product-multi" },
          { id: "plan-2", period: 3, price: 11490, productId: "product-multi" },
          { id: "plan-3", period: 6, price: 8990, productId: "product-multi" },
          { id: "plan-4", period: 12, price: 7490, productId: "product-multi" },
        ],
      };

      expect(product.rentalPlans).toHaveLength(4);
      expect(product.rentalPlans[0].period).toBe(1);
      expect(product.rentalPlans[3].period).toBe(12);
    });
  });

  describe("SubscriptionsData", () => {
    it("should accept valid SubscriptionsData object", () => {
      const subscription: SubscriptionsData = {
        id: "sub-123",
        referenceId: "REF-456",
        createdAt: "2023-01-01T00:00:00Z",
        updatedAt: "2023-01-02T00:00:00Z",
        activatedAt: "2023-01-01T12:00:00Z",
        activeUntil: "2023-04-01T12:00:00Z",
        terminatedAt: null,
        terminationReason: null,
        terminationComment: null,
        rentalPeriod: 3,
        monthlyPrice: 11490,
        state: "ACTIVE",
        productId: "product-789",
        product: {
          id: "product-789",
          slug: "test-product",
          title: "Test Product",
          coreAttribute: "Test attributes",
          image: "test.jpg",
          rentalPlans: [
            {
              id: "plan-1",
              period: 3,
              price: 11490,
              productId: "product-789",
            },
          ],
        },
      };

      expect(subscription.id).toBe("sub-123");
      expect(subscription.referenceId).toBe("REF-456");
      expect(subscription.state).toBe("ACTIVE");
      expect(subscription.rentalPeriod).toBe(3);
      expect(subscription.monthlyPrice).toBe(11490);
      expect(subscription.terminatedAt).toBeNull();
      expect(subscription.terminationReason).toBeNull();
      expect(subscription.terminationComment).toBeNull();
      expect(subscription.product).toBeDefined();
    });

    it("should handle terminated subscription", () => {
      const terminatedSubscription: SubscriptionsData = {
        id: "sub-terminated",
        referenceId: "REF-TERM",
        createdAt: "2023-01-01T00:00:00Z",
        updatedAt: "2023-03-01T00:00:00Z",
        activatedAt: "2023-01-01T12:00:00Z",
        activeUntil: "2023-04-01T12:00:00Z",
        terminatedAt: "2023-03-01T12:00:00Z",
        terminationReason: "User request",
        terminationComment: "Customer requested termination",
        rentalPeriod: 3,
        monthlyPrice: 11490,
        state: "TERMINATED",
        productId: "product-term",
        product: {
          id: "product-term",
          slug: "terminated-product",
          title: "Terminated Product",
          coreAttribute: "Terminated",
          image: "term.jpg",
          rentalPlans: [],
        },
      };

      expect(terminatedSubscription.state).toBe("TERMINATED");
      expect(terminatedSubscription.terminatedAt).toBe("2023-03-01T12:00:00Z");
      expect(terminatedSubscription.terminationReason).toBe("User request");
      expect(terminatedSubscription.terminationComment).toBe(
        "Customer requested termination"
      );
    });

    it("should handle different subscription states", () => {
      const states = ["ACTIVE", "TERMINATED", "FULFILLING"] as const;

      states.forEach((state) => {
        const subscription: SubscriptionsData = {
          id: `sub-${state.toLowerCase()}`,
          referenceId: `REF-${state}`,
          createdAt: "2023-01-01T00:00:00Z",
          updatedAt: "2023-01-01T00:00:00Z",
          activatedAt: "2023-01-01T00:00:00Z",
          activeUntil: "2023-04-01T00:00:00Z",
          terminatedAt: null,
          terminationReason: null,
          terminationComment: null,
          rentalPeriod: 3,
          monthlyPrice: 11490,
          state: state,
          productId: "product-1",
          product: {
            id: "product-1",
            slug: "test",
            title: "Test",
            coreAttribute: "Test",
            image: "test.jpg",
            rentalPlans: [],
          },
        };

        expect(subscription.state).toBe(state);
      });
    });
  });
});
