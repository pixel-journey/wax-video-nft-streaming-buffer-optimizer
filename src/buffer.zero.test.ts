import { describe, expect, it } from "vitest";
import { isHealthy, isStalled, isZeroRunway, runway } from "./buffer";

describe("isZeroRunway", () => {
  it("is true when bufferedBytes < bytesPerSecond", () => {
    expect(runway(500n, 1000n, 2)).toEqual({ ok: true, seconds: 0n, stalled: true });
    expect(isZeroRunway(500n, 1000n, 2)).toEqual({ ok: true, zero: true });
    expect(isStalled(500n, 1000n, 2)).toEqual({ ok: true, stalled: true });
    expect(isHealthy(500n, 1000n, 2)).toEqual({ ok: true, healthy: false });
  });
});
