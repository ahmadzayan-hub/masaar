import { describe, expect, it } from "vitest";
import { isExplicitDemoMode } from "@/lib/demo-mode";

describe("explicit demo mode gate", () => {
  it("requires the opt-in flag in development", () => {
    expect(isExplicitDemoMode({ NODE_ENV: "development" })).toBe(false);
    expect(
      isExplicitDemoMode({ NODE_ENV: "development", MASAAR_DEMO_MODE: "1" })
    ).toBe(true);
  });

  it("never enables demo mode in production, even with the flag", () => {
    expect(
      isExplicitDemoMode({ NODE_ENV: "production", MASAAR_DEMO_MODE: "1" })
    ).toBe(false);
  });

  it("treats any flag value other than '1' as off", () => {
    expect(
      isExplicitDemoMode({ NODE_ENV: "development", MASAAR_DEMO_MODE: "true" })
    ).toBe(false);
  });
});
