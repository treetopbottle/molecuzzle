# Specification

This is the functional specification of Molecuzzle from the perspective of the Player. Examples make it clearer. The roles and domain entities are in the [README](../../README.md). The reasons are in the [decisions](../decisions.md).

The features are split into one file per component ([decision 0011](../decisions.md#0011)):

- [puzzle.md](puzzle.md): the Puzzles and the rules of the game
- [storage.md](storage.md): what the game stores, where and how it is stored, and who can read it
- [ui.md](ui.md): what the Player sees and does, with screenshots

`src/app.ts` wires the components into the game. It has no features of its own, because what it does is part of the features it wires, such as [GlobalProgress.01](storage.md#global-progress).

Each feature lists its rules. A rule has an example and an id. The id is `<Feature>.<NN>` and is unique over all files. Each rule is tested by a unit, component or end-to-end test. The name of that test starts with the id of the rule.

A general narrative describes how the game is typically used, see [narratives.md](./narratives.md).

## Scope

In scope:

- Puzzles on a Grid, where the Player fills in the Bonds so that every Atom has exactly its valence ([decision 0001](../decisions.md#0001))
- hydrogens that are bonded to their Atom from the start and drawn beside it ([decision 0023](../decisions.md#0023))
- exactly one solution for each Puzzle ([decision 0008](../decisions.md#0008))
- seeing a solution
- Global Progress kept in the browser ([decision 0005](../decisions.md#0005))

Left out:

- building freely without a Grid
- recognising other Molecules (Isomers)
- charges and ions
- Elements other than H, C, N, O, S and the halogens F, Cl, Br and I
- stereochemistry
- 3D shapes
- saving Global Progress anywhere but the browser

The game knows the halogens, but no Puzzle uses them and the key leaves them out. Other puzzle modes are in `prototypes/`, outside this spec.

## Examples

The examples are inline or are screenshots. The formats of a Puzzle, its Bonds and the stored Global Progress are in [schemas.md](schemas.md).

Boards in examples are drawn as text, in the same way as in the unit tests:

- Atoms are drawn at the Grid points by their label as in a formula: their Element and then their hydrogens (C, CH₂, OH, NH₂).
- `·` is an empty Slot.
- `─ │` are single Bonds, `═ ║` double Bonds and `≡ ⦀` triple Bonds.
- Places are written "row,column", counted from 1.
- Every Grid point is as wide as the longest label on the Board. A shorter label is in the first characters of its Grid point. The distance between two columns is that width plus one character.
- A Slot along a row fills every character between its two labels, both when it is empty and when it has a Bond.
- A Slot along a column runs under the first characters of its labels.

Example: Glycine, with no Bonds and solved.

```
  OH··NH₂            OH··NH₂
  ·   ·              │   │
  C···CH₂            C───CH₂
  ·                  ║
  O                  O
```
