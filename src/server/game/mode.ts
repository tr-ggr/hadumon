/**
 * Modes: how long a run goes on. The gauntlet is six matches up the tower
 * and is won on the roof. Endless goes round the tower again after the
 * sixth, the same six rivals in the same order, each rival a level above
 * the one before until they all play at the top level, and it is never won:
 * it ends when a match is lost or the run is given up. Like a tier, a mode gives the rival
 * nothing; it only lets the run go on.
 */

import { GAUNTLET } from "./rival";

export const RUN_MODES = ["gauntlet", "endless"] as const;
export type RunMode = (typeof RUN_MODES)[number];

export interface ModeInfo {
  id: RunMode;
  name: string;
  /** The exact rule, in one line. */
  text: string;
}

export const MODE: Record<RunMode, ModeInfo> = {
  gauntlet: {
    id: "gauntlet",
    name: "Gauntlet",
    text: `${GAUNTLET.length} matches up the tower. Beat the last and the run is won.`,
  },
  endless: {
    id: "endless",
    name: "Endless",
    text: `After ${GAUNTLET.length} the tower goes round again, its rivals climbing to the top level and staying there. It ends when you lose.`,
  },
};

export const MODE_LIST: ModeInfo[] = RUN_MODES.map((id) => MODE[id]);

export function isRunMode(value: unknown): value is RunMode {
  return (
    typeof value === "string" &&
    (RUN_MODES as readonly string[]).includes(value)
  );
}

/** The mode a stored value names; anything else, or nothing, is the gauntlet. */
export function modeOf(value: unknown): RunMode {
  return isRunMode(value) ? value : "gauntlet";
}

/** Floors of the tower: one lap of an endless run. */
export const LAP = GAUNTLET.length;

/** The floor of the tower match `matchIndex` is played on, 0 the first. */
export function floorOf(matchIndex: number): number {
  const index = Math.max(0, Math.floor(matchIndex));
  return index % LAP;
}

/** How many times round the tower a run has been by `matchIndex`, 0 the first. */
export function lapOf(matchIndex: number): number {
  return Math.floor(Math.max(0, Math.floor(matchIndex)) / LAP);
}

/** The rival who waits at match `matchIndex`. */
export function rivalAt(matchIndex: number): string {
  const rivalId = GAUNTLET[floorOf(matchIndex)];
  if (!rivalId) throw new Error(`No rival for match ${matchIndex}`);
  return rivalId;
}

/**
 * "Match 3 of 6" in the gauntlet; "Match 9, lap 2" in endless, which has no
 * last match to count to.
 */
export function matchLabel(matchIndex: number, mode: RunMode): string {
  const number = Math.max(0, Math.floor(matchIndex)) + 1;
  return mode === "endless"
    ? `Match ${number}, lap ${lapOf(matchIndex) + 1}`
    : `Match ${Math.min(number, LAP)} of ${LAP}`;
}

/** True when the match at `matchIndex` is the last a run of `mode` can play. */
export function isFinalMatch(matchIndex: number, mode: RunMode): boolean {
  return mode === "gauntlet" && matchIndex >= LAP - 1;
}
