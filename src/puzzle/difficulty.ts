// How hard a Puzzle is: its Slots, plus twice those its solution
// leaves empty, as each is a Bond to rule out (decisions 0021, 0024). The
// panel shows it (decision 0027); the tests and the generator use it too.
import type { Puzzle } from "./api.ts";
import { findSlots } from "./grid.ts";

/**
 * The number of the Puzzle's Slots, and its loops: Slots minus Atoms plus 1,
 * as the Slots join all its Atoms.
 */
export function countSlots({ atoms }: Pick<Puzzle, "atoms">): { slots: number; loops: number } {
  const slots = findSlots(atoms.map(([el, r, c]) => ({ el, r, c }))).length;
  return { slots, loops: slots - atoms.length + 1 };
}

export function difficulty(puzzle: Pick<Puzzle, "atoms" | "solution">): number {
  const { slots } = countSlots(puzzle);
  return slots + 2 * (slots - puzzle.solution.length);
}
