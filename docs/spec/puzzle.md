# Puzzle

This file describes the Puzzles and the rules of the game: where Bonds can go, how they change and when a Puzzle is solved. The rules give a status or a reason, but no text. The [UI](ui.md) turns these into text and shows it ([decision 0011](../decisions.md#0011)).

## Puzzles

### Puzzle

- Puzzles (Puzzle.01): There are 36 Puzzles, in the order of the table below. They are ordered by difficulty ([Puzzle.05](#puzzle)), from easy to hard. A new Puzzle goes after those of the same difficulty ([decision 0021](../decisions.md#0021)). Each Puzzle:
  - is in the format of a [Puzzle](schemas.md#puzzle)
  - matches its formula: its Atoms with their hydrogens and halogens are those of the formula
  - gives each Atom its own point on the Grid
  - has exactly one solution ([decision 0008](../decisions.md#0008))
- Start (Puzzle.02): A Puzzle starts with no Bonds.
- Continue (Puzzle.03): A Puzzle continues where the Player left it. It starts with its saved Bonds and its undo history. If the saved state of the puzzle is invalid the state is ignored, also see [GlobalProgress.03](./storage.md#global-progress). A saved state is invalid when any of the Bonds are invalid. A Bond is invalid if:
  - a Bond isn't in a Slot
  - a pair of Atoms is bonded twice, that is a bond is duplicated
  - Bonds cross

  An Atom with more Bonds than it needs is fine ([decision 0025](../decisions.md#0025)).
- Size (Puzzle.04): Every Grid has at most 6 rows and 5 columns, so the Board fits a phone ([decision 0019](../decisions.md#0019)).
- Difficulty (Puzzle.05): A Puzzle's difficulty is the number of its Slots, plus twice the number of Slots that its solution leaves empty. A ring that the Player only traces leaves no Slot empty, so it isn't a choice ([decision 0021](../decisions.md#0021)).
- Bonded from the start (Puzzle.07): An Element with a valence of 1 is never on the Grid. Its Atoms are bonded to an Atom on the Grid from the start, as that Atom's hydrogens and halogens. No change touches them ([decisions 0023](../decisions.md#0023) and [0036](../decisions.md#0036)).
- Bond Budget (Puzzle.09): A Puzzle's Bond Budget is the number of Bonds that its solution makes. A double Bond counts as 2 and a triple Bond as 3. The Bonds used of a Puzzle Progress are counted in the same way. The Bond Budget isn't a limit, as the Player can use more Bonds ([decision 0025](../decisions.md#0025)).

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 1 | Acetonitrile | C₂H₃N | 2 |
| 2 | Acetic acid | C₂H₄O₂ | 3 |
| 3 | Glycine | C₂H₅NO₂ | 7 |
| 4 | Morpholine | C₄H₉NO | 9 |
| 5 | Cyclohexene | C₆H₁₀ | 9 |
| 6 | Glycerol | C₃H₈O₃ | 11 |
| 7 | 1,4-Benzoquinone | C₆H₄O₂ | 11 |
| 8 | Fluorouracil | C₄H₃FN₂O₂ | 11 |
| 9 | Serine | C₃H₇NO₃ | 12 |
| 10 | Trichloroisocyanuric acid | C₃Cl₃N₃O₃ | 15 |
| 11 | Malic acid | C₄H₆O₅ | 17 |
| 12 | Tartaric acid | C₄H₆O₆ | 21 |
| 13 | Glutamic acid | C₅H₉NO₄ | 21 |
| 14 | Halomon | C₁₀H₁₅Br₂Cl₃ | 21 |
| 15 | Glucose | C₆H₁₂O₆ | 24 |
| 16 | Pipobroman | C₁₀H₁₆Br₂N₂O₂ | 26 |
| 17 | Citric acid | C₆H₈O₇ | 27 |
| 18 | Biotin | C₁₀H₁₆N₂O₃S | 32 |
| 19 | Idoxuridine | C₉H₁₁IN₂O₅ | 32 |
| 20 | N-Acetylglucosamine | C₈H₁₅NO₆ | 33 |
| 21 | Cystine | C₆H₁₂N₂O₄S₂ | 34 |
| 22 | Pantothenic acid | C₉H₁₇NO₅ | 35 |
| 23 | Uridine | C₉H₁₂N₂O₆ | 36 |
| 24 | Carnosine | C₉H₁₄N₄O₃ | 37 |
| 25 | Streptozotocin | C₈H₁₅N₃O₇ | 42 |
| 26 | Tetraglycine | C₈H₁₄N₄O₅ | 43 |
| 27 | Abscisic acid | C₁₅H₂₀O₄ | 43 |
| 28 | Sucralose | C₁₂H₁₉Cl₃O₈ | 45 |
| 29 | N-Acetylneuraminic acid | C₁₁H₁₉NO₉ | 51 |
| 30 | Retinol | C₂₀H₃₀O | 51 |
| 31 | Glutathione | C₁₀H₁₇N₃O₆S | 52 |
| 32 | Domoic acid | C₁₅H₂₁NO₆ | 55 |
| 33 | Sucrose | C₁₂H₂₂O₁₁ | 57 |
| 34 | Picrocrocin | C₁₆H₂₆O₇ | 57 |
| 35 | Mugineic acid | C₁₂H₂₀N₂O₈ | 58 |
| 36 | Prostaglandin E2 | C₂₀H₃₂O₅ | 67 |

The Grids, solutions and facts of the Puzzles are in `src/puzzle/puzzles.ts`.

Example (Puzzle.01, Puzzle.02):

```
Given Puzzle 2, Acetic acid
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
Given Puzzle 1, Acetonitrile, the Bonds [[0, 1, 1]] and the undo history [[]]
Then it starts with a single Bond CH₃ 1,1 to C 2,1, and no other
When the last change is undone
Then there are no Bonds
Given the Bonds [[0, 2, 1]] instead, which aren't in a Slot
Then it starts with no Bonds, and nothing to undo
```

Example (Puzzle.04):

```
Given Puzzle 15, Glucose, Puzzle 17, Citric acid, Puzzle 20, N-Acetylglucosamine, and Puzzle 29, N-Acetylneuraminic acid
Then their Grids have 3 rows and 5 columns, 6 rows and 3 columns, 5 rows and 5 columns, and 6 rows and 5 columns
```

Example (Puzzle.05):

```
Given Puzzle 3, Glycine, with 5 Slots, of which its solution leaves 1 empty
Then its difficulty is 5 + 2 × 1 = 7
Given Puzzle 4, Morpholine, a ring with 7 Slots, of which its solution leaves 1 empty
Then its difficulty is 7 + 2 × 1 = 9
```

Example (Puzzle.07):

```
Given Puzzle 2, Acetic acid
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
Given Puzzle 2, Acetic acid, whose solution is C═O, CH₃─C and C─OH
Then its Bond Budget is 2 + 1 + 1 = 4, half of 2 + 1 + 4 + 1 = 8, what its Atoms need
When O≡C and C─OH are made
Then 3 + 1 = 4 Bonds are used, as many as the Bond Budget, and it isn't solved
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
Given Puzzle 3, Glycine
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
Given Puzzle 3, Glycine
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
Given Puzzle 1, Acetonitrile, with no Bonds
When C 2,1 to N 3,1 is made stronger once, twice, three times, four times
Then it is a single, a double and a triple Bond, and then no Bond
```

Example (Bond.04):

```
Given Puzzle 3, Glycine, with a Bond OH 1,1 to C 2,1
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
Given Puzzle 1, with a triple Bond C 2,1 to N 3,1
When it is made weaker once, twice, three times, four times
Then it is a double, a single and no Bond, and then a triple Bond again
```

Example (Bond.08):

```
Given Puzzle 1, with no Bonds
When C 2,1 to N 3,1 is made stronger 101 times
Then Undo goes back 100 times, to the Puzzle Progress after the first change, a single Bond C 2,1 to N 3,1, and then does nothing
```

Example (Bond.08, Bond.09):

```
Given Puzzle 2, Acetic acid, with Bonds CH₃ 2,1 to C 2,2 and then C 2,2 to OH 3,2
When the last change is undone
Then only CH₃ 2,1 to C 2,2 is left
When it is reset
Then there are no Bonds, and nothing to undo
```

Example (Bond.10):

```
Given Puzzle 1, Acetonitrile, with a Bond CH₃ 1,1 to C 2,1
When C 2,1 to N 3,1 is made stronger three times
Then it is solved, and there is nothing to undo
```

Example (Bond.11):

```
Given Puzzle 1, Acetonitrile, with a Bond CH₃ 1,1 to C 2,1
Then the Bonds are [[0, 1, 1]]
```

### Valence

- Needs (Valence.01): Each Atom needs its Element's valence in the table above, minus its hydrogens and halogens ([Puzzle.07](#puzzle)) and minus its bond count. If this is below 0, the Atom has too many Bonds.
- Complete (Valence.02): An Atom that needs none is complete.

Example:

```
Given Puzzle 2, Acetic acid, with no Bonds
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
Given Puzzle 2, Acetic acid, with no Bonds
Then the status is empty
When CH₃ 2,1 to C 2,2 is bonded
Then the status is open
```

Example (Check.03):

```
Given Puzzle 6, Glycerol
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
Given Puzzle 3
When Glycine is built
Then the status is solved
```

### Help

- Show solution (Help.01): Show solution shows the solution of the Puzzle in a view of its own ([Solution.01](ui.md#solution)). It changes nothing in the Puzzle Progress. Its Bonds, its undo history and its status stay as they were ([decision 0035](../decisions.md#0035)).
- Afterwards (Help.02): After the Player has seen the solution, building the Molecule solves the Puzzle as usual ([Check.04](#check)).

Example (Help.01, Help.02):

```
Given Puzzle 9, Serine, with a Bond NH₂ 1,1 to CH 2,1
When the solution is shown
Then the Puzzle Progress still has only that Bond, the same undo history, and the status open
When the Player builds Serine
Then the status is solved
```
