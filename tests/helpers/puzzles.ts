// A Puzzle of the game by its id, the symbols a Puzzle may use, and Halothane, for the tests.
import type { Puzzle } from "../../src/puzzle/api.ts";
import { ELEMENTS } from "../../src/puzzle/elements.ts";
import { PUZZLES } from "../../src/puzzle/puzzles.ts";

/** The symbols a Puzzle's Atom may have: every Element's but those with a valence of 1 (Puzzle.07). */
export const PUZZLE_SYMBOLS: string[] = Object.entries(ELEMENTS).filter(([, e]) => e.valence > 1).map(([s]) => s);

/**
 * Halothane, the Grid of the Puzzle.07 example, which isn't a Puzzle's: CF₃
 * at 1,1 and CHBrCl at 1,2.
 */
export const HALOTHANE: Puzzle = {
  id: "halothane", name: "Halothane", formula: "C2HBrClF3", fact: "Not a Puzzle.",
  rows: 1, cols: 2,
  atoms: [["C",0,0,0,["F","F","F"]],["C",0,1,1,["Br","Cl"]]],
  solution: [[0,1,1]],
};

/** The Puzzle with this id; it must be one of the game's. */
export function puzzle(id: string): Puzzle {
  const found = PUZZLES.find(p => p.id === id);
  if (!found) throw new Error(`no Puzzle ${id}`);
  return found;
}
