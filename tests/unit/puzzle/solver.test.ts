import { expect, test } from "vitest";
import type { ElementSymbol } from "../../../src/puzzle/api.ts";
import { solve } from "../../../src/puzzle/solver.ts";

const atoms = (list: [ElementSymbol, number, number, number?][]) => list.map(([el, r, c, h = 0]) => ({ el, r, c, h }));

test("finds the one way to bond water", () => {
  expect(solve(atoms([["H", 0, 0], ["O", 0, 1], ["H", 0, 2]]))).toEqual([[1, 1]]);
});

test("finds the one way to bond Acetic acid, each Atom needing its valence minus its hydrogens", () => {
  // O at 1,2, CH₃ at 2,1, C at 2,2 and OH at 3,2: the Slots O–C, CH₃–C and C–OH.
  expect(solve(atoms([["O", 0, 1, 0], ["C", 1, 0, 3], ["C", 1, 1, 0], ["O", 2, 1, 1]]), 5)).toEqual([[2, 1, 1]]);
});

test("finds the one way to bond Halothane, each Atom needing its valence minus its hydrogens and halogens", () => {
  // CF₃ at 1,1 and CHBrCl at 1,2, as in the Puzzle.07 example.
  expect(solve([
    { el: "C", r: 0, c: 0, h: 0, halogens: ["F", "F", "F"] },
    { el: "C", r: 0, c: 1, h: 1, halogens: ["Br", "Cl"] },
  ], 5)).toEqual([[1]]);
});

test("finds both ways when there are two", () => {
  // Cyclobutadiene: a ring of four C, each with one H, and the double Bonds
  // on either pair of opposite sides.
  const ring = atoms([
    ["H", 0, 1], ["H", 0, 2],
    ["C", 1, 1], ["C", 1, 2],
    ["C", 2, 1], ["C", 2, 2],
    ["H", 3, 1], ["H", 3, 2],
  ]);
  expect(solve(ring, 5)).toHaveLength(2);
});

test("finds none when the Atoms can't all be bonded", () => {
  expect(solve(atoms([["H", 0, 0], ["H", 0, 1], ["H", 0, 2]]))).toEqual([]);
});

test("rejects solutions in more than one piece", () => {
  expect(solve(atoms([["H", 0, 0], ["H", 0, 1], ["H", 1, 0], ["H", 1, 1]]))).toEqual([]);
});

test("rejects crossing Bonds", () => {
  // An O on each side of a plus: the only bonding is the two crossing O=O.
  expect(solve(atoms([["O", 0, 1], ["O", 1, 0], ["O", 1, 2], ["O", 2, 1]]))).toEqual([]);
});
