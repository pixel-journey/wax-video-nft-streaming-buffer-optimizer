import { describe, expect, it } from "vitest";
import {
  hasHeadroom,
  isAboveFloor,
  isExactFloor,
  isHealthy,
} from "./buffer";

describe("isAboveFloor", () => {
  it("is true only when seconds strictly exceed the floor", () => {
    // 5000 bytes / 1000 bps = 5s, floor 3 → above
    expect(isAboveFloor(5000n, 1000n, 3)).toEqual({ ok: true, above: true });
    expect(hasHeadroom(5000n, 1000n, 3)).toEqual({ ok: true, headroom: true });
    expect(isHealthy(5000n, 1000n, 3)).toEqual({ ok: true, healthy: true });
    // exact floor
    expect(isExactFloor(3000n, 1000n, 3)).toEqual({ ok: true, exact: true });
    expect(isAboveFloor(3000n, 1000n, 3)).toEqual({ ok: true, above: false });
  });
});
