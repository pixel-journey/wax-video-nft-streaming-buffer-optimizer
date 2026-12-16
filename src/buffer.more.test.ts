import { describe, expect, it } from "vitest";
import { bytesToClearStall, runway } from "./buffer";

describe("one whole second short is not one thousand bytes short", () => {
  it("2999 bytes is 2 seconds, and only 1 byte clears a floor of 3", () => {
    expect(runway(2_999n, 1_000n, 3)).toEqual({ ok: true, seconds: 2n, stalled: true });
    expect(bytesToClearStall(2_999n, 1_000n, 3)).toEqual({
      ok: true,
      need: 1n,
      stalled: true,
    });
  });

  it("an empty buffer is not stalled when the floor is 0", () => {
    expect(runway(0n, 1_000n, 0)).toEqual({ ok: true, seconds: 0n, stalled: false });
    expect(bytesToClearStall(0n, 1_000n, 0)).toEqual({ ok: true, need: 0n, stalled: false });
  });
});
