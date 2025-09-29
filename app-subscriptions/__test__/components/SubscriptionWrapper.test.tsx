import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import SubscriptionWrapper from "../../src/components/SubscriptionWrapper";

describe("render wrapper", () => {
  it(" card loaded", () => {
    render(<SubscriptionWrapper />);
    screen.debug();
  });
});
