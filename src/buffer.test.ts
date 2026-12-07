import { describe, expect, it } from "vitest";
import { bytesToClearStall, headroomSeconds, isHealthy, isStalled, runway } from "./buffer";

describe("buffer runway", () => {
  it("uses whole seconds and marks a short buffer stalled", () => {
    expect(runway(5_000n, 1_000n, 3)).toEqual({
      ok: true,
      seconds: 5n,
      stalled: false,
    });
    expect(runway(3_000n, 1_000n, 3)).toEqual({
      ok: true,
      seconds: 3n,
      stalled: false,
    });
    expect(runway(2_000n, 1_000n, 3)).toEqual({
      ok: true,
      seconds: 2n,
      stalled: true,
    });
    expect(isStalled(2_000n, 1_000n, 3)).toEqual({ ok: true, stalled: true });
    expect(isHealthy(2_000n, 1_000n, 3)).toEqual({ ok: true, healthy: false });
    expect(isStalled(3_000n, 1_000n, 3)).toEqual({ ok: true, stalled: false });
    expect(isHealthy(3_000n, 1_000n, 3)).toEqual({ ok: true, healthy: true });
    expect(runway(1n, 0n, 1).ok).toBe(false);
  });

  it("drops the remainder and refuses bad floorSec", () => {
    expect(runway(1_999n, 1_000n, 1)).toEqual({
      ok: true,
      seconds: 1n,
      stalled: false,
    });
    expect(runway(100n, 1_000n, 61).ok).toBe(false);
    expect(runway(-1n, 1_000n, 1).ok).toBe(false);
  });

  it("needs 1000 more bytes to clear a 3s floor from 2s", () => {
    expect(bytesToClearStall(2_000n, 1_000n, 3)).toEqual({
      ok: true,
      need: 1_000n,
      stalled: true,
    });
    expect(bytesToClearStall(3_000n, 1_000n, 3)).toEqual({
      ok: true,
      need: 0n,
      stalled: false,
    });
  });

  it("headroom is 2s at 5s runway over a 3s floor", () => {
    expect(headroomSeconds(5_000n, 1_000n, 3)).toEqual({ ok: true, headroom: 2n });
    expect(headroomSeconds(2_000n, 1_000n, 3)).toEqual({ ok: true, headroom: 0n });
  });
});
