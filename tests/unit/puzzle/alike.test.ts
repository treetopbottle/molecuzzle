import { describe, expect, test } from "vitest";
import { lookAlike, sharedPoints } from "../../../src/puzzle/alike.ts";
import { puzzle } from "../../helpers/puzzles.ts";
import type { Puzzle } from "../../../src/puzzle/api.ts";

type Atoms = Puzzle["atoms"];

/** The layout turned a quarter and then flipped, so that each row becomes a column. */
const turnAndFlip = (atoms: Atoms): Atoms => atoms.map(([el, r, c, ...rest]) => [el, c, r, ...rest] as Atoms[number]);

/** n Atoms of CH₂ on the points of a Grid of 5 columns, in reading order. */
const line = (n: number): Atoms => Array.from({ length: n }, (_, i): Atoms[number] => ["C", Math.floor(i / 5), i % 5, 2]);

describe("Generate.06 how alike two layouts are", () => {
  test("Generate.06 Glucose and Sucrose share 9 points, and aren't look-alikes", () => {
    const [glucose, sucrose] = [puzzle("glucose").atoms, puzzle("sucrose").atoms];
    expect(sharedPoints(glucose, sucrose)).toBe(9);
    expect(lookAlike(glucose, sucrose)).toBe(false);
  });

  test("Generate.06 Acetonitrile and Acetic acid share 2 points", () => {
    expect(sharedPoints(puzzle("acetonitrile").atoms, puzzle("acetic-acid").atoms)).toBe(2);
  });

  test("Generate.06 a Puzzle turned a quarter and flipped shares all its points with itself, and is a look-alike of itself", () => {
    for (const id of ["morpholine", "glucose", "prostaglandin-e2"]) {
      const atoms = puzzle(id).atoms, turned = turnAndFlip(atoms);
      expect(turned).not.toEqual(atoms);
      expect(sharedPoints(atoms, turned)).toBe(atoms.length);
      expect(lookAlike(atoms, turned)).toBe(true);
    }
  });

  test("Generate.06 each of the 8 turns and flips of a Puzzle shares all its points with it", () => {
    const atoms = puzzle("glucose").atoms;
    const R = Math.max(...atoms.map(a => a[1])), C = Math.max(...atoms.map(a => a[2]));
    const ways: ((r: number, c: number) => [number, number])[] = [
      (r, c) => [r, c], (r, c) => [r, C - c], (r, c) => [R - r, c], (r, c) => [R - r, C - c],
      (r, c) => [c, r], (r, c) => [c, R - r], (r, c) => [C - c, r], (r, c) => [C - c, R - r],
    ];
    for (const way of ways) {
      const turned = atoms.map(([el, r, c, ...rest]) => [el, ...way(r, c), ...rest] as Atoms[number]);
      expect(sharedPoints(atoms, turned)).toBe(atoms.length);
    }
  });

  test("Generate.06 Cystine, 14 Atoms, and Glutathione, 20 Atoms, share 10 points, which isn't more than half of 20", () => {
    const [cystine, glutathione] = [puzzle("cystine").atoms, puzzle("glutathione").atoms];
    expect([cystine.length, glutathione.length]).toEqual([14, 20]);
    expect(sharedPoints(cystine, glutathione)).toBe(10);
    expect(lookAlike(cystine, glutathione)).toBe(false);
  });

  test("Generate.06 Morpholine and a 1,4-Dioxane on the same points share all 6 points, as CH₂, NH and O all need 2", () => {
    const morpholine = puzzle("morpholine").atoms;
    const dioxane = morpholine.map(([el, r, c, h]): Atoms[number] => (el === "N" ? ["O", r, c, 0] : [el, r, c, h]));
    expect(sharedPoints(morpholine, dioxane)).toBe(6);
    expect(lookAlike(morpholine, dioxane)).toBe(true);
  });

  test("Generate.06 a Halomon with its CH₂Br written as CH₃ shares all its points with Halomon, as both need 1", () => {
    const halomon = puzzle("halomon").atoms;
    const written = halomon.map((a): Atoms[number] => (a[3] === 2 && a[4]?.join() === "Br" ? ["C", a[1], a[2], 3] : a));
    expect(written).not.toEqual(halomon);
    expect(sharedPoints(halomon, written)).toBe(halomon.length);
  });

  test("Generate.06 the count is the same either way round", () => {
    for (const [x, y] of [["glucose", "sucrose"], ["cystine", "glutathione"], ["acetonitrile", "acetic-acid"], ["biotin", "retinol"]]) {
      const [a, b] = [puzzle(x).atoms, puzzle(y).atoms];
      expect(sharedPoints(a, b)).toBe(sharedPoints(b, a));
    }
  });

  // The larger layout has n Atoms, and the smaller one is on some of its points.
  test.each([
    [2, 1, false], [2, 2, true],
    [3, 1, false], [3, 2, true],
    [4, 2, false], [4, 3, true],
    [10, 8, false], [10, 9, true],
    [11, 9, false], [11, 10, true],
    [19, 9, false], [19, 10, true],
    [20, 10, false], [20, 11, true],
    [21, 10, false], [21, 11, true],
    [24, 12, false], [24, 13, true],
    [25, 12, false], [25, 13, true],
  ])("Generate.06 the limit: with %i Atoms in the larger layout, sharing %i points is a look-alike: %s", (n, k, alike) => {
    const [a, b] = [line(n), line(k)];
    expect(sharedPoints(a, b)).toBe(k);
    expect(lookAlike(a, b)).toBe(alike);
    expect(lookAlike(b, a)).toBe(alike);
  });
});
