import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import MyApp from "../_app";

// Mock component for testing
const MockComponent = () => <div>Mock Page Component</div>;

// Mock router for Next.js AppProps
const mockRouter = {
  pathname: "/",
  route: "/",
  query: {},
  asPath: "/",
  push: async () => true,
  replace: async () => true,
  reload: () => {},
  back: () => {},
  prefetch: async () => {},
  beforePopState: () => {},
  events: {
    on: () => {},
    off: () => {},
    emit: () => {},
  },
} as any;

describe("MyApp (_app.tsx)", () => {
  it("should render the passed Component with pageProps", () => {
    const mockPageProps = { testProp: "test value" };

    const { container } = render(
      <MyApp
        Component={MockComponent}
        pageProps={mockPageProps}
        router={mockRouter}
      />
    );

    expect(container.textContent).toContain("Mock Page Component");
  });

  it("should pass pageProps to the Component", () => {
    const TestComponent = ({ testProp }: { testProp: string }) => (
      <div>Test Prop: {testProp}</div>
    );

    const mockPageProps = { testProp: "passed correctly" };

    const { container } = render(
      <MyApp
        Component={TestComponent}
        pageProps={mockPageProps}
        router={mockRouter}
      />
    );

    expect(container.textContent).toContain("Test Prop: passed correctly");
  });

  it("should handle empty pageProps", () => {
    const { container } = render(
      <MyApp Component={MockComponent} pageProps={{}} router={mockRouter} />
    );

    expect(container.textContent).toContain("Mock Page Component");
  });

  it("should be a functional component", () => {
    expect(typeof MyApp).toBe("function");
  });

  it("should render different components", () => {
    const FirstComponent = () => <div>First Component</div>;
    const SecondComponent = () => <div>Second Component</div>;

    const { rerender, container } = render(
      <MyApp Component={FirstComponent} pageProps={{}} router={mockRouter} />
    );

    expect(container.textContent).toContain("First Component");

    rerender(
      <MyApp Component={SecondComponent} pageProps={{}} router={mockRouter} />
    );

    expect(container.textContent).toContain("Second Component");
    expect(container.textContent).not.toContain("First Component");
  });

  it("should handle components with complex props", () => {
    const ComplexComponent = ({
      user,
      settings,
    }: {
      user: { name: string; id: number };
      settings: { theme: string };
    }) => (
      <div>
        User: {user.name} (ID: {user.id}), Theme: {settings.theme}
      </div>
    );

    const complexPageProps = {
      user: { name: "John Doe", id: 123 },
      settings: { theme: "dark" },
    };

    const { container } = render(
      <MyApp
        Component={ComplexComponent}
        pageProps={complexPageProps}
        router={mockRouter}
      />
    );

    expect(container.textContent).toContain(
      "User: John Doe (ID: 123), Theme: dark"
    );
  });
});
