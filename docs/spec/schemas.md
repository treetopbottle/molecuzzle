# Schemas

The formats are language-independent [JSON Schema](https://json-schema.org/)s (draft 2020-12). They are files in [schemas/](schemas/) and the tests check the data against them ([decision 0012](../decisions.md#0012)). What a schema can't say is written next to it in this file.

## Puzzle

[puzzle.schema.json](schemas/puzzle.schema.json) describes one Puzzle, as in `src/puzzle/puzzles.ts` ([Puzzle.01](puzzle.md#puzzle)). Its `solution` is in the format of [Bonds](#bonds). Each Atom is `[element, row, column, hydrogens]` or `[element, row, column, hydrogens, halogens]`. Its hydrogens and halogens are those bonded to it from the start ([Puzzle.07](puzzle.md#puzzle)). The halogens are a list such as `["Br", "Cl"]`. It is left out when the Atom has no halogens. These also hold, but the schema can't say them:

- the `id`s are unique
- every Atom is inside the Grid (row below `rows`, column below `cols`) at its own point
- the Atoms are in reading order
- an Atom's halogens are in alphabetical order
- an Atom's hydrogens and halogens leave it room for at least one Bond
- the Atoms with their hydrogens and halogens are those of the formula
- only a Puzzle of Everyday molecules has `teaches`, and each of them has it ([Puzzle.11](puzzle.md#puzzle))

Example: Puzzle 27, Acetonitrile.

```json
{
  "id": "acetonitrile", "name": "Acetonitrile", "formula": "C2H3N",
  "fact": "Acetonitrile has been found around young stars and in comets; on Earth it is a common solvent in labs.",
  "rows": 3, "cols": 1,
  "atoms": [["C", 0, 0, 3], ["C", 1, 0, 0], ["N", 2, 0, 0]],
  "solution": [[0, 1, 1], [1, 2, 3]]
}
```

## Bonds

[bonds.schema.json](schemas/bonds.schema.json) describes the Bonds of a Puzzle, as `[atom, atom, order]` ([Bond.11](puzzle.md#bond)). Atoms are indexes into the Puzzle's `atoms` and the lower index is first. The Bonds are in order of their first Atom and then their second. These also hold, but the schema can't say them:

- each pair of Atoms is a Slot of the Grid
- each pair appears once

A Puzzle's solution and its Puzzle Progress have the same format. The undo history is kept next to the Bonds, in [Global Progress](#global-progress).

Example: Acetonitrile with both Bonds, which is the solution above.

```json
[[0, 1, 1], [1, 2, 3]]
```

## Global Progress

[global-progress.schema.json](schemas/global-progress.schema.json) describes what is stored in the browser ([GlobalProgress.03](storage.md#global-progress)). Every field of Global Progress is optional. An entry in `puzzleProgress` always has both of its fields. `puzzleProgress` has an entry only for a Puzzle that is in progress ([GlobalProgress.05](storage.md#global-progress)). If a solved Puzzle was reset, its entry can have no Bonds and an empty undo history ([GlobalProgress.07](storage.md#global-progress)). If there are no entries, `puzzleProgress` is left out. The Bonds in an entry are of that Puzzle. A Puzzle's id is its `id` in `src/puzzle/puzzles.ts`, e.g. `acetic-acid`.

Example: Puzzle 27, Acetonitrile, and Puzzle 5, Acetic acid, are solved. Puzzle 42, Glycine, is open, with C═O made in two clicks.

```json
{
  "puzzles": { "acetonitrile": "solved", "acetic-acid": "solved" },
  "current": "glycine",
  "puzzleProgress": {
    "glycine": { "bonds": [[2, 4, 2]], "undo": [[], [[2, 4, 1]]] }
  }
}
```
