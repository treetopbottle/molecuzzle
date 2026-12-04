import { expect, test } from "vitest";
import { difficulty, countSlots } from "../../../src/puzzle/difficulty.ts";
import { puzzle } from "../../helpers/puzzles.ts";

test("Puzzle.05 Glycine, with 5 Slots, of which its solution leaves 1 empty: difficulty 5 + 2 × 1 = 7", () => {
  expect(countSlots(puzzle("glycine"))).toBe(5);
  expect(puzzle("glycine").solution).toHaveLength(4);
  expect(difficulty(puzzle("glycine"))).toBe(7);
});

test("Puzzle.05 Morpholine, a ring with 7 Slots, of which its solution leaves 1 empty: difficulty 7 + 2 × 1 = 9", () => {
  const morpholine = puzzle("morpholine");
  expect(countSlots(morpholine)).toBe(7);
  expect(morpholine.solution).toHaveLength(6);
  expect(difficulty(morpholine)).toBe(9);
});
