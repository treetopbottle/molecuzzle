# Puzzle

This file describes the Puzzles and the rules of the game: where Bonds can go, how they change and when a Puzzle is solved. The rules give a status or a reason, but no text. The [UI](ui.md) turns these into text and shows it ([decision 0011](../decisions.md#0011)).

## Puzzles

### Puzzle

- Puzzles (Puzzle.01): There are 30 Puzzles, in the order of the table below. They are ordered by difficulty ([Puzzle.05](#puzzle)), from easy to hard. A new Puzzle goes after those of the same difficulty ([decision 0021](../decisions.md#0021)). Each Puzzle:
  - is in the format of a [Puzzle](schemas.md#puzzle)
  - has exactly the Atoms and hydrogens of its formula
  - has each Atom at its own point on the Grid
  - has exactly one solution, its `solution` ([decision 0008](../decisions.md#0008))
- Start (Puzzle.02): A Puzzle starts with no Bonds.
- Go on (Puzzle.03): A Puzzle can also start where the Player left it. It then starts with its saved [Bonds](schemas.md#bonds) and its undo history. If its Bonds or any in its undo history can't be on its Grid, it starts with no Bonds and nothing to undo. Bonds can't be on the Grid if:
  - a Bond isn't in a Slot
  - a pair of Atoms is bonded twice
  - Bonds cross

  An Atom with more Bonds than it needs is fine ([decision 0025](../decisions.md#0025)).
- Size (Puzzle.04): Every Grid has at most 6 rows and 5 columns, so the Board fits a phone ([decision 0019](../decisions.md#0019)).
- Difficulty (Puzzle.05): A Puzzle's difficulty is the number of its Slots, plus twice the number of Slots that its solution leaves empty. Each Slot is a connection to look at. Each empty Slot is also a Bond to rule out. A ring that the Player only traces leaves no Slot empty, so it isn't a choice ([decision 0021](../decisions.md#0021)).
- Removed (Puzzle.06): Puzzles that were taken out of the game are kept. They are in the table of removed Puzzles below and in `src/puzzle/removed.ts`. No Puzzle has the id or the formula of a removed Puzzle ([decision 0022](../decisions.md#0022)). Each removed Puzzle is in the format of a [Puzzle](schemas.md#puzzle) and has exactly one solution. It follows Puzzle.01, Puzzle.04 and Puzzle.07, but it has no place in the game's order and can have any number of loops. Ammonia and Water each have one Atom with no room for a Bond, so their solution is empty ([decision 0023](../decisions.md#0023)).
- Hydrogens (Puzzle.07): An Atom has a number of hydrogens bonded to it from the start. They aren't Atoms on the Grid and no change touches them ([decision 0023](../decisions.md#0023)).
- Loops (Puzzle.08): Every Puzzle after the first three has at least 2 loops ([decision 0024](../decisions.md#0024)).
- Bond Budget (Puzzle.09): A Puzzle's Bond Budget is the number of Bonds that its solution makes. A double Bond counts as 2 and a triple Bond as 3. This is half of what its Atoms need together. The Bond Budget isn't stored. It isn't a limit either, as the Player can use more Bonds ([decision 0025](../decisions.md#0025)).

| # | Molecule | Formula | Difficulty |
|---|---|---|---|
| 1 | Acetonitrile | C₂H₃N | 2 |
| 2 | Acetic acid | C₂H₄O₂ | 3 |
| 3 | Glycine | C₂H₅NO₂ | 7 |
| 4 | Morpholine | C₄H₉NO | 9 |
| 5 | Cyclohexene | C₆H₁₀ | 9 |
| 6 | Glycerol | C₃H₈O₃ | 11 |
| 7 | 1,4-Benzoquinone | C₆H₄O₂ | 11 |
| 8 | Serine | C₃H₇NO₃ | 12 |
| 9 | Malic acid | C₄H₆O₅ | 17 |
| 10 | Tartaric acid | C₄H₆O₆ | 21 |
| 11 | Glutamic acid | C₅H₉NO₄ | 21 |
| 12 | Glucose | C₆H₁₂O₆ | 24 |
| 13 | Citric acid | C₆H₈O₇ | 27 |
| 14 | Biotin | C₁₀H₁₆N₂O₃S | 32 |
| 15 | N-Acetylglucosamine | C₈H₁₅NO₆ | 33 |
| 16 | Cystine | C₆H₁₂N₂O₄S₂ | 34 |
| 17 | Pantothenic acid | C₉H₁₇NO₅ | 35 |
| 18 | Uridine | C₉H₁₂N₂O₆ | 36 |
| 19 | Carnosine | C₉H₁₄N₄O₃ | 37 |
| 20 | Streptozotocin | C₈H₁₅N₃O₇ | 42 |
| 21 | Tetraglycine | C₈H₁₄N₄O₅ | 43 |
| 22 | Abscisic acid | C₁₅H₂₀O₄ | 43 |
| 23 | N-Acetylneuraminic acid | C₁₁H₁₉NO₉ | 51 |
| 24 | Retinol | C₂₀H₃₀O | 51 |
| 25 | Glutathione | C₁₀H₁₇N₃O₆S | 52 |
| 26 | Domoic acid | C₁₅H₂₁NO₆ | 55 |
| 27 | Sucrose | C₁₂H₂₂O₁₁ | 57 |
| 28 | Picrocrocin | C₁₆H₂₆O₇ | 57 |
| 29 | Mugineic acid | C₁₂H₂₀N₂O₈ | 58 |
| 30 | Prostaglandin E2 | C₂₀H₃₂O₅ | 67 |

This table lists the removed Puzzles and why each was removed. The reason is about the layout that the Puzzle had at that moment. Removed Puzzles aren't added again.

| Molecule | Formula | Why |
|---|---|---|
| Ammonia | NH₃ | No empty Slot and nothing to rule out |
| Carbon disulfide | CS₂ | 3 Atoms in a row and nothing to rule out |
| Chloroform | CHCl₃ | One C with four neighbours and nothing to rule out |
| Methanethiol | CH₄S | Methanol's layout, with S for O |
| Phosgene | CCl₂O | Formaldehyde's layout, with Cl for H |
| Vinyl chloride | C₂H₃Cl | Ethylene's layout, with Cl for an H |
| Tetrafluoroethylene | C₂F₄ | Ethylene's layout, with F for H |
| Iodoethane | C₂H₅I | Halothane's layout, with other symbols |
| Water | H₂O | Its hydrogens are on its Atom, so it is one Atom with nothing to bond |
| Hydrogen cyanide | HCN | Two Atoms and one Slot |
| Formaldehyde | CH₂O | Two Atoms and one Slot |
| Methanol | CH₄O | Two Atoms and one Slot |
| Ethylene | C₂H₄ | Two Atoms and one Slot |
| Acrylonitrile | C₃H₃N | No loop: every Slot gets a Bond |
| Urea | CH₄N₂O | No loop: every Slot gets a Bond |
| Acetone | C₃H₆O | No loop: every Slot gets a Bond |
| Ethanol | C₂H₆O | No loop: every Slot gets a Bond |
| Halothane | C₂HBrClF₃ | Its loops close on F, Cl and Br, so nothing is left to choose |
| Lactic acid | C₃H₆O₃ | One loop, closed on its CH₃ and OH |
| Ethyl acetate | C₄H₈O₂ | One loop, closed on its CH₃ |
| Alanine | C₃H₇NO₂ | One loop, closed on its CH₃ |
| Cysteine | C₃H₇NO₂S | Serine's layout, with S for O |
| Threonine | C₄H₉NO₃ | Its loops close on CH₃ and OH. In the layout tried, the obvious moves leave nothing to choose |
| Valine | C₅H₁₁NO₂ | Its loops close on its two CH₃. In the layout tried, the obvious moves leave nothing to choose |
| Cyclohexanol | C₆H₁₂O | A plain ring of single Bonds on a narrow ladder with one empty Slot. The Player traces the ring and has nothing to rule out. It was too easy in play |
| Cyclohexane-1,4-dione | C₆H₈O₂ | The same ring with two C═O at its ends, each with a single Slot. It was too easy in play |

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
Given Puzzle 12, Glucose, Puzzle 13, Citric acid, Puzzle 15, N-Acetylglucosamine, and Puzzle 23, N-Acetylneuraminic acid
Then their Grids have 3 rows and 5 columns, 6 rows and 3 columns, 5 rows and 5 columns, and 6 rows and 5 columns
```

Example (Puzzle.05):

```
Given Puzzle 3, Glycine, with 5 Slots, of which its solution leaves 1 empty
Then its difficulty is 5 + 2 × 1 = 7
Given Puzzle 4, Morpholine, a ring with 7 Slots, of which its solution leaves 1 empty
Then its difficulty is 7 + 2 × 1 = 9
```

Example (Puzzle.06):

```
Given Ammonia, NH₃, is removed
Then no Puzzle has the id ammonia or the formula NH3
And Ammonia's Grid is 1 by 1, with one N with 3 hydrogens, and its solution has no Bonds
```

Example (Puzzle.07):

```
Given Puzzle 2, Acetic acid
Then its Atoms are an O with no hydrogens, a C with 3, a C with none and an O with 1
```

Example (Puzzle.08):

```
Given Puzzle 6, Glycerol, with 6 Atoms and 7 Slots
Then it has 7 − 6 + 1 = 2 loops
```

Example (Puzzle.09):

```
Given Puzzle 2, Acetic acid, whose solution is C═O, CH₃─C and C─OH
Then its Bond Budget is 2 + 1 + 1 = 4, half of 2 + 1 + 4 + 1 = 8, what its Atoms need
```

### Generate

- Layout (Generate.01): `node scripts/generate.ts "<bonds>" [tries] [maxRows] [maxCols] [seed]` searches for a Grid on which the Molecule with these Bonds is the only solution. The Grid is at most `maxRows` by `maxCols`. If these are left out, the Grid is at most 6 by 5 ([Puzzle.04](#puzzle)). The script prints the `rows`, `cols`, `atoms` and `solution` as in a [Puzzle](schemas.md#puzzle). The Atoms are in reading order. The script also prints the difficulty ([Puzzle.05](#puzzle)). The same arguments print the same layout.
- None (Generate.02): The script stops with "can't read <bond>" if:
  - it can't read the Bond
  - the Bond has an Atom whose Element is H
  - the Bond has an Atom whose Element isn't in the [table of valences](#bonding)
  - the Bond has an Atom whose hydrogens leave it no room for a Bond

  If no try has exactly one solution that is these Bonds, the script stops with "no unique layout found". This also happens if the Bonds don't give each Atom its valence.
- Rings (Generate.03): The script places each Atom inside the Grid, in line with its partners that are already placed. If an Atom has no place, the script goes back. This way it finds layouts of Molecules with several rings. Placing Atoms as a tree rarely closes such rings ([decision 0026](../decisions.md#0026)).

Bonds are written between labelled Atoms. A single Bond is `-`, a double Bond is `=` and a triple Bond is `#`. A label is the Atom as in a formula: its Element and then its hydrogens, such as `C`, `CH3`, `OH` or `NH2`. Atoms with the same label are told apart by `:` and a name after it, such as `CH2:a` and `CH2:b`.

Example (Generate.01):

```
Given the Bonds "CH3-C C#N", 2000 tries, at most 3 by 3, seed 1
Then it prints rows: 1, cols: 3, atoms: [["N",0,0,0],["C",0,1,0],["C",0,2,3]], solution: [[0,1,3],[1,2,1]] and difficulty 2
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

H is only ever a hydrogen on an Atom ([Puzzle.07](#puzzle)). An Atom's bond count is the sum of its Bonds. A single Bond counts as 1, a double Bond as 2 and a triple Bond as 3. An Atom needs its valence, minus its hydrogens, minus its bond count. If it has too many Bonds, this number is below 0 ([Valence.01](#valence)).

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

A change makes an empty Slot or a Bond one stronger or one weaker.

- Bond (Bond.01): If the Player makes an empty Slot stronger, its Atoms get a single Bond.
- Stronger (Bond.02): If the Player makes a Bond stronger, a single Bond becomes double and a double Bond becomes triple.
- Wrap (Bond.03): If the Player makes a triple Bond stronger, it is removed. The other Bonds of its Atoms don't matter.
- Over (Bond.04): An Atom can have more Bonds than it needs. The Player can also use more Bonds than the Bond Budget ([Puzzle.09](#puzzle)). In both cases the Puzzle isn't solved ([Check.04](#check)).
- No crossing (Bond.05): If the Player makes an empty Slot stronger that crosses a Bond, no Bond is made. The reason is `crossing`. This is the only reason that is given when a Bond isn't made.
- Weaker (Bond.06): If the Player makes a Bond weaker, a triple Bond becomes double, a double Bond becomes single and a single Bond is removed. Making an empty Slot weaker does nothing.
- Undo (Bond.08): Undo restores the Bonds as they were before the last change. It goes back up to 100 changes in this Puzzle, counted since the Puzzle was last reset or solved. With each change past 100, the oldest one is forgotten. If there is nothing to undo, Undo does nothing.
- Reset (Bond.09): Reset removes every Bond and the undo history. If there are no Bonds and nothing to undo, Reset does nothing ([decision 0015](../decisions.md#0015)).
- Done (Bond.10): While the Puzzle Progress is solved or shows the solution, changes don't change Bonds. Reset still works. Undo still works while the Puzzle Progress shows the solution. Solving removes the undo history.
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
When the Slot O 1,2 to O 3,2 is made stronger
Then no Bond is made, and the reason is crossing
```

Example (Bond.06):

```
Given Puzzle 1, with a triple Bond C 2,1 to N 3,1
When it is made weaker, twice
Then it is a double, then a single Bond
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

- Needs (Valence.01): Each Atom needs its Element's valence in the table above, minus its hydrogens ([Puzzle.07](#puzzle)), minus its bond count. If this is below 0, the Atom has too many Bonds.
- Complete (Valence.02): An Atom that needs none is complete.
- Count (Valence.03): The game counts:
  - the Atoms with too few Bonds, which need more than 0
  - the Atoms with too many Bonds, which need less than 0
  - the Bonds used, which is half the sum of all bond counts and also the sum of the orders of the Bonds

  The UI shows only the Bonds used ([decision 0025](../decisions.md#0025)).

Example:

```
Given Puzzle 2, Acetic acid, with no Bonds
Then O, CH₃, C and OH need 2, 1, 4 and 1
When C═O is made
Then C needs 2, and O is complete
```

Example (Valence.03): Puzzle 2, Acetic acid, with a Bond Budget of 4 ([Puzzle.09](#puzzle)).

```
Given Puzzle 2, Acetic acid, with no Bonds
Then 4 Atoms have too few Bonds, none has too many, and 0 Bonds are used
When O≡C and C─OH are made
Then O needs −1, CH₃ needs 1, and C and OH are complete
And 1 Atom has too few Bonds, 1 has too many, and 4 Bonds are used, as many as the Bond Budget, and it isn't solved
```

## Checking

### Check

After every change to the Bonds, the status is the first of these that applies:

- Empty (Check.01): There are no Bonds.
- Open (Check.02): Some Atoms have too few or too many Bonds ([Valence.03](#valence)). The status says how many of each.
- Pieces (Check.03): Every Atom is complete, but the Atoms are in more than one piece.
- Solved (Check.04): Every Atom is complete and the Atoms are in one piece. The Puzzle is solved. The Bonds used are then equal to the Bond Budget ([Puzzle.09](#puzzle)).

Example (Check.01, Check.02):

```
Given Puzzle 2, Acetic acid, with no Bonds
Then the status is empty
When CH₃ 2,1 to C 2,2 is bonded
Then the status is open, with 3 Atoms with too few Bonds and none with too many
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

- Show solution (Help.01): Show solution changes the Puzzle Progress into the solution. From then on the solution counts as shown, until the Puzzle Progress has no Bonds again. If Undo goes back to before Show solution and there are still Bonds, the solution still counts as shown. While the solution counts as shown, a Puzzle Progress with every Atom complete and in one piece has the status `revealed` instead of solved. The Puzzle isn't solved then ([decision 0004](../decisions.md#0004)). If the Puzzle Progress is already solved when the Player uses Show solution, the status stays solved. Whether the solution counts as shown isn't saved ([GlobalProgress.05](storage.md#global-progress)).
- Retry (Help.02): Once the Puzzle Progress has no Bonds again, building the Molecule solves the Puzzle as usual.

Example (Help.01, Help.02):

```
Given Puzzle 8, Serine
When the solution is shown
Then the status is revealed
When it is reset and Serine is built
Then the status is solved
```
