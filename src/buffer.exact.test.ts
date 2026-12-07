import { describe, expect, it } from "vitest";
import { isExactFloor, isHealthy, isStalled } from "./buffer";

describe("isExactFloor", () => {
  it("is true only when whole seconds equal the floor", () => {
    // 2000 bytes / 1000 bps = 2s; floor 2 → exact and healthy
    expect(isExactFloor(2000n, 1000n, 2)).toEqual({ ok: true, exact: true });
    expect(isHealthy(2000n, 1000n, 2)).toEqual({ ok: true, healthy: true });
    expect(isStalled(1000n, 1000n, 2)).toEqual({ ok: true, stalled: true });
    expect(isExactFloor(1000n, 1000n, 2)).toEqual({ ok: true, exact: false });
    expect(isExactFloor(3000n, 1000n, 2)).toEqual({ ok: true, exact: false });
  });
});
