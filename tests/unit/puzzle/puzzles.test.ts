import { describe, expect, test } from "vitest";
import { COLLECTIONS, PUZZLES } from "../../../src/puzzle/puzzles.ts";
import { ELEMENTS } from "../../../src/puzzle/elements.ts";
import { solve } from "../../../src/puzzle/solver.ts";
import { createGame } from "../../../src/puzzle/game.ts";
import { difficulty } from "../../../src/puzzle/difficulty.ts";
import { schemaErrors } from "../../helpers/schemas.ts";
import { atomCount, formulaCount } from "../../helpers/formula.ts";
import { HALOTHANE, PUZZLE_SYMBOLS } from "../../helpers/puzzles.ts";

describe("Puzzle.01 the puzzles", () => {
  test("Puzzle.09 each Bond Budget is the Bonds of its solution, and half of what its Atoms need", () => {
    const bondBudgets = PUZZLES.map(p => {
      const game = createGame(p), needs = game.atoms.reduce((t, _, i) => t + game.remaining(i), 0);
      expect(game.bondBudget).toBe(p.solution.reduce((t, [, , n]) => t + n, 0));
      expect(game.bondBudget * 2).toBe(needs);
      return game.bondBudget;
    });
    expect(bondBudgets[4]).toBe(4); // Acetic acid
    expect(bondBudgets).toHaveLength(101);
  });

  test("Puzzle.05, Puzzle.11 are the 101 of the spec's tables, with their difficulty, in the order of their Collections", () => {
    expect(PUZZLES.map(p => `${p.name} ${p.formula} ${difficulty(p)}`)).toEqual([
      "Ethanol C2H6O 2",
      "Ethylene C2H4 1",
      "Nitrogen N2 1",
      "Carbon dioxide CO2 2",
      "Acetic acid C2H4O2 3",
      "Lactic acid C3H6O3 8",
      "Menthol C10H20O 20",
      "Limonene C10H16 16",
      "Ascorbic acid C6H8O6 24",
      "Trichloroisocyanuric acid C3Cl3N3O3 15",
      "Diallyl disulfide C6H10S2 16",
      "Allyl isothiocyanate C4H5NS 8",
      "Oxalic acid C2H2O4 8",
      "2-Acetyl-1-pyrroline C6H9NO 11",
      "Furaneol C6H8O3 12",
      "Sorbic acid C6H8O2 13",
      "Malic acid C4H6O5 17",
      "Isoamyl acetate C7H14O2 17",
      "Theobromine C7H8N4O2 20",
      "Tartaric acid C4H6O6 21",
      "Linalool C10H18O 22",
      "Caffeine C8H10N4O2 24",
      "Quinic acid C7H12O6 25",
      "Citric acid C6H8O7 27",
      "Beta-Ionone C13H20O 29",
      "Nootkatone C15H22O 32",
      "Acetonitrile C2H3N 2",
      "Oxalyl chloride C2Cl2O2 3",
      "N,N-Dimethylformamide C3H7NO 4",
      "Maleic anhydride C4H2O3 7",
      "Ethyl acetate C4H8O2 8",
      "Morpholine C4H9NO 9",
      "Cyclohexene C6H10 9",
      "Triethylamine C6H15N 12",
      "Acetic anhydride C4H6O3 12",
      "Tromethamine C4H11NO3 16",
      "Dithiothreitol C4H10O2S2 16",
      "Meldrum's acid C6H8O4 16",
      "Diazabicycloundecene C9H16N2 18",
      "Dicyclohexylcarbodiimide C13H22N2 31",
      "EDTA C10H16N2O8 52",
      "Glycine C2H5NO2 7",
      "Alanine C3H7NO2 8",
      "Serine C3H7NO3 12",
      "Cysteine C3H7NO2S 12",
      "Thymine C5H6N2O2 12",
      "Glutamic acid C5H9NO4 21",
      "Lysine C6H14N2O2 21",
      "Biotin C10H16N2O3S 32",
      "Thymidine C10H14N2O5 33",
      "Cystine C6H12N2O4S2 34",
      "Pantothenic acid C9H17NO5 35",
      "Uridine C9H12N2O6 36",
      "Carnosine C9H14N4O3 37",
      "Tetraglycine C8H14N4O5 43",
      "Glutathione C10H17N3O6S 52",
      "Fluorouracil C4H3FN2O2 11",
      "Ethosuximide C7H11NO2 16",
      "Metformin C4H11N5 17",
      "Penicillamine C5H11NO2S 17",
      "Halomon C10H15Br2Cl3 21",
      "Acetylcysteine C5H9NO3S 21",
      "Gabapentin C9H17NO2 24",
      "Pipobroman C10H16Br2N2O2 26",
      "Captopril C9H15NO3S 29",
      "Idoxuridine C9H11IN2O5 32",
      "Ribavirin C8H12N4O5 33",
      "Miglustat C10H21NO4 36",
      "Disulfiram C10H20N2S4 39",
      "Streptozotocin C8H15N3O7 42",
      "Oseltamivir C16H28N2O4 55",
      "Glycerol C3H8O3 11",
      "Erythritol C4H10O4 16",
      "Deoxyribose C5H10O4 17",
      "Ribose C5H10O5 19",
      "Xylitol C5H12O5 21",
      "Glucose C6H12O6 24",
      "Fructose C6H12O6 24",
      "Glucuronic acid C6H10O7 25",
      "Sorbitol C6H14O6 29",
      "N-Acetylglucosamine C8H15NO6 33",
      "Sucralose C12H19Cl3O8 45",
      "N-Acetylneuraminic acid C11H19NO9 51",
      "Sucrose C12H22O11 57",
      "Picrocrocin C16H26O7 57",
      "Lactose C12H22O11 57",
      "1,4-Benzoquinone C6H4O2 11",
      "Frontalin C8H14O2 11",
      "Gamma-Aminobutyric acid C4H9NO2 12",
      "Geosmin C12H22O 23",
      "9-Oxodecenoic acid C10H16O3 30",
      "Jasmonic acid C12H18O3 33",
      "Kainic acid C10H15NO4 33",
      "Civetone C17H30O 42",
      "Abscisic acid C15H20O4 43",
      "Bombykol C16H30O 43",
      "Retinol C20H30O 51",
      "Domoic acid C15H21NO6 55",
      "Mugineic acid C12H20N2O8 58",
      "Prostaglandin E2 C20H32O5 67",
      "Anandamide C22H37NO2 69",
    ]);
    expect(new Set(PUZZLES.map(p => p.id)).size).toBe(PUZZLES.length);
  });

  test("Puzzle.11 the Collections, in order, with the numbers of their Puzzles", () => {
    let n = 0;
    expect(COLLECTIONS.map(c => `${c.name} ${n + 1}-${(n += c.puzzles.length)}`)).toEqual([
      "Everyday molecules 1-11",
      "Kitchen and fruit 12-26",
      "In the lab 27-41",
      "Building blocks of life 42-56",
      "Medicine cabinet 57-71",
      "Sugars 72-86",
      "Nature's signals 87-101",
    ]);
  });

  test("Puzzle.11 every Puzzle is in exactly one Collection, every Collection has a Puzzle, and PUZZLES is the Puzzles of the Collections in order", () => {
    expect(COLLECTIONS.every(c => c.puzzles.length > 0)).toBe(true);
    const all = COLLECTIONS.flatMap(c => c.puzzles);
    expect(new Set(all).size).toBe(all.length);
    expect(PUZZLES).toEqual(all);
    PUZZLES.forEach((p, i) => expect(p).toBe(all[i]));
  });

  test("Puzzle.11 the Puzzles of Everyday molecules say what they teach, as in the spec's table, and no other Puzzle does", () => {
    expect(COLLECTIONS[0].puzzles.map(p => p.teaches)).toEqual([
      "single bonds",
      "a double bond",
      "a triple bond",
      "two double bonds on one atom",
      "where the double bond goes",
      "a slot that stays empty",
      "a ring",
      "a ring with a double bond",
      "double bonds in a ring and on it",
      "halogens on the atoms",
      "sulfur",
    ]);
    expect(COLLECTIONS.slice(1).flatMap(c => c.puzzles).filter(p => "teaches" in p)).toEqual([]);
  });

  test("Puzzle.01 every Puzzle of Everyday molecules has a difficulty of at most 25", () => {
    expect(COLLECTIONS[0].name).toBe("Everyday molecules");
    expect(Math.max(...COLLECTIONS[0].puzzles.map(difficulty))).toBeLessThanOrEqual(25);
  });

  test("Puzzle.01 in every Collection after the first, the difficulty never goes down", () => {
    for (const c of COLLECTIONS.slice(1)) {
      const scores = c.puzzles.map(difficulty);
      expect(scores, c.name).toEqual([...scores].sort((a, b) => a - b));
    }
  });

  describe.each(PUZZLES)("$name", p => {
    const atoms = p.atoms.map(([el, r, c, h, halogens = []]) => ({ el, r, c, h, halogens }));

    test("is a Puzzle, as its schema says", () => {
      expect(schemaErrors("puzzle.schema.json", p)).toEqual([]);
    });

    test("Puzzle.07 gives exactly the Atoms, hydrogens and halogens of its formula, each Atom on its own grid point, in reading order, with room for a Bond", () => {
      expect(atomCount(p)).toEqual(formulaCount(p.formula));
      expect(atoms.every(a => PUZZLE_SYMBOLS.includes(a.el) && a.r >= 0 && a.r < p.rows && a.c >= 0 && a.c < p.cols)).toBe(true);
      expect(atoms.every(a => ELEMENTS[a.el].valence - a.h - a.halogens.length >= 1)).toBe(true);
      expect(atoms.every(a => a.halogens.join() === [...a.halogens].sort().join())).toBe(true);
      expect(new Set(atoms.map(a => `${a.r},${a.c}`)).size).toBe(atoms.length);
      expect(atoms.every((a, i) => i === 0 || a.r > atoms[i - 1].r || (a.r === atoms[i - 1].r && a.c > atoms[i - 1].c))).toBe(true);
    });

    test("Puzzle.04 has a Grid of at most 6 rows and 5 columns", () => {
      expect(p.rows).toBeLessThanOrEqual(6);
      expect(p.cols).toBeLessThanOrEqual(5);
    });

    test("has exactly one solution, with its hydrogens and halogens, the one it shows", () => {
      const solutions = solve(atoms, 2);
      expect(solutions).toHaveLength(1);
      expect(createGame(p, { bonds: p.solution }).order).toEqual(solutions[0]);
    });
  });

  test("Puzzle.04 Glucose, Citric acid, N-Acetylglucosamine and N-Acetylneuraminic acid have Grids of 3 rows and 5 columns, 6 rows and 3 columns, 5 rows and 5 columns, and 6 rows and 5 columns", () => {
    const [glucose, citric, glcnac, neuraminic] = [PUZZLES[76], PUZZLES[23], PUZZLES[80], PUZZLES[82]];
    expect([glucose.name, glucose.rows, glucose.cols]).toEqual(["Glucose", 3, 5]);
    expect([citric.name, citric.rows, citric.cols]).toEqual(["Citric acid", 6, 3]);
    expect([glcnac.name, glcnac.rows, glcnac.cols]).toEqual(["N-Acetylglucosamine", 5, 5]);
    expect([neuraminic.name, neuraminic.rows, neuraminic.cols]).toEqual(["N-Acetylneuraminic acid", 6, 5]);
  });

  test("Puzzle.07 an Atom has its halogens in a fifth field, of 1 to 3, and its Element never has a valence of 1, as the schema says", () => {
    expect(schemaErrors("puzzle.schema.json", HALOTHANE)).toEqual([]);
    const withAtom = (atom: unknown[]) => ({ ...HALOTHANE, atoms: [atom, HALOTHANE.atoms[1]] });
    expect(schemaErrors("puzzle.schema.json", withAtom(["F",0,0,0]))).not.toEqual([]);
    expect(schemaErrors("puzzle.schema.json", withAtom(["C",0,0,0,[]]))).not.toEqual([]);
    expect(schemaErrors("puzzle.schema.json", withAtom(["C",0,0,0,["I","I","I","I"]]))).not.toEqual([]);
    expect(schemaErrors("puzzle.schema.json", withAtom(["C",0,0,0,["H"]]))).not.toEqual([]);
  });

  test("Puzzle.07 Acetic acid's Atoms are an O with no hydrogens, a C with 3, a C with none and an O with 1", () => {
    expect(PUZZLES[4].atoms.map(([el, , , h]) => `${el} ${h}`)).toEqual(["O 0", "C 3", "C 0", "O 1"]);
  });
});
