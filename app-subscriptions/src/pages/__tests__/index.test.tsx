import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../index";

// Mock the SubscriptionWrapper component since it has complex dependencies
vi.mock("../../components/SubscriptionWrapper", () => ({
  default: () => (
    <div data-testid="subscription-wrapper">Mocked SubscriptionWrapper</div>
  ),
}));

describe("Home Page", () => {
  it("should render without crashing", () => {
    render(<Home />);

    expect(screen.getByTestId("subscription-wrapper")).toBeInTheDocument();
  });

  it("should render SubscriptionWrapper component", () => {
    render(<Home />);

    const subscriptionWrapper = screen.getByTestId("subscription-wrapper");
    expect(subscriptionWrapper).toBeInTheDocument();
    expect(subscriptionWrapper).toHaveTextContent("Mocked SubscriptionWrapper");
  });

  it("should be a functional component", () => {
    expect(typeof Home).toBe("function");
  });

  it("should render within a div container", () => {
    const { container } = render(<Home />);

    const divElements = container.querySelectorAll("div");
    expect(divElements.length).toBeGreaterThan(0);
  });

  it("should not have any props", () => {
    // Test that the component can be rendered without any props
    expect(() => render(<Home />)).not.toThrow();
  });
});
