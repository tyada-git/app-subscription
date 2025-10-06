import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SubscriptionCard from "../SubscriptionCard";

describe("SubscriptionCard Component", () => {
  it("should render the component", () => {
    render(<SubscriptionCard />);

    // The component currently just renders "Hello"
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("should render a div element", () => {
    const { container } = render(<SubscriptionCard />);

    const divElement = container.querySelector("div");
    expect(divElement).toBeInTheDocument();
    expect(divElement).toHaveTextContent("Hello");
  });

  it("should accept empty props interface", () => {
    // This test ensures the component can be rendered without props
    // since the SubscriptionProps interface is empty
    expect(() => render(<SubscriptionCard />)).not.toThrow();
  });

  it("should be a functional component", () => {
    // Test that the component is a React functional component
    expect(typeof SubscriptionCard).toBe("function");
  });
});
