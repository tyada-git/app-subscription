import { describe, it, expect, vi, beforeEach } from "vitest";
import fetchy from "../fetch";

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("fetchy", () => {
  beforeEach(() => {
    // Reset mock before each test
    mockFetch.mockReset();
  });

  it("should successfully fetch and return JSON data", async () => {
    const mockData = { id: 1, name: "Test" };

    // Mock successful response
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await fetchy("/api/test");

    expect(mockFetch).toHaveBeenCalledWith("/api/test", undefined);
    expect(result).toEqual(mockData);
  });

  it("should pass request options to fetch", async () => {
    const mockData = { success: true };
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ test: "data" }),
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    await fetchy("/api/test", requestOptions);

    expect(mockFetch).toHaveBeenCalledWith("/api/test", requestOptions);
  });

  it("should throw error when response is not ok", async () => {
    // Mock failed response
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    await expect(fetchy("/api/nonexistent")).rejects.toThrow("Error");
  });

  it("should handle network errors", async () => {
    // Mock network error
    mockFetch.mockRejectedValueOnce(new Error("Network error"));

    await expect(fetchy("/api/test")).rejects.toThrow("Network error");
  });

  it("should work with typed responses", async () => {
    interface User {
      id: number;
      name: string;
      email: string;
    }

    const mockUser: User = {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockUser),
    });

    const result = await fetchy<User>("/api/user/1");

    expect(result).toEqual(mockUser);
    expect(result.id).toBe(1);
    expect(result.name).toBe("John Doe");
  });
});
