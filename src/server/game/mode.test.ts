import { describe, expect, it } from "vitest";

import {
  floorOf,
  isFinalMatch,
  LAP,
  lapOf,
  MODE_LIST,
  modeOf,
  rivalAt,
} from "./mode";
import { GAUNTLET } from "./rival";

describe("modes", () => {
  it("are the gauntlet and endless, and anything else is the gauntlet", () => {
    expect(MODE_LIST.map((mode) => mode.id)).toEqual(["gauntlet", "endless"]);
    expect(modeOf("endless")).toBe("endless");
    expect(modeOf(undefined)).toBe("gauntlet");
    expect(modeOf("nonsense")).toBe("gauntlet");
  });

  it("place a match on the tower, lap after lap", () => {
    expect(LAP).toBe(GAUNTLET.length);
    expect([0, 5, 6, 11, 12].map(floorOf)).toEqual([0, 5, 0, 5, 0]);
    expect([0, 5, 6, 11, 12].map(lapOf)).toEqual([0, 0, 1, 1, 2]);
    expect(rivalAt(0)).toBe(GAUNTLET[0]);
    expect(rivalAt(LAP + 2)).toBe(GAUNTLET[2]);
  });

  it("end the gauntlet at its sixth match and endless never", () => {
    expect(isFinalMatch(LAP - 2, "gauntlet")).toBe(false);
    expect(isFinalMatch(LAP - 1, "gauntlet")).toBe(true);
    expect(isFinalMatch(LAP - 1, "endless")).toBe(false);
    expect(isFinalMatch(1000, "endless")).toBe(false);
  });
});
