# Puzzle

This file describes the Puzzles and the rules of the game: where Bonds can go, how they change and when a Puzzle is solved. The rules give a status or a reason, but no text. The [UI](ui.md) turns these into text and shows it ([decision 0011](../decisions.md#0011)).

## Puzzles

### Puzzle

- Puzzles (Puzzle.01): There are 101 Puzzles, in the order of their Collections ([Puzzle.11](#puzzle)). In Everyday molecules, they are in the order of what each one teaches. A new Puzzle there goes after the Puzzles that teach what it needs. Every Puzzle of Everyday molecules has a difficulty of at most 25, so that the Collection stays a tutorial. In every other Collection, they are ordered by difficulty ([Puzzle.05](#puzzle)), from easy to hard. A new Puzzle there goes after those of its Collection with the same difficulty ([decisions 0021](../decisions.md#0021) and [0039](../decisions.md#0039)). Each Puzzle:
  - is in the format of a [Puzzle](schemas.md#puzzle)
  - matches its formula: its Atoms with their hydrogens and halogens are those of the formula
  - gives each Atom its own point on the Grid
  - has exactly one solution ([decision 0008](../decisions.md#0008))
- Start (Puzzle.02): A Puzzle starts with no Bonds.
- Continue (Puzzle.03): A Puzzle continues where the Player left it. It starts with its saved Bonds and its undo history. If it is marked solved and has no saved state, it starts as solved, with the Bonds of its solution and nothing to undo ([decision 0044](../decisions.md#0044)). If the saved state of the puzzle is invalid the state is ignored, also see [GlobalProgress.03](./storage.md#global-progress). A saved state is invalid when any of the Bonds are invalid. A Bond is invalid if:
  - a Bond isn't in a Slot
  - a pair of Atoms is bonded twice, that is a bond is duplicated
  - Bonds cross

  An Atom with more Bonds than it needs is fine ([decision 0025](../decisions.md#0025)).
- Size (Puzzle.04): Every Grid has at most 6 rows and 5 columns, so the Board fits a phone ([decision 0019](../decisions.md#0019)).
- Difficulty (Puzzle.05): A Puzzle's difficulty is the number of its Slots, plus twice the number of Slots that its solution leaves empty. A ring that the Player only traces leaves no Slot empty, so it isn't a choice ([decision 0021](../decisions.md#0021)).
- Bonded from the start (Puzzle.07): An Element with a valence of 1 is never on the Grid. Its Atoms are bonded to an Atom on the Grid from the start, as that Atom's hydrogens and halogens. No change touches them ([decisions 0023](../decisions.md#0023) and [0036](../decisions.md#0036)).
- Bond Budget (Puzzle.09): A Puzzle's Bond Budget is the number of Bonds that its solution makes. A double Bond counts as 2 and a triple Bond as 3. The Bonds used of a Puzzle Progress are counted in the same way. The Bond Budget isn't a limit, as the Player can use more Bonds ([decision 0025](../decisions.md#0025)).
- Unlike the others (Puzzle.10): No two Puzzles are look-alikes ([Generate.06](#generate), [decisions 0020](../decisions.md#0020) and [0038](../decisions.md#0038)).
- Collections (Puzzle.11): Every Puzzle is in exactly one Collection, and every Collection has at least one Puzzle. The Collections are in the order of the tables below. The Puzzles are numbered from 1, through the Collections in order ([decision 0039](../decisions.md#0039)). Each Puzzle of Everyday molecules says what it teaches, in the words of the Teaches column of its table. The Puzzle page shows these words ([Panel.06](ui.md#title)). The Puzzles of the other Collections say nothing of what they teach.

#### Everyday molecules

| # | Molecule | Formula | Difficulty | Teaches |
|---|---|---|---|---|
| 1 | Ethanol | C₂H₆O | 2 | "single bonds" |
| 2 | Ethylene | C₂H₄ | 1 | "a double bond" |
| 3 | Nitrogen | N₂ | 1 | "a triple bond" |
| 4 | Carbon dioxide | CO₂ | 2 | "two double bonds on one atom" |
| 5 | Acetic acid | C₂H₄O₂ | 3 | "where the double bond goes" |
| 6 | Lactic acid | C₃H₆O₃ | 8 | "a slot that stays empty" |
| 7 | Menthol | C₁₀H₂₀O | 20 | "a ring" |
| 8 | Limonene | C₁₀H₁₆ | 16 | "a ring with a double bond" |
| 9 | Ascorbic acid | C₆H₈O₆ | 24 | "double bonds in a ring and on it" |
| 10 | Trichloroisocyanuric acid | C₃Cl₃N₃O₃ | 15 | "halogens on the atoms" |
| 11 | Diallyl disulfide | C₆H₁₀S₂ | 16 | "sulfur" |

#### Kitchen and fruit

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 12 | Allyl isothiocyanate | C₄H₅NS | 8 |
| 13 | Oxalic acid | C₂H₂O₄ | 8 |
| 14 | 2-Acetyl-1-pyrroline | C₆H₉NO | 11 |
| 15 | Furaneol | C₆H₈O₃ | 12 |
| 16 | Sorbic acid | C₆H₈O₂ | 13 |
| 17 | Malic acid | C₄H₆O₅ | 17 |
| 18 | Isoamyl acetate | C₇H₁₄O₂ | 17 |
| 19 | Theobromine | C₇H₈N₄O₂ | 20 |
| 20 | Tartaric acid | C₄H₆O₆ | 21 |
| 21 | Linalool | C₁₀H₁₈O | 22 |
| 22 | Caffeine | C₈H₁₀N₄O₂ | 24 |
| 23 | Quinic acid | C₇H₁₂O₆ | 25 |
| 24 | Citric acid | C₆H₈O₇ | 27 |
| 25 | Beta-Ionone | C₁₃H₂₀O | 29 |
| 26 | Nootkatone | C₁₅H₂₂O | 32 |

#### In the lab

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 27 | Acetonitrile | C₂H₃N | 2 |
| 28 | Oxalyl chloride | C₂Cl₂O₂ | 3 |
| 29 | N,N-Dimethylformamide | C₃H₇NO | 4 |
| 30 | Maleic anhydride | C₄H₂O₃ | 7 |
| 31 | Ethyl acetate | C₄H₈O₂ | 8 |
| 32 | Morpholine | C₄H₉NO | 9 |
| 33 | Cyclohexene | C₆H₁₀ | 9 |
| 34 | Triethylamine | C₆H₁₅N | 12 |
| 35 | Acetic anhydride | C₄H₆O₃ | 12 |
| 36 | Tromethamine | C₄H₁₁NO₃ | 16 |
| 37 | Dithiothreitol | C₄H₁₀O₂S₂ | 16 |
| 38 | Meldrum's acid | C₆H₈O₄ | 16 |
| 39 | Diazabicycloundecene | C₉H₁₆N₂ | 18 |
| 40 | Dicyclohexylcarbodiimide | C₁₃H₂₂N₂ | 31 |
| 41 | EDTA | C₁₀H₁₆N₂O₈ | 52 |

#### Building blocks of life

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 42 | Glycine | C₂H₅NO₂ | 7 |
| 43 | Alanine | C₃H₇NO₂ | 8 |
| 44 | Serine | C₃H₇NO₃ | 12 |
| 45 | Cysteine | C₃H₇NO₂S | 12 |
| 46 | Thymine | C₅H₆N₂O₂ | 12 |
| 47 | Glutamic acid | C₅H₉NO₄ | 21 |
| 48 | Lysine | C₆H₁₄N₂O₂ | 21 |
| 49 | Biotin | C₁₀H₁₆N₂O₃S | 32 |
| 50 | Thymidine | C₁₀H₁₄N₂O₅ | 33 |
| 51 | Cystine | C₆H₁₂N₂O₄S₂ | 34 |
| 52 | Pantothenic acid | C₉H₁₇NO₅ | 35 |
| 53 | Uridine | C₉H₁₂N₂O₆ | 36 |
| 54 | Carnosine | C₉H₁₄N₄O₃ | 37 |
| 55 | Tetraglycine | C₈H₁₄N₄O₅ | 43 |
| 56 | Glutathione | C₁₀H₁₇N₃O₆S | 52 |

#### Medicine cabinet

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 57 | Fluorouracil | C₄H₃FN₂O₂ | 11 |
| 58 | Ethosuximide | C₇H₁₁NO₂ | 16 |
| 59 | Metformin | C₄H₁₁N₅ | 17 |
| 60 | Penicillamine | C₅H₁₁NO₂S | 17 |
| 61 | Halomon | C₁₀H₁₅Br₂Cl₃ | 21 |
| 62 | Acetylcysteine | C₅H₉NO₃S | 21 |
| 63 | Gabapentin | C₉H₁₇NO₂ | 24 |
| 64 | Pipobroman | C₁₀H₁₆Br₂N₂O₂ | 26 |
| 65 | Captopril | C₉H₁₅NO₃S | 29 |
| 66 | Idoxuridine | C₉H₁₁IN₂O₅ | 32 |
| 67 | Ribavirin | C₈H₁₂N₄O₅ | 33 |
| 68 | Miglustat | C₁₀H₂₁NO₄ | 36 |
| 69 | Disulfiram | C₁₀H₂₀N₂S₄ | 39 |
| 70 | Streptozotocin | C₈H₁₅N₃O₇ | 42 |
| 71 | Oseltamivir | C₁₆H₂₈N₂O₄ | 55 |

#### Sugars

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 72 | Glycerol | C₃H₈O₃ | 11 |
| 73 | Erythritol | C₄H₁₀O₄ | 16 |
| 74 | Deoxyribose | C₅H₁₀O₄ | 17 |
| 75 | Ribose | C₅H₁₀O₅ | 19 |
| 76 | Xylitol | C₅H₁₂O₅ | 21 |
| 77 | Glucose | C₆H₁₂O₆ | 24 |
| 78 | Fructose | C₆H₁₂O₆ | 24 |
| 79 | Glucuronic acid | C₆H₁₀O₇ | 25 |
| 80 | Sorbitol | C₆H₁₄O₆ | 29 |
| 81 | N-Acetylglucosamine | C₈H₁₅NO₆ | 33 |
| 82 | Sucralose | C₁₂H₁₉Cl₃O₈ | 45 |
| 83 | N-Acetylneuraminic acid | C₁₁H₁₉NO₉ | 51 |
| 84 | Sucrose | C₁₂H₂₂O₁₁ | 57 |
| 85 | Picrocrocin | C₁₆H₂₆O₇ | 57 |
| 86 | Lactose | C₁₂H₂₂O₁₁ | 57 |

#### Nature's signals

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 87 | 1,4-Benzoquinone | C₆H₄O₂ | 11 |
| 88 | Frontalin | C₈H₁₄O₂ | 11 |
| 89 | Gamma-Aminobutyric acid | C₄H₉NO₂ | 12 |
| 90 | Geosmin | C₁₂H₂₂O | 23 |
| 91 | 9-Oxodecenoic acid | C₁₀H₁₆O₃ | 30 |
| 92 | Jasmonic acid | C₁₂H₁₈O₃ | 33 |
| 93 | Kainic acid | C₁₀H₁₅NO₄ | 33 |
| 94 | Civetone | C₁₇H₃₀O | 42 |
| 95 | Abscisic acid | C₁₅H₂₀O₄ | 43 |
| 96 | Bombykol | C₁₆H₃₀O | 43 |
| 97 | Retinol | C₂₀H₃₀O | 51 |
| 98 | Domoic acid | C₁₅H₂₁NO₆ | 55 |
| 99 | Mugineic acid | C₁₂H₂₀N₂O₈ | 58 |
| 100 | Prostaglandin E2 | C₂₀H₃₂O₅ | 67 |
| 101 | Anandamide | C₂₂H₃₇NO₂ | 69 |

The Grids, solutions and facts of the Puzzles are in `src/puzzle/puzzles.ts`.

Example (Puzzle.01, Puzzle.02):

```
Given Puzzle 5, Acetic acid
Then it starts with the Board
      O
      ·
  CH₃·C
      ·
      OH
And its one solution is
      O
      ║
  CH₃─C
      │
      OH
```

Example (Puzzle.03):

```
Given Puzzle 27, Acetonitrile, the Bonds [[0, 1, 1]] and the undo history [[]]
Then it starts with a single Bond CH₃ 1,1 to C 2,1, and no other
When the last change is undone
Then there are no Bonds
Given the Bonds [[0, 2, 1]] instead, which aren't in a Slot
Then it starts with no Bonds, and nothing to undo
```

Example (Puzzle.04):

```
Given Puzzle 77, Glucose, Puzzle 24, Citric acid, Puzzle 81, N-Acetylglucosamine, and Puzzle 83, N-Acetylneuraminic acid
Then their Grids have 3 rows and 5 columns, 6 rows and 3 columns, 5 rows and 5 columns, and 6 rows and 5 columns
```

Example (Puzzle.05):

```
Given Puzzle 42, Glycine, with 5 Slots, of which its solution leaves 1 empty
Then its difficulty is 5 + 2 × 1 = 7
Given Puzzle 32, Morpholine, a ring with 7 Slots, of which its solution leaves 1 empty
Then its difficulty is 7 + 2 × 1 = 9
```

Example (Puzzle.07):

```
Given Puzzle 5, Acetic acid
Then its Atoms are an O with no hydrogens, a C with 3, a C with none and an O with 1
```

Example (Puzzle.07): Halothane, a Grid that isn't a Puzzle's.

```
Given CF₃ at 1,1 and CHBrCl at 1,2
Then the C at 1,1 has 3 fluorines and the C at 1,2 has 1 hydrogen, 1 bromine and 1 chlorine
And each needs 1
When CF₃ 1,1 to CHBrCl 1,2 is made stronger
Then the Board is
  CF₃────CHBrCl
And the status is solved
```

Example (Puzzle.09):

```
Given Puzzle 5, Acetic acid, whose solution is C═O, CH₃─C and C─OH
Then its Bond Budget is 2 + 1 + 1 = 4, half of 2 + 1 + 4 + 1 = 8, what its Atoms need
When O≡C and C─OH are made
Then 3 + 1 = 4 Bonds are used, as many as the Bond Budget, and it isn't solved
```

Example (Puzzle.10):

```
Given Puzzle 51, Cystine, with 14 Atoms, and Puzzle 56, Glutathione, with 20 Atoms
Then they share 10 points
And 10 isn't more than half of Glutathione's 20 Atoms, so they aren't look-alikes
```

### Generate

- Layout (Generate.01): `node scripts/generate.ts "<bonds>" [tries] [maxRows] [maxCols] [seed]` searches for a Grid on which the Molecule with these Bonds is the only solution. The Grid is at most `maxRows` by `maxCols`. If these are left out, the Grid is at most 6 by 5 ([Puzzle.04](#puzzle)). The script prints the `rows`, `cols`, `atoms` and `solution` as in a [Puzzle](schemas.md#puzzle). The Atoms are in reading order. The script also prints the difficulty ([Puzzle.05](#puzzle)). The same arguments print the same layout.
- None (Generate.02): The script stops with "can't read <bond>" if:
  - it can't read the Bond
  - the Bond has an Atom whose Element has a valence of 1, such as H or Cl ([Puzzle.07](#puzzle))
  - the Bond has an Atom whose Element isn't in the [table of valences](#bonding)
  - the Bond has an Atom whose hydrogens and halogens leave it no room for a Bond

  If no try has exactly one solution that is these Bonds, the script stops with "no unique layout found". This also happens if the Bonds don't give each Atom its valence.
- Rings (Generate.03): The script places each Atom inside the Grid, in line with its partners that are already placed. If an Atom has no place, the script goes back. This way it finds layouts of Molecules with several rings. Placing Atoms as a tree rarely closes such rings ([decision 0026](../decisions.md#0026)).
- SMILES (Generate.04): `readSmiles` in `src/puzzle/smiles.ts` reads a SMILES. A SMILES is the text form of a Molecule that every chemistry database gives, such as `CC(=O)O` for Acetic acid. `readSmiles` returns the Molecule's Bonds as `findLayout` reads them, its formula and the number of its Atoms on the Grid. It reads the part of SMILES that is [described below](#reading-smiles). The SMILES come from PubChem, which writes out every double Bond ([decisions 0037](../decisions.md#0037) and [0040](../decisions.md#0040)).
- Can't read (Generate.05): If `readSmiles` can't read a SMILES, it throws a `SmilesError`. Its reason is the first of the [problems below](#reading-smiles). Its message is "can't read <SMILES>: <reason>".
- Alike (Generate.06): `sharedPoints` in `src/puzzle/alike.ts` measures how alike two layouts are. It turns and flips the second layout in all 8 ways. It shifts each to every place where one of its Atoms lies on an Atom of the first. For each, it counts the points where both layouts have an Atom of the same need. The need is the valence minus the hydrogens and halogens ([Puzzle.07](#puzzle) and [decision 0036](../decisions.md#0036)). It returns the highest count, the points the two layouts share. `lookAlike` is true if they share more than half of the Atoms of the larger layout, and also at least 10 points or all its points but one ([decisions 0020](../decisions.md#0020) and [0038](../decisions.md#0038)). So the most points two layouts may share without being look-alikes grows with the Atoms of the larger layout. It is 1 at 2 Atoms, and 2 less than those Atoms from 3 to 10 Atoms. It is 9 from 11 to 19 Atoms. From 20 Atoms it is half of them, rounded down: 10 at 20 or 21 Atoms and 12 at 24 or 25.
- Candidates (Generate.07): `node scripts/candidates.ts <file> [seeds]` reads a file of candidate Molecules. Each line is a name, a tab and a SMILES. It may end with another tab and the name of a Collection ([Puzzle.11](#puzzle)). The script trims the spaces around each. Blank lines and lines that start with `#` are skipped. The lines are numbered from 1, and the skipped lines are counted too. If `seeds` is left out, it is 3. For each candidate, the result is the first of these that applies:
  - "no id", if the id is empty. The id keeps the letters a to z and the digits of the name in lower case. Every run of other characters between them becomes one `-`, as in `1-4-benzoquinone`. Other characters at the start or the end are dropped, so "(+)-Limonene" is `limonene` and "α-Tocopherol" is `tocopherol`.
  - "already Puzzle <n>", if Puzzle n has the id.
  - "the id of line <n>", if an earlier line has the id. This holds also if the SMILES of that line can't be read.
  - the reason of `readSmiles`, if it can't read the SMILES ([Generate.05](#generate)).
  - "no layout", if no seed from 1 to `seeds` gives a layout. Each seed runs `findLayout` with 2000 tries and a Grid of at most 6 by 5.
  - "look-alike of <name>, <n> points", if every layout is a look-alike of a Puzzle or of an earlier candidate that is ok ([Generate.06](#generate)). The name and the count are those of the lowest seed's layout. If that layout is a look-alike of more than one, the name is the one among them that it shares the most points with.
  - "ok", otherwise. The candidate keeps the layout with the highest difficulty that isn't a look-alike. If two are level, it keeps the Grid with fewer points, rows times columns. If they are still level, it keeps the lower seed.

  If a layout shares its highest count with more than one Puzzle or candidate, the script names the first Puzzle in the list among them. If none of them is a Puzzle, it names the first candidate in the file. The same file and seeds always give the same report. If the script is run with no file, it prints how to use it and stops with status 1. It does the same if the file can't be read or if `seeds` isn't a whole number from 1. It also does so if a line that isn't skipped has no tab or more than two, or if the name after its second tab isn't a Collection's. Then it names the line. Otherwise its status is 0.
- Report (Generate.08): The script prints a report in Markdown on stdout. First comes a table with a row per candidate, in the order of the file. It has these columns:
  - Molecule: the name.
  - Formula and Atoms: the formula and the Atoms on the Grid, as `readSmiles` gives them. They are empty if the SMILES can't be read.
  - Result: the result. If a Puzzle has the same formula, a note follows the result. An example is "ok, the formula of Sucrose". The note isn't added to "no id", "already Puzzle <n>" or "the id of line <n>".
  - Grid, Slots and Difficulty: the rows×columns of the layout that the candidate keeps, its Slots and its difficulty ([Puzzle.05](#puzzle)).
  - Most points shared: the most points that this layout shares with a Puzzle or with an earlier candidate that is ok. The name of that Puzzle or candidate follows the count, as in "9, Cystine".
  - Seed: the seed of this layout.
  - After: where the candidate would go in the Collection that its line names ([Puzzle.01](#puzzle)). If the line names a Collection after the first, After names the Puzzle there that the candidate would go after by its difficulty. It gives the number and the name of that Puzzle, such as "17 Malic acid". If the candidate would go before all the Puzzles of that Collection, After is "first in <Collection>". If the line names Everyday molecules, After is "by what it teaches". The order of Everyday molecules is chosen by hand. If the line names no Collection, After is empty. The other candidates aren't counted.

  A `|` in a cell is written as `\|`, so that it doesn't end the cell. The columns from Grid to After are empty unless the result is ok. After the table, each candidate that is ok gets a heading with its name. Under it come the drawing of its layout in a `text` block and its entry for `src/puzzle/puzzles.ts` in a `ts` block. The entry has `fact: ""` for the developer to fill in. The drawing and the lines `rows`, `atoms` and `solution` are as `scripts/generate.ts` prints them ([Generate.01](#generate)). But the drawing has no `//` before its rows, and the line `rows` has no difficulty after it. The entry's `{` and `},` have 6 spaces before them, and the lines between them have 8. So the entry fits in the `puzzles` of a Collection in `src/puzzle/puzzles.ts`. On stderr the script prints a line for each candidate when its searches are done.

Bonds are written between labelled Atoms. A single Bond is `-`, a double Bond is `=` and a triple Bond is `#`. A label is the Atom as in a formula: its Element, then its hydrogens and then its halogens, such as `C`, `CH3`, `OH`, `CF3` or `CHBrCl`. Each symbol is written once. A count from 2 to 9 follows a symbol that is there more than once. The halogens may be in any order in a label. The script lists them in alphabetical order. Atoms with the same label are told apart by `:` and a name after it, such as `CH2:a` and `CH2:b`.

Example (Generate.01):

```
Given the Bonds "CH3-C C#N", 2000 tries, at most 3 by 3, seed 1
Then it prints rows: 1, cols: 3, atoms: [["N",0,0,0],["C",0,1,0],["C",0,2,3]], solution: [[0,1,3],[1,2,1]] and difficulty 2
```

Example (Generate.01): Halothane, with halogens.

```
Given the Bonds "CF3-CHBrCl", 2000 tries, at most 3 by 3, seed 1
Then it prints rows: 1, cols: 2, atoms: [["C",0,0,1,["Br","Cl"]],["C",0,1,0,["F","F","F"]]], solution: [[0,1,1]] and difficulty 1
```

Example (Generate.03):

```
Given Caffeine's Bonds "N:1-C:2 C:2=O:2 C:2-N:3 N:3-C:4 C:4=C:5 C:5-C:6 C:6=O:6 C:6-N:1 C:4-N:9 N:9=CH:8 CH:8-N:7 N:7-C:5 N:1-CH3:a N:3-CH3:b N:7-CH3:c", 200 tries, seed 1
Then it prints a layout of at most 6 by 5 whose one solution is these Bonds
```

Example (Generate.02):

```
Given the Bonds "CH3-C C~N"
Then it stops with "can't read C~N"
```

Example (Generate.02): an Element with a valence of 1.

```
Given the Bonds "Cl-CH3"
Then it stops with "can't read Cl-CH3"
```

Example (Generate.02): halogens that leave the Atom no room for a Bond.

```
Given the Bonds "CCl4-CH3"
Then it stops with "can't read CCl4-CH3"
```

Example (Generate.02): an Element that the game doesn't have.

```
Given the Bonds "CH3-Xx"
Then it stops with "can't read CH3-Xx"
```

Example (Generate.04): Alanine, from PubChem.

```
Given the SMILES "C[C@@H](C(=O)O)N"
Then readSmiles gives the Bonds "CH3:1-CH:2 CH:2-C:3 C:3=O:4 C:3-OH:5 CH:2-NH2:6", the formula C3H7NO2 and 6 Atoms on the Grid
```

Example (Generate.04): Halothane, whose halogens go onto their Atoms.

```
Given the SMILES "FC(F)(F)C(Cl)Br"
Then readSmiles gives the Bonds "CF3:1-CHBrCl:2", the formula C2HBrClF3 and 2 Atoms on the Grid
And findLayout with these Bonds, 2000 tries, at most 3 by 3, seed 1, gives the layout of Halothane's example of Generate.01
```

Example (Generate.05): Benzene, written with aromatic atoms.

```
Given the SMILES "c1ccccc1"
Then readSmiles throws "can't read c1ccccc1: aromatic atom c"
```

Example (Generate.05): an atom with a charge.

```
Given the SMILES "[NH4+]"
Then readSmiles throws "can't read [NH4+]: atom [NH4+]"
```

Example (Generate.05): Dimethyl sulfone, whose S has 6 Bonds.

```
Given the SMILES "CS(=O)(=O)C"
Then readSmiles throws "can't read CS(=O)(=O)C: S 2 has 6 Bonds, not 2"
```

Example (Generate.05): Chlorine, which has no Atom of the Grid.

```
Given the SMILES "ClCl"
Then readSmiles throws "can't read ClCl: Cl 1 isn't on an Atom of the Grid with a single Bond"
```

Example (Generate.05): Methane, one Atom on the Grid.

```
Given the SMILES "C"
Then readSmiles throws "can't read C: one Atom on the Grid"
```

Example (Generate.06):

```
Given Puzzle 77, Glucose, and Puzzle 84, Sucrose
Then they share 9 points, so they aren't look-alikes
Given Puzzle 27, Acetonitrile, and Puzzle 5, Acetic acid
Then they share 2 points
Given Puzzle 32, Morpholine, and Morpholine turned a quarter and flipped
Then they share all 6 points, so they are look-alikes
```

Example (Generate.06): a 1,4-Dioxane on the points of Morpholine. 1,4-Dioxane isn't a Puzzle.

```
Given Puzzle 32, Morpholine, with NH at 1,1 and O at 3,2
And a 1,4-Dioxane with O at 1,1 and 3,2, and CH₂ on the other points of Morpholine
Then they share all 6 points, as CH₂, NH and O all need 2
And so they are look-alikes
```

Example (Generate.07, Generate.08): a file of five candidates.

```
Given a file with these lines, each a name, a tab and a SMILES, and for two of them a tab and a Collection
  Acetic acid    CC(=O)O
  Benzene        C1=CC=CC=C1
  Halothane      FC(F)(F)C(Cl)Br   Medicine cabinet
  Ethanol        CCO
  Acetaldehyde   CC=O              Everyday molecules
When node scripts/candidates.ts runs on it
Then it prints the table below
And Acetic acid is already Puzzle 5, and Ethanol is already Puzzle 1
And Benzene has no layout, as it has two solutions (decision 0008)
And Halothane has a difficulty of 1
And Puzzle 57, Fluorouracil, has 11 and is the easiest in Medicine cabinet
And so Halothane is first in Medicine cabinet
And Acetaldehyde goes by what it teaches, as it is in Everyday molecules
```

| Molecule | Formula | Atoms | Result | Grid | Slots | Difficulty | Most points shared | Seed | After |
|---|---|---|---|---|---|---|---|---|---|
| Acetic acid | C2H4O2 | 4 | already Puzzle 5 |  |  |  |  |  |  |
| Benzene | C6H6 | 6 | no layout |  |  |  |  |  |  |
| Halothane | C2HBrClF3 | 2 | ok | 2×1 | 1 | 1 | 2, Lactic acid | 1 | first in Medicine cabinet |
| Ethanol | C2H6O | 3 | already Puzzle 1 |  |  |  |  |  |  |
| Acetaldehyde | C2H4O | 3 | ok | 3×1 | 2 | 2 | 3, Menthol | 1 | by what it teaches |

After the table it prints Halothane's heading, drawing and entry, and then Acetaldehyde's:

````
### Halothane

```text
CF₃
CHBrCl
```

```ts
      {
        id: "halothane", name: "Halothane", formula: "C2HBrClF3",
        fact: "",
        rows: 2, cols: 1,
        atoms: [["C",0,0,0,["F","F","F"]],["C",1,0,1,["Br","Cl"]]],
        solution: [[0,1,1]],
      },
```

### Acetaldehyde

```text
CH₃
CH
O
```

```ts
      {
        id: "acetaldehyde", name: "Acetaldehyde", formula: "C2H4O",
        fact: "",
        rows: 3, cols: 1,
        atoms: [["C",0,0,3],["C",1,0,1],["O",2,0,0]],
        solution: [[0,1,1],[1,2,2]],
      },
```
````

#### Reading SMILES

`readSmiles` reads this part of SMILES ([Generate.04](#generate)). In this section an atom is an atom of the SMILES. Each atom whose Element has a valence of more than 1 is an Atom of the Grid ([Puzzle.07](#puzzle)).

- Atoms: the Elements in the [table of valences](#bonding).
- Outside brackets, an atom is one capital letter, or `Cl` or `Br`. Only these two are read as two letters, so `Cn` is a C and then an aromatic n. H is read only in brackets.
- In brackets, an atom's symbol is a capital letter and an optional small letter, such as `[Si]`. A mark of stereochemistry and then a count of hydrogens may follow, such as `[C@@H]`, `[NH2]` or `[H]`. An Element with a valence of 1 has nothing after its symbol, such as `[H]` or `[Cl]`.
- An aromatic atom is a small `b`, `c`, `n`, `o`, `p` or `s` outside brackets, or a symbol that starts with a small letter in brackets, such as `[nH]`. `readSmiles` doesn't read them. Any other small letter is a character it doesn't read.
- Bonds: `-`, `=` and `#`, and no sign for a single Bond.
- Branches in `(` and `)`.
- Ring numbers: a digit, or `%` and two digits. A Bond sign may stand before the number at either end, as in `C=1CCCCC=1`. Once a ring is closed, its number can be used again.
- The marks of stereochemistry, `@`, `@@`, `/` and `\`. They are left out, as the game has none. So `/` and `\` count as no Bond sign. `C/C` has a single Bond, and `C=1CC/1` closes its ring with a double Bond.

An atom outside brackets gets as many hydrogens as its valence leaves. An atom in brackets has the hydrogens it says. An `[H]` is a hydrogen of the Atom it is bonded to, as some SMILES write them. Every halogen goes onto the Atom it is bonded to, as one of its halogens. So `FC(F)(F)C(Cl)Br` is Halothane, `CF3:1-CHBrCl:2`.

Each Atom of the Grid gets a label of its Element, its hydrogens and its halogens, as in [Generate.01](#generate). The halogens are in alphabetical order. After the label comes `:` and the Atom's number among the Atoms of the Grid. These are counted from 1, in the order of the SMILES. The Bonds are listed in the order in which the SMILES makes them. A ring's Bond is made when the ring closes. It goes from the Atom that closes the ring to the Atom that opened it.

The formula has C, then H, then the other Elements in alphabetical order, such as `C10H15Br2Cl3`. A count follows an Element that is there more than once.

| Molecule | SMILES | Bonds | Formula | Atoms on the Grid |
|---|---|---|---|---|
| Acetic acid | `CC(=O)O` | `CH3:1-C:2 C:2=O:3 C:2-OH:4` | C2H4O2 | 4 |
| Cyclohexene | `C1CC=CCC1` | `CH2:1-CH2:2 CH2:2-CH:3 CH:3=CH:4 CH:4-CH2:5 CH2:5-CH2:6 CH2:6-CH2:1` | C6H10 | 6 |
| Alanine | `C[C@@H](C(=O)O)N` | `CH3:1-CH:2 CH:2-C:3 C:3=O:4 C:3-OH:5 CH:2-NH2:6` | C3H7NO2 | 6 |
| Halothane | `FC(F)(F)C(Cl)Br` | `CF3:1-CHBrCl:2` | C2HBrClF3 | 2 |

`readSmiles` reads the text from left to right and stops at the first problem ([Generate.05](#generate)). These are the reasons, with an example of each:

- an aromatic atom, named as it is written: `c1ccccc1` gives "aromatic atom c" and `C[nH]C` gives "aromatic atom [nH]"
- an atom in brackets with a charge, an isotope or anything else it doesn't read: `[NH4+]` gives "atom [NH4+]". So does a hydrogen on an Element with a valence of 1: `[ClH]` gives "atom [ClH]".
- an Element the game doesn't have, in brackets or not: `CP` gives "Element P" and `C[Si]` gives "Element Si". A capital letter outside brackets that is no Element at all, such as `X`, gives "Element X" too.
- a dot: `CCO.O` gives "more than one Molecule"
- any other character it doesn't read, such as `*`, `:` or `~`: `C~C` gives "character ~ at 2". So does an H outside brackets: `CH` gives "character H at 2".
- a character where it can't be. These are the places:
  - a `)` with no `(` before it: `C)C` gives "character ) at 2"
  - a Bond sign, a `(` or a ring number with no atom before it: `=C` gives "character = at 1" and `1CC1` gives "character 1 at 1"
  - a Bond sign with no atom or ring number after it: `C=` gives "character = at 2"
  - a `%` without two digits after it: `C%1C` gives "character % at 2"
  - a ring number that closes on its own atom or on an atom it is already bonded to: `C11` gives "character 1 at 3" and `C1C1` gives "character 1 at 4"
- a `(` or a `[` that isn't closed: `C(C` gives "branch not closed", and `C[CH` and `C[C[C]` give "bracket not closed"
- a ring that isn't closed: `C1CC` gives "ring 1 not closed"
- a ring with a different Bond sign at each end: `C=1CC-1` gives "ring 1 has two kinds of Bond"

Then it checks the Molecule. It makes the checks below in this order, and each one Atom by Atom in the order of the SMILES. It gives the first problem:

- a halogen or an H that doesn't have exactly one Bond, a single one to an Atom of the Grid: `ClCl` gives "Cl 1 isn't on an Atom of the Grid with a single Bond". `C=Cl` and `CCl(C)C` give it for their Cl 2. `F` and `[H][H]` give it for their F 1 and H 1. As this check comes first, a halogen never gets the reasons below.
- an Atom with more Bonds than its valence: `CS(=O)(=O)C` gives "S 2 has 6 Bonds, not 2". So does `[NH3]C`, as "N 1 has 4 Bonds, not 3".
- an Atom in brackets with fewer: `C[CH]C` gives "C 2 has 3 Bonds, not 4". Every Atom is checked for too many Bonds before any is checked for too few. So `C[CH]CS(=O)(=O)C` gives "S 4 has 6 Bonds, not 2".

In both of these checks the hydrogens of an Atom count as Bonds. Its halogens do too, as they are atoms bonded to it. The count is "1 Bond" if it is 1, as in "O 1 has 1 Bond, not 2" for `[O][O]`. Last, it checks the number of Atoms on the Grid, as `findLayout` needs at least one Bond between them:

- one Atom on the Grid: `C`, `O` and `ClC(Cl)(Cl)Cl` give "one Atom on the Grid"
- none: an empty text gives "no Atom on the Grid"

The number in "at 2" is the character's place in the text. The number after an Element is the atom's place in the SMILES. Both are counted from 1. An atom's place counts all atoms, also the halogens and each `[H]`.

## Bonding

| Element | Valence (Bonds) |
|---|---|
| H | 1 |
| F, Cl, Br, I | 1 |
| O | 2 |
| S | 2 |
| N | 3 |
| C | 4 |

H, F, Cl, Br and I are only ever bonded to an Atom from the start ([Puzzle.07](#puzzle)). An Atom's bond count is the sum of its Bonds. A single Bond counts as 1, a double Bond as 2 and a triple Bond as 3. An Atom needs its valence minus its hydrogens, its halogens and its bond count. If it has too many Bonds, this number is below 0 ([Valence.01](#valence)).

### Grid

- Slots (Grid.01): A Slot goes from an Atom to the nearest Atom in the same row or in the same column. There is no Atom in between.
- Crossing (Grid.02): A Slot along a row and a Slot along a column cross if they meet at a point that is not one of their Atoms.

Example (Grid.01):

```
Given Puzzle 42, Glycine
Then the Board is
  OH··NH₂
  ·   ·
  C···CH₂
  ·
  O
```

Example (Grid.02): a Grid that isn't a Puzzle's.

```
Given a Grid of 3 by 3, with O at 1,2 and 3,2, and CH₂ at 2,1 and 2,3
Then the Slot O 1,2 to O 3,2 crosses CH₂ 2,1 to CH₂ 2,3, at 2,2
```

Example (Grid.02):

```
Given Puzzle 42, Glycine
Then the Slots OH 1,1 to NH₂ 1,2 and OH 1,1 to C 2,1 meet at OH 1,1, and don't cross
```

### Bond

_A change makes an empty Slot or a Bond one stronger or one weaker._

- Bond (Bond.01): If the Player makes an empty Slot stronger, its Atoms get a single Bond.
- Stronger (Bond.02): If the Player makes a Bond stronger, a single Bond becomes double and a double Bond becomes triple.
- Wrap (Bond.03): If the Player makes a triple Bond stronger, it is removed.
- Over budget (Bond.04): An Atom can have more Bonds than it needs. The Player can also use more Bonds than the Bond Budget ([Puzzle.09](#puzzle)). In both cases the Puzzle isn't solved ([Check.04](#check)).
- No crossing (Bond.05): If an empty Slot crosses a Bond and the Player makes it stronger or weaker, no Bond is made. The reason is `crossing`. This is the only reason that is given when a Bond isn't made.
- Weaker (Bond.06): If the Player makes a Bond weaker, a triple Bond becomes double, a double Bond becomes single and a single Bond is removed. If the Player makes an empty Slot weaker, its Atoms get a triple Bond ([decision 0034](../decisions.md#0034)). The other Bonds of its Atoms don't matter.
- Undo (Bond.08): Undo restores the Bonds as they were before the last change. It goes back up to 100 changes in a Puzzle, counted since the Puzzle was last reset or solved. With each change past 100, the oldest one is forgotten. If there is nothing to undo, Undo does nothing.
- Reset (Bond.09): Reset removes every Bond and the undo history. If there are no Bonds and nothing to undo, Reset does nothing ([decision 0015](../decisions.md#0015)).
- Done (Bond.10): While the Puzzle Progress is solved, changes don't change Bonds. Reset still works. Solving removes the undo history.
- State (Bond.11): The Bonds are in the format of [Bonds](schemas.md#bonds).

Example (Bond.01, Bond.02, Bond.03):

```
Given Puzzle 27, Acetonitrile, with no Bonds
When C 2,1 to N 3,1 is made stronger once, twice, three times, four times
Then it is a single, a double and a triple Bond, and then no Bond
```

Example (Bond.04):

```
Given Puzzle 42, Glycine, with a Bond OH 1,1 to C 2,1
When the Slot OH 1,1 to NH₂ 1,2 is made stronger
Then there is a single Bond OH 1,1 to NH₂ 1,2, and OH needs −1
When it is made stronger three more times
Then it is a double Bond, a triple Bond, and then no Bond
```

Example (Bond.05): the Grid of the Grid.02 example.

```
Given a Bond CH₂ 2,1 to CH₂ 2,3
When the Slot O 1,2 to O 3,2 is made stronger, or weaker
Then no Bond is made, and the reason is crossing
```

Example (Bond.06):

```
Given Puzzle 27, with a triple Bond C 2,1 to N 3,1
When it is made weaker once, twice, three times, four times
Then it is a double, a single and no Bond, and then a triple Bond again
```

Example (Bond.08):

```
Given Puzzle 27, with no Bonds
When C 2,1 to N 3,1 is made stronger 101 times
Then Undo goes back 100 times, to the Puzzle Progress after the first change, a single Bond C 2,1 to N 3,1, and then does nothing
```

Example (Bond.08, Bond.09):

```
Given Puzzle 5, Acetic acid, with Bonds CH₃ 2,1 to C 2,2 and then C 2,2 to OH 3,2
When the last change is undone
Then only CH₃ 2,1 to C 2,2 is left
When it is reset
Then there are no Bonds, and nothing to undo
```

Example (Bond.10):

```
Given Puzzle 27, Acetonitrile, with a Bond CH₃ 1,1 to C 2,1
When C 2,1 to N 3,1 is made stronger three times
Then it is solved, and there is nothing to undo
```

Example (Bond.11):

```
Given Puzzle 27, Acetonitrile, with a Bond CH₃ 1,1 to C 2,1
Then the Bonds are [[0, 1, 1]]
```

### Valence

- Needs (Valence.01): Each Atom needs its Element's valence in the table above, minus its hydrogens and halogens ([Puzzle.07](#puzzle)) and minus its bond count. If this is below 0, the Atom has too many Bonds.
- Complete (Valence.02): An Atom that needs none is complete.

Example:

```
Given Puzzle 5, Acetic acid, with no Bonds
Then O, CH₃, C and OH need 2, 1, 4 and 1
When C═O is made
Then C needs 2, and O is complete
```

## Checking

### Check

After every change to the Bonds, the status is the first of these that applies:

- Empty (Check.01): There are no Bonds.
- Open (Check.02): Some Atoms have too few or too many Bonds ([Valence.01](#valence)).
- Pieces (Check.03): Every Atom is complete, but the Atoms are in more than one piece.
- Solved (Check.04): Every Atom is complete and the Atoms are in one piece. The Puzzle is solved. The Bonds used are then equal to the Bond Budget ([Puzzle.09](#puzzle)).

Example (Check.01, Check.02):

```
Given Puzzle 5, Acetic acid, with no Bonds
Then the status is empty
When CH₃ 2,1 to C 2,2 is bonded
Then the status is open
```

Example (Check.03):

```
Given Puzzle 72, Glycerol
When OH─OH is built apart from the rest
  OH──CH₂
  ·   │
  CH₂═CH
  ·   ·
  OH──OH
Then the status is pieces
```

Example (Check.04):

```
Given Puzzle 42
When Glycine is built
Then the status is solved
```

### Help

- Solution (Help.01): The Player can see the solution of the Puzzle on a page of its own ([Solution.01](ui.md#solution-page)). This changes nothing in the Puzzle Progress. Its Bonds, its undo history and its status stay as they were ([decision 0035](../decisions.md#0035)).
- Afterwards (Help.02): After the Player has seen the solution, building the Molecule solves the Puzzle as usual ([Check.04](#check)).

Example (Help.01, Help.02):

```
Given Puzzle 44, Serine, with a Bond NH₂ 1,1 to CH 2,1
When the solution is shown
Then the Puzzle Progress still has only that Bond, the same undo history, and the status open
When the Player builds Serine
Then the status is solved
```
