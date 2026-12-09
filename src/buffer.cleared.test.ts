import { describe, expect, it } from "vitest";
import { bytesToClearStall, isCleared, isStalled } from "./buffer";

describe("isCleared", () => {
  it("is true when need is zero", () => {
    expect(bytesToClearStall(5_000n, 1_000n, 5)).toEqual({
      ok: true,
      need: 0n,
      stalled: false,
    });
    expect(isCleared(5_000n, 1_000n, 5)).toEqual({ ok: true, cleared: true });
    expect(isStalled(1_000n, 1_000n, 5)).toEqual({ ok: true, stalled: true });
    expect(isCleared(1_000n, 1_000n, 5)).toEqual({ ok: true, cleared: false });
  });
});
