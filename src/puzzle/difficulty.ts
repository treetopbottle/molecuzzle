// How hard a Puzzle is: its Slots, plus twice those its solution
// leaves empty, as each is a Bond to rule out (decision 0021). The
// Puzzle page shows it (decision 0027); the tests and the generator use it too.
import type { Puzzle } from "./api.ts";
import { findSlots } from "./grid.ts";

/** The number of the Puzzle's Slots. */
export function countSlots({ atoms }: Pick<Puzzle, "atoms">): number {
  return findSlots(atoms.map(([el, r, c]) => ({ el, r, c }))).length;
}

export function difficulty(puzzle: Pick<Puzzle, "atoms" | "solution">): number {
  const slots = countSlots(puzzle);
  return slots + 2 * (slots - puzzle.solution.length);
}
