import { describe, expect, test } from "vitest";
import { readSmiles, SmilesError } from "../../../src/puzzle/smiles.ts";
import { findLayout } from "../../../src/puzzle/generate.ts";
import { PUZZLES } from "../../../src/puzzle/puzzles.ts";

/** The reason that readSmiles gives, and checks that it throws a SmilesError with that reason in its message. */
function reason(smiles: string): string {
  try {
    readSmiles(smiles);
  } catch (e) {
    if (!(e instanceof SmilesError)) throw e;
    expect(e.message).toBe(`can't read ${smiles}: ${e.reason}`);
    return e.reason;
  }
  throw new Error(`${smiles} was read`);
}

describe("Generate.04 readSmiles", () => {
  test.each([
    ["Acetic acid", "CC(=O)O", "CH3:1-C:2 C:2=O:3 C:2-OH:4", "C2H4O2", 4],
    ["Cyclohexene", "C1CC=CCC1", "CH2:1-CH2:2 CH2:2-CH:3 CH:3=CH:4 CH:4-CH2:5 CH2:5-CH2:6 CH2:6-CH2:1", "C6H10", 6],
    ["Alanine", "C[C@@H](C(=O)O)N", "CH3:1-CH:2 CH:2-C:3 C:3=O:4 C:3-OH:5 CH:2-NH2:6", "C3H7NO2", 6],
    ["Halothane", "FC(F)(F)C(Cl)Br", "CF3:1-CHBrCl:2", "C2HBrClF3", 2],
  ])("Generate.04 %s, %s, gives its Bonds, its formula and its Atoms on the Grid", (_, smiles, bonds, formula, atoms) => {
    expect(readSmiles(smiles)).toEqual({ bonds, formula, atoms });
  });

  test("Generate.04 a ring number with %, as in %10", () => {
    expect(readSmiles("C%10CC%10").bonds).toBe("CH2:1-CH2:2 CH2:2-CH2:3 CH2:3-CH2:1");
  });

  test("Generate.04 a Bond sign before a ring number, at either end", () => {
    expect(readSmiles("C=1CCCCC1").bonds).toBe("CH:1-CH2:2 CH2:2-CH2:3 CH2:3-CH2:4 CH2:4-CH2:5 CH2:5-CH:6 CH:6=CH:1");
    expect(readSmiles("C1CCCCC=1").bonds).toBe("CH:1-CH2:2 CH2:2-CH2:3 CH2:3-CH2:4 CH2:4-CH2:5 CH2:5-CH:6 CH:6=CH:1");
    expect(readSmiles("C=1CCCCC=1").bonds).toBe("CH:1-CH2:2 CH2:2-CH2:3 CH2:3-CH2:4 CH2:4-CH2:5 CH2:5-CH:6 CH:6=CH:1");
  });

  test("Generate.04 two rings that close on one Atom, and a ring number used again", () => {
    // Bicyclo[2.1.0]pentane: rings 1 and 2 both close on its CH 5.
    expect(readSmiles("C1CC2CC12").bonds).toBe("CH2:1-CH2:2 CH2:2-CH:3 CH:3-CH2:4 CH2:4-CH:5 CH:5-CH2:1 CH:5-CH:3");
    // Spiro[2.2]pentane: ring 1 closes on its C 3, and ring 2 opens there.
    expect(readSmiles("C1CC12CC2").bonds).toBe("CH2:1-CH2:2 CH2:2-C:3 C:3-CH2:1 C:3-CH2:4 CH2:4-CH2:5 CH2:5-C:3");
    expect(readSmiles("C1CC1C1CC1").bonds).toBe("CH2:1-CH2:2 CH2:2-CH:3 CH:3-CH2:1 CH:3-CH:4 CH:4-CH2:5 CH2:5-CH2:6 CH2:6-CH:4");
  });

  test("Generate.04 an [H] is a hydrogen of its Atom: Formic acid, [H]C(=O)O", () => {
    expect(readSmiles("[H]C(=O)O")).toEqual({ bonds: "CH:1=O:2 CH:1-OH:3", formula: "CH2O2", atoms: 3 });
  });

  test("Generate.04 the marks of stereochemistry are left out, and / and \\ are single Bonds", () => {
    expect(readSmiles("C/C=C\\C").bonds).toBe("CH3:1-CH:2 CH:2=CH:3 CH:3-CH3:4");
    expect(readSmiles("C[C@H](O)CC").bonds).toBe("CH3:1-CH:2 CH:2-OH:3 CH:2-CH2:4 CH2:4-CH3:5");
    // Before a ring number, / and \ count as no Bond sign.
    expect(readSmiles("C=1CC/1").bonds).toBe("CH:1-CH2:2 CH2:2-CH:3 CH:3=CH:1");
    expect(readSmiles("C/1CC=1").bonds).toBe("CH:1-CH2:2 CH2:2-CH:3 CH:3=CH:1");
  });

  test("Generate.04 a triple Bond, a Bond sign for a single Bond, and Elements in brackets", () => {
    expect(readSmiles("CC#N").bonds).toBe("CH3:1-C:2 C:2#N:3");
    expect(readSmiles("C-C").bonds).toBe("CH3:1-CH3:2");
    expect(readSmiles("[CH3][OH]")).toEqual({ bonds: "CH3:1-OH:2", formula: "CH4O", atoms: 2 });
  });

  test("Generate.04 the halogens of an Atom are in alphabetical order, each with its count", () => {
    expect(readSmiles("ICC(Br)(Br)Cl")).toEqual({ bonds: "CH2I:1-CBr2Cl:2", formula: "C2H2Br2ClI", atoms: 2 });
  });

  test("Generate.04 an Atom with no hydrogens and no halogens, and S", () => {
    expect(readSmiles("CSSC")).toEqual({ bonds: "CH3:1-S:2 S:2-S:3 S:3-CH3:4", formula: "C2H6S2", atoms: 4 });
    expect(readSmiles("O=C=O")).toEqual({ bonds: "O:1=C:2 C:2=O:3", formula: "CO2", atoms: 3 });
  });

  // Their SMILES from PubChem, as copied on 2026-12-05 (decision 0040).
  test.each([
    ["Acetic acid", "CC(=O)O"],
    ["Glycine", "C(C(=O)O)N"],
    ["Morpholine", "C1COCCN1"],
    ["Fluorouracil", "C1=C(C(=O)NC(=O)N1)F"],
    ["Glucose", "C([C@@H]1[C@H]([C@@H]([C@H](C(O1)O)O)O)O)O"],
    ["Halomon", "CC(C)([C@@H](CC[C@@](CBr)(C(=C)Cl)Cl)Br)Cl"],
    ["Biotin", "C1[C@H]2[C@@H]([C@@H](S1)CCCCC(=O)O)NC(=O)N2"],
  ])("Generate.04 %s from PubChem gives the Puzzle's formula and its count of Atoms", (name, smiles) => {
    const puzzle = PUZZLES.find(p => p.name === name);
    if (!puzzle) throw new Error(`no Puzzle ${name}`);
    const { formula, atoms } = readSmiles(smiles);
    expect({ formula, atoms }).toEqual({ formula: puzzle.formula, atoms: puzzle.atoms.length });
  });

  test("Generate.04 the Bonds of Halothane's SMILES give findLayout's layout of Generate.01's example", () => {
    const { bonds } = readSmiles("FC(F)(F)C(Cl)Br");
    expect(findLayout(bonds, { tries: 2000, maxRows: 3, maxCols: 3, seed: 1 })).toEqual({
      rows: 1, cols: 2,
      atoms: [["C", 0, 0, 1, ["Br", "Cl"]], ["C", 0, 1, 0, ["F", "F", "F"]]],
      solution: [[0, 1, 1]],
    });
  });
});

describe("Generate.05 SMILES that readSmiles can't read", () => {
  test.each([
    ["c1ccccc1", "aromatic atom c"],
    ["C[nH]C", "aromatic atom [nH]"],
    ["Cn", "aromatic atom n"],
    ["[NH4+]", "atom [NH4+]"],
    ["[13CH4]", "atom [13CH4]"],
    ["[ClH]", "atom [ClH]"],
    ["CP", "Element P"],
    ["C[Si]", "Element Si"],
    ["X", "Element X"],
    ["CCO.O", "more than one Molecule"],
    ["C~C", "character ~ at 2"],
    ["C*", "character * at 2"],
    ["C:C", "character : at 2"],
    ["CH", "character H at 2"],
    ["Ca", "character a at 2"],
    ["C)C", "character ) at 2"],
    ["=C", "character = at 1"],
    ["(C)", "character ( at 1"],
    ["C=", "character = at 2"],
    ["C=(C)C", "character = at 2"],
    ["C==C", "character = at 2"],
    ["C11", "character 1 at 3"],
    ["C1C1", "character 1 at 4"],
    ["C%1C", "character % at 2"],
    ["C%", "character % at 2"],
    ["1CC1", "character 1 at 1"],
    ["C(C", "branch not closed"],
    ["C[CH", "bracket not closed"],
    ["C[C[C]", "bracket not closed"],
    ["C1CC", "ring 1 not closed"],
    ["C=1CC-1", "ring 1 has two kinds of Bond"],
  ])("Generate.05 %s gives \"%s\"", (smiles, expected) => {
    expect(reason(smiles)).toBe(expected);
  });

  test.each([
    ["ClCl", "Cl 1 isn't on an Atom of the Grid with a single Bond"],
    ["C=Cl", "Cl 2 isn't on an Atom of the Grid with a single Bond"],
    ["CCl(C)C", "Cl 2 isn't on an Atom of the Grid with a single Bond"],
    ["F", "F 1 isn't on an Atom of the Grid with a single Bond"],
    ["[H][H]", "H 1 isn't on an Atom of the Grid with a single Bond"],
    ["CS(=O)(=O)C", "S 2 has 6 Bonds, not 2"],
    ["[NH3]C", "N 1 has 4 Bonds, not 3"],
    ["C[CH]C", "C 2 has 3 Bonds, not 4"],
    ["[O][O]", "O 1 has 1 Bond, not 2"],
    ["C", "one Atom on the Grid"],
    ["O", "one Atom on the Grid"],
    ["ClC(Cl)(Cl)Cl", "one Atom on the Grid"],
    ["", "no Atom on the Grid"],
  ])("Generate.05 the Molecule of %s gives \"%s\"", (smiles, expected) => {
    expect(reason(smiles)).toBe(expected);
  });

  test("Generate.05 it stops at the first problem: a halogen's before an Atom's Bonds", () => {
    expect(reason("C(Cl)=Cl")).toBe("Cl 3 isn't on an Atom of the Grid with a single Bond");
    expect(reason("S(C)(C)C=Cl")).toBe("Cl 5 isn't on an Atom of the Grid with a single Bond");
    expect(reason("c1ccccc1~")).toBe("aromatic atom c");
    // Every Atom is checked for too many Bonds before any is checked for too few.
    expect(reason("C[CH]CS(=O)(=O)C")).toBe("S 4 has 6 Bonds, not 2");
  });
});
