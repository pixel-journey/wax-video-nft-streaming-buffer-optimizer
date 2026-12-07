import { describe, expect, it } from "vitest";
import { hasHeadroom, headroomSeconds, isExactFloor, isHealthy } from "./buffer";

describe("hasHeadroom", () => {
  it("is false on the floor and true one second above", () => {
    // 2000 bytes / 1000 bps = 2s; floor 2 → exact floor, no headroom
    expect(isExactFloor(2000n, 1000n, 2)).toEqual({ ok: true, exact: true });
    expect(hasHeadroom(2000n, 1000n, 2)).toEqual({ ok: true, headroom: false });
    expect(isHealthy(3000n, 1000n, 2)).toEqual({ ok: true, healthy: true });
    expect(headroomSeconds(3000n, 1000n, 2)).toEqual({ ok: true, headroom: 1n });
    expect(hasHeadroom(3000n, 1000n, 2)).toEqual({ ok: true, headroom: true });
  });
});
