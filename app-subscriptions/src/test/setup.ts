// Test setup file - configures testing environment
import "@testing-library/jest-dom";
import { vi, afterEach } from "vitest";

// Mock Next.js router for component tests
const mockRouter = {
  push: vi.fn(),
  replace: vi.fn(),
  prefetch: vi.fn(),
  back: vi.fn(),
  reload: vi.fn(),
  pathname: "/",
  query: {},
  asPath: "/",
};

vi.mock("next/router", () => ({
  useRouter: () => mockRouter,
}));

// Mock window.confirm for user interaction tests
Object.defineProperty(window, "confirm", {
  writable: true,
  value: vi.fn(),
});

// Mock fetch for API calls
global.fetch = vi.fn();

// Clean up after each test
afterEach(() => {
  vi.clearAllMocks();
});
