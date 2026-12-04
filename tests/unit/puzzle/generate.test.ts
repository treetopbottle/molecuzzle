import { expect, test } from "vitest";
import { findLayout } from "../../../src/puzzle/generate.ts";
import { findSlots } from "../../../src/puzzle/grid.ts";
import { solve } from "../../../src/puzzle/solver.ts";

test("Generate.01 finds the layout of Acetonitrile on which it is the only solution, its Atoms with their hydrogens", () => {
  expect(findLayout("CH3-C C#N", { tries: 2000, maxRows: 3, maxCols: 3, seed: 1 })).toEqual({
    rows: 1, cols: 3,
    atoms: [["N", 0, 0, 0], ["C", 0, 1, 0], ["C", 0, 2, 3]],
    solution: [[0, 1, 3], [1, 2, 1]],
  });
});

test("Generate.01 Halothane's labels have halogens after their hydrogens, and its Atoms have them in a fifth field", () => {
  expect(findLayout("CF3-CHBrCl", { tries: 2000, maxRows: 3, maxCols: 3, seed: 1 })).toEqual({
    rows: 1, cols: 2,
    atoms: [["C", 0, 0, 1, ["Br", "Cl"]], ["C", 0, 1, 0, ["F", "F", "F"]]],
    solution: [[0, 1, 1]],
  });
});

test("Generate.01 the halogens of a label may be in any order, and its Atom lists them in alphabetical order: CHClBr", () => {
  const layout = findLayout("CF3-CHClBr", { tries: 2000, maxRows: 3, maxCols: 3, seed: 1 });
  expect(layout?.atoms.map(a => a[4])).toEqual([["Br", "Cl"], ["F", "F", "F"]]);
});

// Five of plan 15's Puzzles, with their Bonds, seed, and the same Bonds with
// each halogen written as a hydrogen, whose labels stay apart. Sucralose takes
// up to 18 s, so it is run by hand.
test.each([
  ["Fluorouracil", 1,
    "NH:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-CF:5 CF:5=CH:6 CH:6-NH:1",
    "NH:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-CH:5f CH:5f=CH:6 CH:6-NH:1"],
  ["Trichloroisocyanuric acid", 1,
    "NCl:1-C:2 C:2=O:2 C:2-NCl:3 NCl:3-C:4 C:4=O:4 C:4-NCl:5 NCl:5-C:6 C:6=O:6 C:6-NCl:1",
    "NH:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-NH:5 NH:5-C:6 C:6=O:6 C:6-NH:1"],
  ["Halomon", 1,
    "CH2:1=CCl:2 CCl:2-CCl:3 CCl:3-CH2Br:m CCl:3-CH2:4 CH2:4-CH2:5 CH2:5-CHBr:6 CHBr:6-CCl:7 CCl:7-CH3:8 CCl:7-CH3:m",
    "CH2:1=CH:2 CH:2-CH:3 CH:3-CH3:mb CH:3-CH2:4 CH2:4-CH2:5 CH2:5-CH2:6 CH2:6-CH:7 CH:7-CH3:8 CH:7-CH3:m"],
  ["Pipobroman", 1,
    "CH2Br:a-CH2:b CH2:b-C:c C:c=O:c C:c-N:1 N:1-CH2:2 CH2:2-CH2:3 CH2:3-N:4 N:4-CH2:5 CH2:5-CH2:6 CH2:6-N:1 N:4-C:d C:d=O:d C:d-CH2:e CH2:e-CH2Br:f",
    "CH3:a-CH2:b CH2:b-C:c C:c=O:c C:c-N:1 N:1-CH2:2 CH2:2-CH2:3 CH2:3-N:4 N:4-CH2:5 CH2:5-CH2:6 CH2:6-N:1 N:4-C:d C:d=O:d C:d-CH2:e CH2:e-CH3:f"],
  ["Idoxuridine", 1,
    "N:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-CI:5 CI:5=CH:6 CH:6-N:1 N:1-CH:1p CH:1p-O:r CH:1p-CH2:2p CH2:2p-CH:3p CH:3p-OH:3 CH:3p-CH:4p CH:4p-O:r CH:4p-CH2:5 CH2:5-OH:5",
    "N:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-CH:5i CH:5i=CH:6 CH:6-N:1 N:1-CH:1p CH:1p-O:r CH:1p-CH2:2p CH2:2p-CH:3p CH:3p-OH:3 CH:3p-CH:4p CH:4p-O:r CH:4p-CH2:5 CH2:5-OH:5"],
])("Generate.01 %s, at seed %i, has the layout of its Bonds with each halogen written as a hydrogen, and its halogens", (_, seed, bonds, asHydrogens) => {
  const layout = findLayout(bonds, { seed }), plain = findLayout(asHydrogens, { seed });
  if (!layout || !plain) throw new Error("no layout");
  expect(layout.rows).toBe(plain.rows);
  expect(layout.cols).toBe(plain.cols);
  expect(layout.solution).toEqual(plain.solution);
  expect(layout.atoms.map(([el, r, c, h, halogens = []]) => [el, r, c, h + halogens.length])).toEqual(plain.atoms);
  expect(layout.atoms.some(a => a[4])).toBe(true);
}, 20_000); // each runs the search twice: Idoxuridine takes about 4 s

test("Generate.03 finds a layout of Caffeine, with its two rings, in 200 tries: at most 6 by 5, and its one solution is these Bonds", () => {
  const layout = findLayout("N:1-C:2 C:2=O:2 C:2-N:3 N:3-C:4 C:4=C:5 C:5-C:6 C:6=O:6 C:6-N:1 C:4-N:9 N:9=CH:8 CH:8-N:7 N:7-C:5 N:1-CH3:a N:3-CH3:b N:7-CH3:c", { tries: 200, seed: 1 });
  if (!layout) throw new Error("no layout of Caffeine");
  expect(layout.rows).toBeLessThanOrEqual(6);
  expect(layout.cols).toBeLessThanOrEqual(5);
  const atoms = layout.atoms.map(([el, r, c, h]) => ({ el, r, c, h }));
  const slots = findSlots(atoms), solutions = solve(atoms, 2);
  expect(solutions).toHaveLength(1);
  const made = slots.flatMap((e, k) => (solutions[0][k] ? [[e.a, e.b, solutions[0][k]].join()] : []));
  expect(made.sort()).toEqual(layout.solution.map(String).sort());
  expect(atoms.map(a => a.el + a.h).sort()).toEqual(["C0", "C0", "C0", "C0", "C1", "C3", "C3", "C3", "N0", "N0", "N0", "N0", "O0", "O0"]);
});

test("Generate.01 Atoms with the same label are told apart by a name after `:`", () => {
  const layout = findLayout("OH:a-CH2:a CH2:a-CH CH-OH:b CH-CH2:b CH2:b-OH:c", { tries: 2000, seed: 1 });
  if (!layout) throw new Error("no layout");
  expect(layout.atoms.map(([el, , , h]) => el + h).sort()).toEqual(["C1", "C2", "C2", "O1", "O1", "O1"]);
  expect(layout.solution).toHaveLength(5);
});

test("Generate.01 the same seed gives the same layout", () => {
  const options = { tries: 300, maxRows: 4, maxCols: 4, seed: 7 };
  const layout = findLayout("CH3-C C=O C-OH", options);
  expect(layout).not.toBeNull();
  expect(findLayout("CH3-C C=O C-OH", options)).toEqual(layout);
});

test("Generate.02 a Bond it can't read stops it: CH3-C C~N", () => {
  expect(() => findLayout("CH3-C C~N")).toThrow("can't read C~N");
  expect(() => findLayout("CH3-C C-")).toThrow("can't read C-");
});

test.each([
  ["CH3-Xx", "an Element the game doesn't have"],
  ["Xx-CH3", "an Element the game doesn't have, first"],
  ["CH3-constructor", "a label that isn't one"],
  ["C2-O", "a count with no H"],
  ["CH1-C", "a count of 1, which a formula doesn't write"],
  ["CH3-C:", "a `:` with no name"],
  ["H-C", "H as an Element"],
  ["HH-C", "H as an Element, with a hydrogen"],
  ["Cl-CH3", "Cl as an Element, with a valence of 1"],
  ["CH3-I", "I as an Element, with a valence of 1"],
  ["F-OH", "F as an Element, with a valence of 1"],
  ["CH4-C", "hydrogens that leave the Atom no room for a Bond"],
  ["CCl4-CH3", "halogens that leave the Atom no room for a Bond"],
  ["CH2Cl2-CH3", "hydrogens and halogens that leave the Atom no room for a Bond"],
  ["OHF-CH3", "a hydrogen and a halogen that leave O no room for a Bond"],
  ["CH3-CClH2", "hydrogens after its halogens"],
  ["CF2F-CH3", "a halogen written twice"],
  ["CClBrCl-CH3", "a halogen written twice, apart"],
  ["C-OH2", "hydrogens that leave the Atom no room for a Bond, second"],
])("Generate.02 a Bond with %s, %s, stops it", bond => {
  expect(() => findLayout(bond)).toThrow(`can't read ${bond}`);
});

test("Generate.02 Bonds that don't give each Atom its valence give no layout: C─O in Acetic acid, or a second Bond on its OH", () => {
  expect(findLayout("CH3-C C-O C-OH", { tries: 2000, maxRows: 3, maxCols: 3, seed: 1 })).toBeNull();
  expect(findLayout("CH3-C C=O C=OH", { tries: 2000, maxRows: 3, maxCols: 3, seed: 1 })).toBeNull();
});

test("Generate.02 no layout with exactly one solution gives null", () => {
  expect(findLayout("CH3-C C#N", { tries: 100, maxRows: 1, maxCols: 1, seed: 1 })).toBeNull();
});
