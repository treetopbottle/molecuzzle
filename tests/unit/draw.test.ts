// The Boards drawn as text, as the spec's README draws them.
import { expect, test } from "vitest";
import { createGame } from "../../src/puzzle/game.ts";
import type { Game, Puzzle } from "../../src/puzzle/api.ts";
import { draw } from "../helpers/draw.ts";
import { puzzle } from "../helpers/puzzles.ts";

const solved = (puzzle: Puzzle): Game => createGame(puzzle, { bonds: puzzle.solution });

test("Atoms by their labels as in a formula, every point as wide as the longest: Glycine, with no Bonds and solved", () => {
  const glycine = puzzle("glycine");
  expect(draw(createGame(glycine))).toBe(`
OH··NH₂
·   ·
C···CH₂
·
O
`);
  expect(draw(solved(glycine))).toBe(`
OH··NH₂
│   │
C───CH₂
║
O
`);
});

test("Atoms with halogens, after their hydrogens: Halothane, made up, as in the Puzzle.07 example", () => {
  const halothane: Puzzle = {
    id: "halothane", name: "Halothane", formula: "C2HBrClF3", fact: "Not a Puzzle.",
    rows: 1, cols: 2, atoms: [["C",0,0,0,["F","F","F"]],["C",0,1,1,["Br","Cl"]]], solution: [[0,1,1]],
  };
  expect(draw(createGame(halothane))).toBe(`
CF₃····CHBrCl
`);
  expect(draw(solved(halothane))).toBe(`
CF₃────CHBrCl
`);
});

test("a Board with no hydrogens, only one-letter symbols, is drawn one character a point: carbon dioxide, made up", () => {
  const co2: Puzzle = {
    id: "carbon-dioxide", name: "Carbon dioxide", formula: "CO2", fact: "Not a Puzzle.",
    rows: 2, cols: 2, atoms: [["O",0,0,0],["C",0,1,0],["O",1,1,0]], solution: [[0,1,2],[1,2,2]],
  };
  expect(draw(createGame(co2))).toBe(`
O·C
  ·
  O
`);
  expect(draw(solved(co2))).toBe(`
O═C
  ║
  O
`);
});
