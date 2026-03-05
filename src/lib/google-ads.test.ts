import { describe, expect, test } from "vitest";

import {
  getAdSenseClient,
  getAdSlotId,
  isAdSenseEnabled,
} from "./google-ads";

describe("google ads config", () => {
  test("returns normalized publisher client id", () => {
    expect(getAdSenseClient(" ca-pub-123456 ")).toBe("ca-pub-123456");
  });

  test("returns null for empty client id", () => {
    expect(getAdSenseClient("   ")).toBeNull();
  });

  test("returns normalized slot id", () => {
    expect(getAdSlotId(" 99887766 ")).toBe("99887766");
  });

  test("returns null for empty slot id", () => {
    expect(getAdSlotId(undefined)).toBeNull();
  });

  test("enables ads only when client id exists", () => {
    expect(isAdSenseEnabled("ca-pub-123")).toBe(true);
    expect(isAdSenseEnabled(" ")).toBe(false);
  });
});
