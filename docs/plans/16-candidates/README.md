# 16: A tool that turns candidate Molecules into Puzzles

Status: Draft

The vision is hundreds of Puzzles. After plan 15 there are 36. Each new Puzzle now starts with someone writing its Bonds by hand, such as `CH3:a-C:1 C:1=O:1 ...`. Then they run `scripts/generate.ts` with a few seeds and check by a script that isn't kept that the layout is unlike the others ([decision 0020](../../decisions.md#0020)). That is slow, and a Bond written wrong is easy to miss.

This plan adds `scripts/candidates.ts`. It reads a file of candidate Molecules, each with its name and its SMILES. SMILES is the text form of a Molecule that every chemistry database gives, such as `CC(=O)O` for Acetic acid. For each candidate the tool works out the Bonds, searches for a layout with several seeds and checks that the layout is unlike the Puzzles. It prints a table of the results and, for each candidate that passes, an entry ready for `src/puzzle/puzzles.ts`. Someone still picks the candidates and writes each fact ([decision 0037](../../decisions.md#0037)).

The backlog has no item for this. It was asked for on 2026-12-04, to get to about 100 Puzzles.

## Scope

Covers:

- Puzzle: Generate.04 (reading SMILES), Generate.05 (SMILES that can't be read), Generate.06 (how alike two layouts are), Generate.07 (the candidates and the seeds), Generate.08 (the report and the entries). All are new rules in the section Generate.
- `README.md`: the line "New Puzzle" names the tool.
- `docs/architecture.md`: the new files and what uses them.

Left out:

- New Puzzles. The tool is for later plans, which add Puzzles in batches as plans 09 and 15 did. Each batch still needs its candidates and its facts, checked against a source.
- A test that no two Puzzles are alike. It stays in the backlog. Under the count of Generate.06, Cystine and Glutathione share 10 points, one more than decision 0020 allows. And large layouts often share 9 points with another by chance. For example, a layout of Pantetheine shares 9 with Pantothenic acid, with Carnosine and with Prostaglandin E2. So the limit of 9 may have to change as the list grows. The tool reports the count and uses the limit of decision 0020 until then.
- A difficulty from a solver that plays like a Player. It stays in the backlog. The report could get a column for it later.
- Aromatic SMILES, charges and Elements with more than one valence. The game has none of these.
- Fetching SMILES from a database by name. The developer copies them into the file. PubChem's SMILES have no aromatic atoms, so they can be used as they are.

## Design

### Reading SMILES

A new `src/puzzle/smiles.ts` has `readSmiles(text: string): { bonds: string; formula: string; atoms: number }`. `bonds` are the Bonds in the format of `findLayout` ([Generate.01](../../spec/puzzle.md#generate)). `formula` is the Molecule's formula in the order of the Puzzles: C, then H, then the other Elements in alphabetical order, such as `C10H15Br2Cl3`. `atoms` counts the Atoms on the Grid. If it can't read the SMILES, it throws "can't read <SMILES>: <reason>". It reads this part of SMILES:

- Atoms: `C`, `N`, `O`, `S`, `F`, `Cl`, `Br` and `I`, and the same in brackets with a count of hydrogens, such as `[C@@H]` or `[NH2]`.
- Bonds: `-`, `=` and `#`, and no sign for a single Bond.
- Branches in `(` and `)`, and ring closures with a digit or `%` and two digits.
- The marks of stereochemistry, `@`, `@@`, `/` and `\`, are left out. The game has none.

An Atom outside brackets gets as many hydrogens as its valence leaves. An Atom in brackets has the hydrogens it says. Every halogen goes onto the Atom it is bonded to, as its halogens. So `FC(F)(F)C(Cl)Br` is Halothane, `CF3:1-CHBrCl:2`.

Each Atom on the Grid gets a label of its Element, its hydrogens and its halogens, as in Generate.01. After it comes `:` and its number among the Atoms on the Grid, counted from 1 in the order of the SMILES. The Bonds are listed in the order in which the SMILES makes them. A ring's Bond is made when the ring closes. Examples:

| Molecule | SMILES | Bonds |
|---|---|---|
| Acetic acid | `CC(=O)O` | `CH3:1-C:2 C:2=O:3 C:2-OH:4` |
| Cyclohexene | `C1CC=CCC1` | `CH2:1-CH2:2 CH2:2-CH:3 CH:3=CH:4 CH:4-CH2:5 CH2:5-CH2:6 CH2:6-CH2:1` |
| Alanine | `C[C@@H](C(=O)O)N` | `CH3:1-CH:2 CH:2-C:3 C:3=O:4 C:3-OH:5 CH:2-NH2:6` |
| Halothane | `FC(F)(F)C(Cl)Br` | `CF3:1-CHBrCl:2` |

It throws for SMILES that the game can't have, with the reason:

- an aromatic atom, such as `c1ccccc1`: "aromatic atom c"
- a charge, an isotope or `*`, such as `[NH4+]`: "can't read [NH4+]"
- an Element the game doesn't have, such as `P`: "Element P"
- two Molecules, such as `CCO.O`: "more than one Molecule"
- an Atom with more Bonds than its valence, such as the S of `CS(=O)(=O)C`: "S 2 has 6 Bonds, not 2"
- an Atom in brackets whose hydrogens and Bonds aren't its valence, such as `C[CH]C`: "C 2 has 3 Bonds, not 4". Its hydrogens count as Bonds.
- a halogen or an H that isn't on an Atom of the Grid with a single Bond, such as `ClCl`, `[H]C` or `C=Cl`: "Cl 1 isn't on an Atom of the Grid"
- an Atom with more than 3 halogens, or a ring that isn't closed, or brackets that don't match

The number after the Element in a reason is the Atom's place in the SMILES, counted from 1 over all its atoms.

### How alike two layouts are

A new `src/puzzle/alike.ts` has `sharedPoints(a, b): number`. It takes the `atoms` of two Puzzles. It turns and flips `b` in all 8 ways and shifts it to every place where an Atom of `b` lies on an Atom of `a`. For each it counts the points where both have an Atom of the same need. The need is the valence minus the hydrogens and halogens ([decision 0036](../../decisions.md#0036)). It returns the highest count. A script that isn't kept measured in this way that the six Puzzles of plan 15 share at most 9 points with any other Puzzle. Examples, measured on the 36 Puzzles:

- Glucose and Sucrose share 9 points.
- A Puzzle turned a quarter and flipped shares all its points with itself.
- Acetonitrile and Acetic acid share 2 points.

All 630 pairs of the 36 take about 1 s.

### The candidates script

`node scripts/candidates.ts <file> [seeds]` reads the file. Each line is a name, a tab and a SMILES. Blank lines and lines that start with `#` are skipped. For each candidate it:

1. Reads the SMILES with `readSmiles`. If that throws, the result is the reason.
2. Works out the id. It is the name in lower case, with each run of other characters than letters and digits made one `-`, as in `1-4-benzoquinone`. If a Puzzle has the same id, the result is "already Puzzle <n>". If a Puzzle has the same formula, the report notes it, as the Molecule is an isomer.
3. Runs `findLayout` with 2000 tries, at most 6 by 5, for each seed from 1 to `seeds`. `seeds` is 3 if left out. If no seed gives a layout, the result is "no layout".
4. Measures each layout with `sharedPoints` against every Puzzle and every earlier candidate that passed. A layout that shares more than 9 points with one of them is a look-alike ([decision 0020](../../decisions.md#0020)). If every layout is a look-alike, the result is "look-alike of <name>". The name is of the one it shares the most points with. If several share as many, it is the first Puzzle in the list, or else the first candidate in the file.
5. Otherwise it keeps the layout that isn't a look-alike with the highest difficulty. If two are level, it keeps the smaller Grid, and then the lower seed. The result is "ok".

The searches take most of the time, 5 to 30 s each for large Molecules. So the script runs them in parallel in worker threads (`node:worker_threads`), one per processor. Step 4 then goes through the candidates in the order of the file. So the same file and seeds always give the same report.

The report is in Markdown, so that a plan can take it as it is. First comes a table with a row per candidate, in the order of the file:

| Molecule | Formula | Atoms | Result | Grid | Slots | Difficulty | Most points shared | Seed | After |
|---|---|---|---|---|---|---|---|---|---|
| Pantetheine | C11H22N2O4S | 18 | ok | 6×4 | 26 | 44 | 9, Pantothenic acid | 1 | 27 Abscisic acid |

This row is an example of the format. Atoms counts the Atoms on the Grid. Most points shared names one in the same way as a look-alike above. After names the Puzzle that it would go after by its difficulty ([Puzzle.01](../../spec/puzzle.md#puzzle)). The other candidates aren't counted there. A row whose result isn't "ok" leaves the columns after it empty, except Atoms where it is known. A note on an isomer goes into the Result, such as "ok, the formula of Sucrose".

After the table comes an entry for `puzzles.ts` for each candidate that is ok. It has the id, name, formula and `fact: ""`, and the drawing, `rows`, `cols`, `atoms` and `solution` that `scripts/generate.ts` prints. The drawing and these lines move from `scripts/generate.ts` into a function `layoutLines(layout)` in a new `scripts/layout-text.ts`. Both scripts use it, so `scripts/generate.ts` prints the same as before.

Interfaces that change: none of the game's. `smiles.ts` and `alike.ts` are new files in `src/puzzle/`, not in `api.ts`, just as `generate.ts`. Only the scripts and the tests import them. `docs/architecture.md` adds them to the list of what is not part of the game, and to its drawing.

## Steps

1. **Reading SMILES.** Generate.04, Generate.05.
   - (a) Spec and tests. Generate.04: `readSmiles` turns a SMILES into Bonds as in Design, with the four examples. Generate.05: the SMILES it can't read, with the examples `c1ccccc1`, `[NH4+]`, `CS(=O)(=O)C` and `ClCl`. Tests in `tests/unit/puzzle/smiles.test.ts`:
     - the four examples, with their formula and their count of Atoms
     - each reason in the list of Design
     - a ring closure with `%10`, and two rings that close on one Atom
     - for six Puzzles, a SMILES written in the test gives the Puzzle's formula and its count of Atoms: Acetic acid, Glycine, Morpholine, Glucose, Halomon and Biotin.
     - the Bonds of Halothane's SMILES give a layout with `findLayout` that is the one in Generate.01's example. This checks that the format fits.
   - (b) Implementation: `src/puzzle/smiles.ts`.
2. **How alike two layouts are.** Generate.06.
   - (a) Spec and tests. Generate.06: what `sharedPoints` counts, with the three examples of Design. Tests in `tests/unit/puzzle/alike.test.ts`: the three examples, that the count is the same either way round, and that a Halomon with its CH₂Br written as CH₃ shares all its points with Halomon.
   - (b) Implementation: `src/puzzle/alike.ts`.
3. **The candidates script.** Generate.07, Generate.08.
   - (a) Spec and tests. Generate.07: the file, the seeds and the results, as in Design. Generate.08: the report and the entries. The spec's example is a file of four lines: Acetic acid as `CC(=O)O`, Benzene as `C1=CC=CC=C1`, Halothane as `FC(F)(F)C(Cl)Br` and Ethanol as `CCO`. Its report has "already Puzzle 2", "no layout" (Benzene has two solutions), "ok" and "ok". Tests in `tests/unit/puzzle/candidates-script.test.ts` run the script on a file in a temporary folder:
     - the example, with its table and the two entries
     - a line that can't be read gives the reason in its row
     - blank lines and lines with `#` are skipped
     - the same file twice gives the same report
     - a candidate that is a look-alike of an earlier one in the file: Ascorbic acid, 12 Atoms, twice, the second as "Vitamin C". Every seed gives both the same layout, so they share all 12 points. A small Molecule such as Ethanol can't show this, as it has fewer than 10 Atoms.
     - an isomer gets the note: Methyl formate, `COC=O`, has the formula of Acetic acid, C2H4O2.
     - `generate-script.test.ts` still passes, so `scripts/generate.ts` prints the same.
   - (b) Implementation: `scripts/layout-text.ts`, `scripts/candidates.ts` and the change to `scripts/generate.ts`. The line "New Puzzle" in `README.md` and `docs/architecture.md`. Run the script once on about ten Molecules of 15 to 25 Atoms, to check that it runs in parallel and how long it takes. Check that the worker threads start under Node 22.18, as `README.md` asks for.
4. **Finish.** No rule ids. The spec is written in steps 1 to 3, and the decision with this plan. Check that they still say what was done. Add a line to decision 0020 that the check of look-alikes is now `sharedPoints`, in the tool. Set `Status: Done` in the plan and the table.

Each step writes its spec changes first, in its (a) commit. None changes the game, so no end-to-end test or screenshot changes.

This plan starts after plan 15 is done. Plan 15 changes the labels of `generate.ts`, and the tool uses them.
