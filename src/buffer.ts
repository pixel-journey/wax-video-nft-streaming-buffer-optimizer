/**
 * Whole seconds of media left at a byte rate. Not a player.
 */

export type Runway = { ok: false; reason: string } | { ok: true; seconds: bigint; stalled: boolean };

export function runway(bufferedBytes: bigint, bytesPerSecond: bigint, floorSec: number): Runway {
  if (bufferedBytes < 0n) return { ok: false, reason: "bufferedBytes must be non-negative" };
  if (bytesPerSecond <= 0n) return { ok: false, reason: "bytesPerSecond must be positive" };
  if (!Number.isInteger(floorSec) || floorSec < 0 || floorSec > 60) return { ok: false, reason: "floorSec must be an integer from 0 to 60" };
  const seconds = bufferedBytes / bytesPerSecond;
  return { ok: true, seconds, stalled: seconds < BigInt(floorSec) };
}

/**
 * Extra buffered bytes needed so whole-second runway is at least floorSec.
 * Zero when already clear of the stall floor. Not a player.
 */
export function bytesToClearStall(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; need: bigint; stalled: boolean } {
  const row = runway(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  const target = BigInt(floorSec) * bytesPerSecond;
  const need = bufferedBytes >= target ? 0n : target - bufferedBytes;
  return { ok: true, need, stalled: row.stalled };
}

/** Whole seconds above the stall floor (0 when stalled or on the floor). */
export function headroomSeconds(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; headroom: bigint } {
  const row = runway(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  const floor = BigInt(floorSec);
  const headroom = row.seconds > floor ? row.seconds - floor : 0n;
  return { ok: true, headroom };
}

/** True when whole-second runway is strictly below the floor. */
export function isStalled(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; stalled: boolean } {
  const row = runway(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, stalled: row.stalled };
}

/** True when whole-second runway is at or above the floor. */
export function isHealthy(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; healthy: boolean } {
  const row = isStalled(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, healthy: !row.stalled };
}

/** True only on the inclusive boundary: whole seconds === floorSec. */
export function isExactFloor(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; exact: boolean } {
  const row = runway(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, exact: row.seconds === BigInt(floorSec) };
}

/** True when headroom is strictly positive (above the floor). */
export function hasHeadroom(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; headroom: boolean } {
  const row = headroomSeconds(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, headroom: row.headroom > 0n };
}

/** True when whole-second runway is zero. */
export function isZeroRunway(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; zero: boolean } {
  const row = runway(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, zero: row.seconds === 0n };
}

/** True when whole-second runway is strictly above the floor. */
export function isAboveFloor(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; above: boolean } {
  const row = hasHeadroom(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, above: row.headroom };
}

/** True when no extra bytes are needed to clear the stall floor. Not a player. */
export function isCleared(
  bufferedBytes: bigint,
  bytesPerSecond: bigint,
  floorSec: number
): { ok: false; reason: string } | { ok: true; cleared: boolean } {
  const row = bytesToClearStall(bufferedBytes, bytesPerSecond, floorSec);
  if (!row.ok) return row;
  return { ok: true, cleared: row.need === 0n };
}
