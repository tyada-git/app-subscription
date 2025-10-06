import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "../Button";

describe("Button Component", () => {
  it("should render button with correct text", () => {
    const mockOnClick = vi.fn();

    render(<Button text="Click me" onClick={mockOnClick} />);

    const button = screen.getByRole("button", { name: "Click me" });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Click me");
  });

  it("should call onClick handler when clicked", () => {
    const mockOnClick = vi.fn();

    render(<Button text="Test Button" onClick={mockOnClick} />);

    const button = screen.getByRole("button", { name: "Test Button" });
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it("should call onClick multiple times when clicked multiple times", () => {
    const mockOnClick = vi.fn();

    render(<Button text="Multi Click" onClick={mockOnClick} />);

    const button = screen.getByRole("button", { name: "Multi Click" });

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(3);
  });

  it("should have correct styling attributes", () => {
    const mockOnClick = vi.fn();

    render(<Button text="Styled Button" onClick={mockOnClick} />);

    const button = screen.getByRole("button", { name: "Styled Button" });

    // Check if the button has cursor pointer style (from styled-components)
    expect(button).toHaveStyle({ cursor: "pointer" });
  });

  it("should render with different text props", () => {
    const mockOnClick = vi.fn();

    const { rerender } = render(
      <Button text="First Text" onClick={mockOnClick} />
    );
    expect(screen.getByText("First Text")).toBeInTheDocument();

    rerender(<Button text="Second Text" onClick={mockOnClick} />);
    expect(screen.getByText("Second Text")).toBeInTheDocument();
    expect(screen.queryByText("First Text")).not.toBeInTheDocument();
  });
});
