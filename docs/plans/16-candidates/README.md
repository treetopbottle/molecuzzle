# 16: A tool that turns candidate Molecules into Puzzles

Status: Done (2026-12-05)

The vision is hundreds of Puzzles. After plan 15 there are 36. Each new Puzzle now starts with someone writing its Bonds by hand, such as `CH3:a-C:1 C:1=O:1 ...`. Then they run `scripts/generate.ts` with a few seeds. A script that isn't kept checks that the layout is unlike the others ([decision 0020](../../decisions.md#0020)). That is slow, and a Bond written wrong is easy to miss.

This plan adds `scripts/candidates.ts`. It reads a file of candidate Molecules, each with its name and its SMILES. SMILES is the text form of a Molecule that every chemistry database gives, such as `CC(=O)O` for Acetic acid. For each candidate the tool works out the Bonds, searches for a layout with several seeds and checks that the layout is unlike the Puzzles. It prints a table of the results. For each candidate that passes, it also prints an entry ready for `src/puzzle/puzzles.ts`. Someone still picks the candidates and writes each fact ([decisions 0037](../../decisions.md#0037) and [0040](../../decisions.md#0040)).

The backlog has no item for this. The user asked for it directly on 2026-12-04, to get to about 100 Puzzles. It also takes the backlog item on look-alikes. The tool counts the points two layouts share. The limit for look-alikes grows with the size of the larger layout ([decision 0038](../../decisions.md#0038)). A new test checks that no two Puzzles are look-alikes.

## Scope

Covers:

- Puzzle: Generate.04 (reading SMILES), Generate.05 (SMILES that can't be read), Generate.06 (how alike two layouts are, and when they are look-alikes), Generate.07 (the candidates and the seeds), Generate.08 (the report and the entries). All are new rules in the section Generate.
- Puzzle: Puzzle.10 (no two Puzzles are look-alikes), a new rule in the section Puzzle.
- `README.md`: the line "New Puzzle" names the tool.
- `docs/architecture.md`: the new files and what uses them.

Left out:

- New Puzzles. The tool is for later plans, which add Puzzles in batches as plans 09 and 15 did. Each batch still needs its candidates and its facts, checked against a source.
- A difficulty from a solver that plays like a Player. It stays in the backlog. The report could get a column for it later.
- Aromatic SMILES, such as `c1ccccc1`. The developer takes the SMILES from PubChem, which writes out every double Bond ([decision 0040](../../decisions.md#0040)).
- Charges and Elements with more than one valence. The game has none ([decision 0001](../../decisions.md#0001)).
- New Elements, such as P or Si. The reader takes the Elements from `ELEMENTS`, so a later plan that adds one to the game needs no change to the tool.
- Fetching SMILES from a database by name. The developer copies them from PubChem into the file ([decision 0040](../../decisions.md#0040)).

## Design

### Reading SMILES

A new `src/puzzle/smiles.ts` has `readSmiles(text: string): { bonds: string; formula: string; atoms: number }`.

- `bonds` are the Bonds in the format of `findLayout` ([Generate.01](../../spec/puzzle.md#generate)).
- `formula` is the Molecule's formula in the order of the Puzzles: C, then H, then the other Elements in alphabetical order, such as `C10H15Br2Cl3`.
- `atoms` counts the Atoms on the Grid.

If it can't read the SMILES, it throws a `SmilesError`. Its `reason` is one of those listed below. Its message is "can't read <SMILES>: <reason>".

It reads this part of SMILES:

- Atoms: the Elements of `ELEMENTS` in `src/puzzle/elements.ts`, with the valence it gives them. Now these are C, N, O, S, F, Cl, Br, I and H. The halogens are the Elements with a valence of 1 other than H ([Puzzle.07](../../spec/puzzle.md#puzzle)).
- Outside brackets, an atom is one capital letter, or `Cl` or `Br`. Only these two are read as two letters, so `Cn` is a C and then an aromatic n. H is read only in brackets.
- In brackets, an atom's symbol is a capital letter and an optional small letter, such as `[Si]`. It must be an Element of `ELEMENTS`, so `[Si]` gives "Element Si" now and reads once a plan adds Si. A count of hydrogens may follow, such as `[C@@H]`, `[NH2]` or `[H]`.
- An aromatic atom is a small `b`, `c`, `n`, `o`, `p` or `s` outside brackets, or a symbol that starts with a small letter in brackets, such as `[nH]`. The reader doesn't read them. Any other small letter is a character it doesn't read.
- Bonds: `-`, `=` and `#`, and no sign for a single Bond.
- Branches in `(` and `)`.
- Ring closures with a digit, or with `%` and two digits. A Bond sign may stand before the digit at either end, as in `C=1CCCCC=1`.
- The marks of stereochemistry, `@`, `@@`, `/` and `\`. They are left out, as the game has none. So `/` and `\` count as no Bond sign, also before a ring number.

An Atom outside brackets gets as many hydrogens as its valence leaves. An Atom in brackets has the hydrogens it says. An `[H]` is a hydrogen of the Atom it is bonded to, as some SMILES write them. Every halogen goes onto the Atom it is bonded to, as one of its halogens. So `FC(F)(F)C(Cl)Br` is Halothane, `CF3:1-CHBrCl:2`.

Each Atom on the Grid gets a label of its Element, its hydrogens and its halogens, as in Generate.01. The halogens are in alphabetical order, each with its count if it has more than one. After the label comes `:` and the Atom's number among the Atoms on the Grid. These are counted from 1, in the order of the SMILES. The Bonds are listed in the order in which the SMILES makes them. A ring's Bond is made when the ring closes. Examples:

| Molecule | SMILES | Bonds |
|---|---|---|
| Acetic acid | `CC(=O)O` | `CH3:1-C:2 C:2=O:3 C:2-OH:4` |
| Cyclohexene | `C1CC=CCC1` | `CH2:1-CH2:2 CH2:2-CH:3 CH:3=CH:4 CH:4-CH2:5 CH2:5-CH2:6 CH2:6-CH2:1` |
| Alanine | `C[C@@H](C(=O)O)N` | `CH3:1-CH:2 CH:2-C:3 C:3=O:4 C:3-OH:5 CH:2-NH2:6` |
| Halothane | `FC(F)(F)C(Cl)Br` | `CF3:1-CHBrCl:2` |

It reads the text from left to right and stops at the first problem. These are the reasons, with an example of each:

- an aromatic atom: `c1ccccc1` gives "aromatic atom c"
- an atom in brackets with a charge, an isotope or anything else it doesn't read: `[NH4+]` gives "atom [NH4+]"
- an Element the game doesn't have, in brackets or not: `CP` gives "Element P". A capital letter outside brackets that is no Element at all, such as `X`, gives "Element X" too.
- a dot: `CCO.O` gives "more than one Molecule"
- any other character it doesn't read, such as `*`, `:` or `~`: `C~C` gives "character ~ at 2". So does an H outside brackets: `CH` gives "character H at 2".
- a `)` with no `(` before it: `C)C` gives "character ) at 2"
- a `(` or a `[` that isn't closed: `C(C` gives "branch not closed" and `C[CH` gives "bracket not closed"
- a ring that isn't closed: `C1CC` gives "ring 1 not closed"
- a ring with a different Bond sign at each end: `C=1CC-1` gives "ring 1 has two kinds of Bond"

Then it checks the Molecule. It makes each check below for every Atom, in the order of the SMILES, before the next check. It gives the first problem:

- a halogen or an H that doesn't have exactly one Bond, a single one to an Atom of the Grid: `ClCl` gives "Cl 1 isn't on an Atom of the Grid with a single Bond". So do `C=Cl` and `CCl(C)C`, for their Cl 2, and `F` and `[H][H]`, for their F 1 and H 1. This check comes before the two below, so a halogen never gets their reasons.
- an Atom with more Bonds than its valence: `CS(=O)(=O)C` gives "S 2 has 6 Bonds, not 2". So does `[NH3]C`, as "N 1 has 4 Bonds, not 3".
- an Atom in brackets with fewer: `C[CH]C` gives "C 2 has 3 Bonds, not 4"

In both of these checks the hydrogens of an Atom count as Bonds. Its halogens do too, as they are atoms bonded to it. Last, it checks the number of Atoms on the Grid, as `findLayout` needs at least one Bond between them:

- one Atom on the Grid: `C`, `O` and `ClC(Cl)(Cl)Cl` give "one Atom on the Grid"
- none: an empty text gives "no Atom on the Grid"

The number in "at 2" is the character's place in the text. The number after an Element is the Atom's place in the SMILES. Both are counted from 1. An Atom's place counts all atoms, also the halogens and each `[H]`.

### How alike two layouts are

A new `src/puzzle/alike.ts` has `sharedPoints(a, b): number` and `lookAlike(a, b): boolean`. It also has `alikeBy(shared, n)`, the rule of `lookAlike` for a count of shared points, so that `scripts/candidates.ts` counts each pair once.

`sharedPoints` takes the `atoms` of two Puzzles. It turns and flips `b` in all 8 ways and shifts it to every place where an Atom of `b` lies on an Atom of `a`. For each it counts the points where both have an Atom of the same need. The need is the valence minus the hydrogens and halogens ([decision 0036](../../decisions.md#0036)). It returns the highest count. Examples, measured on the 36 Puzzles:

- Glucose and Sucrose share 9 points.
- A Puzzle turned a quarter and flipped shares all its points with itself.
- Acetonitrile and Acetic acid share 2 points.

`lookAlike` is true if the two layouts share more than half of the Atoms of the larger one, and also at least 10 points or all its points but one ([decision 0038](../../decisions.md#0038)). The limit is the most points two layouts may share without being look-alikes. With n Atoms in the larger layout, it is 1 at 2 Atoms, n − 2 from 3 to 10 Atoms, 9 from 11 to 19 Atoms, and then half of n, rounded down: 10 at 20 or 21 Atoms and 12 at 24 or 25. Examples:

- Cystine, 14 Atoms, and Glutathione, 20 Atoms, share 10 points. That isn't more than half of 20, so they aren't look-alikes.
- Glucose and Sucrose share 9 points, so they aren't look-alikes.
- A Puzzle turned a quarter and flipped is a look-alike of itself.
- Morpholine, 6 Atoms, and a 1,4-Dioxane on the same points share all 6 points, so they are look-alikes. 1,4-Dioxane isn't a Puzzle.

A script that isn't kept measured all 630 pairs of the 36. None is a look-alike. With 100 Puzzles there are 4950 pairs. A naive count would take about 30 s for them. So `sharedPoints` keeps the points of a layout in an array per row, not in a map of strings. It also counts each shift only once, though many pairs of Atoms give the same shift. The review of this plan measured that this takes about 4 s for 100 large layouts. The test of Puzzle.10 has a timeout of 20 s.

### The candidates script

`node scripts/candidates.ts <file> [seeds]` reads the file. Each line is a name, a tab and a SMILES. Blank lines and lines that start with `#` are skipped. The lines are numbered from 1, and blank lines and lines with `#` are counted too. For each candidate it:

1. Works out the id. The id keeps the letters a to z and the digits of the name in lower case. Every run of other characters between them becomes one `-`, as in `1-4-benzoquinone`. Other characters at the start or the end are dropped, so "(+)-Limonene" is `limonene` and "α-Tocopherol" is `tocopherol`.
   - If the id is empty, the result is "no id".
   - If a Puzzle has the id, the result is "already Puzzle <n>".
   - If an earlier line has the id, the result is "the id of line <n>". This holds also if the SMILES of that line can't be read.
2. Reads the SMILES with `readSmiles`. If that throws, the result is the error's reason.
3. Runs `findLayout` with 2000 tries, at most 6 by 5, for each seed from 1 to `seeds`. If `seeds` is left out, it is 3. If no seed gives a layout, the result is "no layout".
4. Checks each layout with `lookAlike` against every Puzzle and every earlier candidate that is ok. If every layout is a look-alike of one of them, the result is "look-alike of <name>, <n> points". The name and the count are those of the lowest seed's layout. If that layout is a look-alike of more than one, the name is the one among them that it shares the most points with.
5. Otherwise it keeps the layout with the highest difficulty that isn't a look-alike. If two are level, it keeps the Grid with fewer points, rows times columns. If they are still level, it keeps the lower seed. The result is "ok".

A layout can share its highest count with more than one Puzzle or candidate. For the look-alike result this count is among those it is a look-alike of, and for the column Most points shared it is among all. If more than one share it, the script names the first Puzzle in the list among them. If none of them is a Puzzle, it names the first candidate in the file.

The searches take most of the time, 5 to 30 s each for large Molecules. So the script runs them in parallel in worker threads (`node:worker_threads`). It starts one per processor, but no more than it has searches. Then the script measures the layouts, as in item 4 above, candidate by candidate in the order of the file. So the same file and seeds always give the same report. The layout depends on the order of the atoms in the SMILES, not only on the Molecule. So the same Molecule from two databases can give two reports.

The script prints the report on stdout. On stderr it prints a line for each candidate when its searches are done. If it is run with no file, it prints how to use it and stops with status 1. It does the same if the file can't be read, or if a line that isn't skipped doesn't have exactly one tab. Then it names the line. Otherwise its status is 0.

The report is in Markdown, so that a plan can take it as it is. First comes a table with a row per candidate, in the order of the file. This row shows the format, with values that are made up:

| Molecule | Formula | Atoms | Result | Grid | Slots | Difficulty | Most points shared | Seed | After |
|---|---|---|---|---|---|---|---|---|---|
| Pantetheine | C11H22N2O4S | 18 | ok | 6×4 | 26 | 44 | 9, Cystine | 1 | 27 Abscisic acid |

- Molecule is the name. Formula and Atoms are empty if the SMILES can't be read. Atoms counts the Atoms on the Grid.
- Result is the result. If a Puzzle has the same formula, a note follows it, such as "ok, the formula of Sucrose" or "no layout, the formula of Sucrose". It isn't added to "no id", "already Puzzle <n>" or "the id of line <n>". A `|` in a cell is written as `\|`.
- The columns from Grid to After are filled only for a result that is ok.
- Most points shared is the count and the one it shares them with, named as above.
- After names the Puzzle that the candidate would go after by its difficulty ([Puzzle.01](../../spec/puzzle.md#puzzle)). The other candidates aren't counted there. If it would go before Puzzle 1, After is "first".

After the table, each candidate that is ok gets a heading with its name, such as `### Pantetheine`. Under it come its drawing in a `text` block and its entry in a `ts` block. The entry has the form of the entries in `puzzles.ts`, with `fact: ""` for the developer to fill in:

```ts
  {
    id: "pantetheine", name: "Pantetheine", formula: "C11H22N2O4S",
    fact: "",
    rows: 6, cols: 4,
    atoms: [["C",0,0,3],...],
    solution: [[0,1,1],...],
  },
```

The drawing and the lines `rows`, `atoms` and `solution` are made as `scripts/generate.ts` makes them now. That code moves into a new `scripts/layout-text.ts`. It has `drawing(layout): string[]`, the rows of the drawing, and `fields(layout): string[]`, the three lines with no comment. Neither has an indent, so each script adds its own. `scripts/generate.ts` puts `  // ` before each row of the drawing, 2 spaces before each line and the difficulty after `rows`, as it does now. `scripts/candidates.ts` puts 4 spaces before each line. So it prints the same as before.

Interfaces that change: none of the game's. `smiles.ts` and `alike.ts` are new files in `src/puzzle/`, next to `generate.ts`. They are not in `api.ts`. Only the scripts and the tests import them. `docs/architecture.md` adds them to the list of what is not part of the game, and to its drawing.

## Steps

1. **Reading SMILES.** `[DONE]` ([review](review-step-1.md), [round 2](review-step-1-2.md)) Generate.04, Generate.05.
   - (a) Spec and tests. Generate.04: `readSmiles` turns a SMILES into Bonds as in Design, with the four examples. Generate.05: the SMILES it can't read, with the examples `c1ccccc1`, `[NH4+]`, `CS(=O)(=O)C`, `ClCl` and `C`. Tests in `tests/unit/puzzle/smiles.test.ts`:
     - the four examples, with their formula and their count of Atoms
     - each reason in the lists of Design, with its example
     - a ring closure with `%10`, a Bond sign before a ring digit, and two rings that close on one Atom
     - `[H]C(=O)O`, Formic acid, gives `CH:1=O:2 CH:1-OH:3`
     - for seven Puzzles, their SMILES from PubChem give the Puzzle's formula and its count of Atoms: Acetic acid, Glycine, Morpholine, Fluorouracil, Glucose, Halomon and Biotin. The test has the SMILES as text, so it needs no network. Fluorouracil checks a ring that other sources write with aromatic atoms.
     - the Bonds of Halothane's SMILES give a layout with `findLayout` that is the one in Generate.01's example. This checks that the format fits.

     The spec also says what the Design left open. An aromatic atom in brackets is named as it is written, as in "aromatic atom [nH]". A character where it can't be gives "character <c> at <n>", such as a Bond sign with no atom after it in `C=`. So does a ring number that closes on its own atom or on an atom it is already bonded to, as in `C11` and `C1C1`. An Element with a valence of 1 has nothing after its symbol in brackets, so `[ClH]` gives "atom [ClH]". An empty text gives "no Atom on the Grid".
   - (b) Implementation: `src/puzzle/smiles.ts`.
2. **How alike two layouts are.** `[DONE]` ([review](review-step-2.md), [round 2](review-step-2-2.md)) Generate.06, Puzzle.10.
   - (a) Spec and tests. Generate.06: what `sharedPoints` counts and when two layouts are look-alikes, with the examples of Design. Puzzle.10: "Unlike the others (Puzzle.10): No two Puzzles are look-alikes ([Generate.06](#generate), [decisions 0020](../decisions.md#0020) and [0038](../decisions.md#0038))." Its example: Cystine and Glutathione share 10 points, which isn't more than half of Glutathione's 20 Atoms, so they aren't look-alikes. Tests:
     - `tests/unit/puzzle/alike.test.ts`: the examples of Design, that the count is the same either way round, and that a Halomon with its CH₂Br written as CH₃ shares all its points with Halomon.
     - `tests/unit/puzzle/look-alikes.test.ts`: Puzzle.10, for every pair of Puzzles. It is a file of its own, as a missing import fails a whole file. So at (a) only this file and `alike.test.ts` fail, and the other tests of the Puzzles still run.
   - (b) Implementation: `src/puzzle/alike.ts`.
3. **The text of a layout moves.** `[DONE]` ([review](review-step-3.md)) No rule ids. `scripts/generate.ts`'s drawing and lines move into `scripts/layout-text.ts`, as in Design. `generate-script.test.ts` doesn't change and still passes.
4. **The candidates script.** `[DONE]` ([review](review-step-4.md), [round 2](review-step-4-2.md)) Generate.07, Generate.08.
   - (a) Spec and tests. Generate.07: the file, the seeds and the results, as in Design. Generate.08: the report and the entries. The spec's example is a file of four lines: Acetic acid as `CC(=O)O`, Benzene as `C1=CC=CC=C1`, Halothane as `FC(F)(F)C(Cl)Br` and Ethanol as `CCO`. Its report has "already Puzzle 2", "no layout" (Benzene has two solutions), "ok" and "ok". Halothane's After is "first", with its difficulty of 1. Tests in `tests/unit/puzzle/candidates-script.test.ts` run the script on a file in a temporary folder:
     - the example, with its table and the two entries
     - a line that can't be read gives the reason in its row, with Formula and Atoms empty
     - blank lines and lines with `#` are skipped
     - a line with no tab stops the script with status 1, and so does no file
     - the same file twice gives the same report
     - a candidate that is a look-alike of an earlier one in the file: Ascorbic acid, `OCC(O)C1OC(=O)C(O)=C1O`, twice. The second is named "Vitamin C". The script runs with `seeds` 1. Then both get the same layout, and the second is "look-alike of Ascorbic acid, 12 points". With 3 seeds, Vitamin C would be ok: its seed 2 shares only 6 points with the layout that Ascorbic acid keeps. A small Molecule such as Ethanol can't show a look-alike, as it has fewer than 10 Atoms.
     - the same id twice: "Ethanol" and "ethanol"
     - an isomer gets the note: Methyl formate, `COC=O`, has the formula of Acetic acid, C2H4O2

     The file of each test has Molecules of at most 12 Atoms, whose searches take under 0.5 s each. So each test takes a few seconds.

     The spec also says what the Design left open. The script trims the spaces around a name and a SMILES, as the review of step 1 suggested. It stops with status 1 if `seeds` isn't a whole number from 1. Tests check both, and that stderr has a line for each candidate whose searches are done.
   - (b) Implementation: `scripts/candidates.ts`. The line "New Puzzle" in `README.md` and `docs/architecture.md`. Run the script once on about ten Molecules of 15 to 25 Atoms. This checks that it runs in parallel. Note how long it took in this step's line in the plan. Check that the worker threads start under Node 22.18, as `README.md` asks for.

     Done on 2026-12-05. Ten Molecules from PubChem of 15 to 25 Atoms took 35 s on 12 processors, so 30 searches ran in parallel: Ibuprofen, Melatonin, Tryptophan, Aspartame, Capsaicin, Gingerol, Penicillin G, Testosterone, Muscone and Lactose. Eight had no layout, most of them because a benzene ring has two solutions ([decision 0008](../../decisions.md#0008)). Muscone was a look-alike of Tetraglycine, and Lactose was ok. The worker threads start under Node 22.18 (`docker.io/library/node:22.18.0-slim`). `alike.ts` also exports `alikeBy`, the rule of `lookAlike` for a count of shared points. The script uses it so that it counts each pair only once.
5. **Finish.** `[DONE]` ([review of the decisions](review-decisions.md)) No rule ids. The spec is written in steps 1 to 4, and the decisions with this plan. Check that they still say what was done. Set `Status: Done` in the plan and the table.

Each step that has rule ids writes its spec changes first, in its (a) commit. None of the steps changes the game, so no end-to-end test or screenshot changes.

This plan starts after plan 15 is done. Plan 15 changes the labels of `generate.ts`, and the tool uses them.
