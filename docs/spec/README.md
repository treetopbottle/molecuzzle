# Specification

This is the functional specification of Molecuzzle from the perspective of the Player. Examples make it clearer. The roles and domain entities are in the [README](../../README.md). The reasons are in the [decisions](../decisions.md).

The features are split into one file per component ([decision 0011](../decisions.md#0011)):

- [puzzle.md](puzzle.md): the Puzzles and the rules of the game
- [storage.md](storage.md): what the game stores, when it saves it, where and how it is stored, and who can read it
- [ui.md](ui.md): what the Player sees and does, with screenshots

`src/app.ts` wires the components into the game. It has no features of its own.

A feature is a set of rules. A rule has an example and an id. The id is `<Feature>.<NN>` and is unique over all files. Each rule is covered by a test. The name of that test starts with the id of the rule.

In `puzzle.md` and `storage.md`, each feature has a section with its rules. In `ui.md`, each part of the page has a section instead ([decision 0044](../decisions.md#0044)). So the section of a rule there can have another name than its feature. For example, Input.03 is in the section of the panel.

To add a rule to `ui.md`:

- Put it in the section of the part of the page that it is about.
- Give it the feature that it fits best and the number after the highest one of that feature.
- Keep the rules of one feature together in a section, in the order of their numbers.
- Put an example in the section of the first rule that it names.

A general narrative describes how the game is typically used, see [narratives.md](./narratives.md).

## Scope

In scope:

- The "bond grid" puzzle type, where atoms are laid out on a grid and the user creates bonds between these atoms to form a molecule
- Storing the player's global progress

Left out:

- Other puzzle types, for example where the player picks the atoms or can position atoms freely
- Atom's charges and molecular ions

## Schemas

The schemas of a Puzzle, its Bonds and the stored Global Progress are in [schemas.md](schemas.md).

## Puzzle text format

The examples in the spec and the unit tests draw a Board as text.

Each Atom is written as its label, the way it is written in a formula. The label is the Element, then its hydrogens and then its halogens in alphabetical order. Examples are C, CH₂, OH, NH₂, CF₃ and CHBrCl.

The Slots and Bonds use these characters:

| What        | Along a row | Along a column |
| ----------- | ----------- | -------------- |
| empty Slot | `·` | `·` |
| single Bond | `─` | `│` |
| double Bond | `═` | `║` |
| triple Bond | `≡` | `⦀` |

A point on the grid is written as "row,column". Rows and columns are counted from 1, so 1,1 is the top left Grid point.

The columns line up:

- All Grid points are as wide as the longest label on the Board. A shorter label starts at the left of its Grid point.
- A shorter label is padded on the right with the character of the Slot or Bond to its right. If there is no Slot to its right, it is padded with spaces.
- Each column starts at the same position on every line. The columns are the label width plus one character apart.
- A Slot along a row fills all the characters between its two labels. This is the same for an empty Slot and for a Bond.
- A Slot along a column is on its own line between the two rows. It is under the first character of the labels.

Example: Glycine. On the left it has no Bonds. On the right it is solved.

```
  OH··NH₂            OH··NH₂
  ·   ·              │   │
  C···CH₂            C───CH₂
  ·                  ║
  O                  O
```
