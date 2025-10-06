import { describe, it, vi, expect } from "vitest";
import SubscriptionWrapper from "../SubscriptionWrapper";
import { render, screen, waitFor } from "@testing-library/react";
const mockData = [
  {
    id: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
    referenceId: "G-YKFLX6M6",
    createdAt: "2023-06-27T14:07:46.898Z",
    updatedAt: "2023-07-04T19:32:49.682Z",
    activatedAt: "2023-07-02T19:32:49.680Z",
    activeUntil: "2023-10-02T19:32:49.681Z",
    terminatedAt: null,
    terminationReason: null,
    terminationComment: null,
    rentalPeriod: 3,
    monthlyPrice: 11490,
    state: "ACTIVE",
    productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
    product: {
      id: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
      slug: "apple-smartphone-iphone-14-pro-max-6gb-128gb",
      title: "Apple iPhone 14 Pro Max - 128GB - Dual SIM",
      coreAttribute:
        '6.7" OLED, Triple Rear Camera, 6GB RAM, Apple A16Bionic, 5G',
      image: "gkqvy3mrt8s4gfakidf9.png",
      rentalPlans: [
        {
          id: "9f9e7cfd-d881-478d-b527-2220d7e31405",
          period: 1,
          price: 15990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "6549251c-e974-4eed-97d4-be97151844bf",
          period: 3,
          price: 11490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "49fd9c6a-d354-4bf7-b2a6-ec3644acedb8",
          period: 6,
          price: 8990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "050975e1-cbc2-4613-a4ad-93fab31a770d",
          period: 12,
          price: 7490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
      ],
    },
  },
  {
    id: "41af8909-6dab-4d81-b18f-d495c0fd7c6br",
    referenceId: "G-YKFLX6M6",
    createdAt: "2023-06-27T14:07:46.898Z",
    updatedAt: "2023-07-04T19:32:49.682Z",
    activatedAt: "2023-07-02T19:32:49.680Z",
    activeUntil: "2023-10-02T19:32:49.681Z",
    terminatedAt: null,
    terminationReason: null,
    terminationComment: null,
    rentalPeriod: 3,
    monthlyPrice: 22490,
    state: "TERMINATED",
    productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
    product: {
      id: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
      slug: "apple-smartphone-iphone-14-pro-max-6gb-128gb",
      title: "Smart Watch - 128GB - Dual SIM",
      coreAttribute:
        '6.7" OLED, Triple Rear Camera, 6GB RAM, Apple A16Bionic, 5G',
      image: "gkqvy3mrt8s4gfakidf9.png",
      rentalPlans: [
        {
          id: "9f9e7cfd-d881-478d-b527-2220d7e31405",
          period: 1,
          price: 15990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "6549251c-e974-4eed-97d4-be97151844bf",
          period: 3,
          price: 11490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "49fd9c6a-d354-4bf7-b2a6-ec3644acedb8",
          period: 6,
          price: 8990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "050975e1-cbc2-4613-a4ad-93fab31a770d",
          period: 12,
          price: 7490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
      ],
    },
  },
  {
    id: "41af8909-6dab-4d81-b18f-d495c0fd7c6bg",
    referenceId: "G-YKFLX6M6",
    createdAt: "2023-06-27T14:07:46.898Z",
    updatedAt: "2023-07-04T19:32:49.682Z",
    activatedAt: "2023-07-02T19:32:49.680Z",
    activeUntil: "2023-10-02T19:32:49.681Z",
    terminatedAt: null,
    terminationReason: null,
    terminationComment: null,
    rentalPeriod: 3,
    monthlyPrice: 32490,
    state: "FULFILLING",
    productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
    product: {
      id: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
      slug: "apple-smartphone-iphone-14-pro-max-6gb-128gb",
      title: "Grover Scooter",
      coreAttribute:
        '6.7" OLED, Triple Rear Camera, 6GB RAM, Apple A16Bionic, 5G',
      image: "gkqvy3mrt8s4gfakidf9.png",
      rentalPlans: [
        {
          id: "9f9e7cfd-d881-478d-b527-2220d7e31405",
          period: 1,
          price: 15990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "6549251c-e974-4eed-97d4-be97151844bf",
          period: 3,
          price: 11490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "49fd9c6a-d354-4bf7-b2a6-ec3644acedb8",
          period: 6,
          price: 8990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "050975e1-cbc2-4613-a4ad-93fab31a770d",
          period: 12,
          price: 7490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
      ],
    },
  },
];
const mockFetch = vi.fn();
global.fetch = mockFetch;
describe("wrapper component", () => {
  beforeEach(() => {
    mockFetch.mockReset();
  });
  it("test component", () => {
    const module = render(<SubscriptionWrapper />);
    expect(module).toBeDefined();
  });
  it("mock fetch call", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    });
    // const module =
    render(<SubscriptionWrapper />);
    await waitFor(() => {
      expect(
        screen.getByText("Smart Watch - 128GB - Dual SIM")
      ).toBeInTheDocument();
    });
    screen.debug();
  });
});
