# 15: Halogens on their Atoms, and six Puzzles with them

Status: Draft

F, Cl, Br and I have a valence of 1, just as H has. They become small Atoms that are bonded to an Atom on the Grid from the start, as hydrogens are since [decision 0023](../../decisions.md#0023). No Element with a valence of 1 is then ever on the Grid ([decision 0036](../../decisions.md#0036)). With them, six Puzzles go into the list by difficulty: Fluorouracil, Trichloroisocyanuric acid, Halomon, Pipobroman, Idoxuridine and Sucralose. The list then has 36 Puzzles, and every halogen is in at least one of them.

This plan takes two backlog items. The first is the item it is named after. The second is "Puzzles with F, Cl, Br or I", which wanted the halogens back on the Grid. Decision 0036 puts them on their Atoms instead, and the six Puzzles are the Puzzles with halogens that the item asked for.

## Scope

Covers:

- Puzzle: Puzzle.07 (hydrogens and halogens are bonded from the start, and no Element with a valence of 1 is on the Grid), Valence.01 (an Atom needs its valence minus its hydrogens and halogens), the text under the table of valences, Puzzle.01 (36 Puzzles, and the Atoms with their hydrogens and halogens are those of the formula), Puzzle.04 and Puzzle.05 (the examples' Puzzle numbers), Help.01 (its example: Serine is Puzzle 9), Generate.01 (a label has halogens, with an example), Generate.02 (no label's Element has a valence of 1)
- Schemas: the Atom of a Puzzle gains an optional fifth field with its halogens. Its Element is one of C, N, O and S.
- UI: Board.01 (the halogens are small balls of their Element's colour, and a screenshot of Halomon), Board.04 (the names of an Atom's halogens), Panel.04 (the rule on valence names the small atoms), Solution.02 (the drawing has the halogens), Panel.01 and List.02 (36 Puzzles), Solution.01 (its example: Serine is Puzzle 9)
- The spec's README: the label in the text drawings has the halogens after the hydrogens
- The narrative: Puzzle 8 becomes Puzzle 9

Left out:

- Halogens on the Grid: [decision 0036](../../decisions.md#0036) keeps them off it.
- Halogens in the key of Panel.05. The key shows the Elements on the Grid, so it keeps C, N, O and S. The rule on valence says that the small atoms count.
- A test that no two layouts are alike. It stays in the backlog. The six were checked by a script that isn't kept, as for plans 07 and 09.
- Molecules with a halogen on a benzene ring, such as Thyroxine: they have two solutions ([decision 0008](../../decisions.md#0008)). Gemcitabine has no layout with one solution in 3 × 2000 tries.
- Global Progress keeps its key. The 30 Puzzles keep their Atoms and so their saved Bonds. The six are new ids ([decision 0016](../../decisions.md#0016)). A Player's open Puzzle stays open, under its new number.

## Design

The format of a Puzzle:

- An Atom is `[element, row, column, hydrogens]` or `[element, row, column, hydrogens, halogens]`. The halogens are a list such as `["Br", "Cl"]` or `["F", "F", "F"]`. It has 1 to 3 items, in alphabetical order. It is left out when the Atom has none. So the 30 Puzzles don't change.
- `puzzle.schema.json`: the Element is one of `C`, `N`, `O` and `S`. A fifth item is an array of `Br`, `Cl`, `F` and `I`, with 1 to 3 items. `schemas.md` adds two rules the schema can't say: the halogens are in alphabetical order, and the hydrogens and halogens together leave room for at least one Bond.

Interfaces that change:

- `puzzle/api.ts`: `GridSymbol` is `"C" | "N" | "O" | "S"` and `Halogen` is `"F" | "Cl" | "Br" | "I"`. A `Puzzle`'s Atoms use them, as in the format above. `Atom` gains `halogens: Halogen[]`, which is empty when the Atom has none. Its `el` is a `GridSymbol`.
- `puzzle/elements.ts`: a new `room(atom)` gives the Bonds an Atom takes from other Atoms. It is its valence minus its hydrogens and its halogens. `game.ts`, `solver.ts` and `generate.ts` use it instead of each working it out.
- `puzzle/game.ts`: `createGame` makes each Atom with its `halogens`.
- `puzzle/solver.ts`: `solve` takes Atoms with optional `h` and `halogens`, and works out their need with `room`.
- `puzzle/generate.ts`: a label is the Element, then its hydrogens, then its halogens, each with a count from 2 to 9 if there is more than one. Examples are `CF3`, `CH2Br`, `CHBrCl` and `NCl`. The halogens may be in any order in a label, and the layout lists them in alphabetical order. A label whose Element has a valence of 1, such as `Cl` or `H`, can't be read. Nor can a label whose hydrogens and halogens leave no room for a Bond, such as `CCl4`. The search itself doesn't change: it already works with what each Atom needs. So a layout with halogens is the layout of the same Bonds with each halogen written as a hydrogen. `scripts/generate.ts` changes only its top comment.
- `ui/api.ts`: the `BoardModel`'s Atoms gain `halogens: LookSymbol[]`.
- `ui/board.ts`: after the hydrogens, it draws the halogens in their order, on the next free places of `HYDROGENS`. Each halogen is a small ball of its Element's colour, outline and text colour, with its symbol, on the same thin line. Its radius is 10.5, a little more than a hydrogen's 8.5, so that "Cl" and "Br" fit. The screenshot of step 4 checks this. Its Atom's name ends with ", with" and the counts of its hydrogens and of each halogen. Examples are "Carbon 1,2, with 3 fluorines" and "Carbon 2,2, with 1 hydrogen, 1 bromine and 1 chlorine". The counts are joined by ", " and the last one by " and ".
- `ui/panel.ts`: the rule on valence ends with "The small atoms beside it are already bonded and count."
- `tests/helpers/draw.ts` writes a label with its halogens, such as `CHBrCl` or `CF₃`. `tests/helpers/formula.ts` counts the halogens in a Puzzle's Atoms.
- `docs/architecture.md`: the drawing of a solution has the Atoms with their hydrogens and halogens.

The six Puzzles come from `node scripts/generate.ts "<bonds>" 2000 6 5 <seed>`. They were found before this plan with today's generator, with each halogen written as a hydrogen. If step 2's generator gives another layout for any of them, stop: its checks have to be made again. Each has exactly one solution. None has more than 9 of its points on Atoms of the same need as another Puzzle, under any turn, flip or shift ([decision 0020](../../decisions.md#0020)). Among the six, the most is 7.

| # | Molecule | Formula | Halogens | Grid | Atoms | Slots | Difficulty | Most points shared | Seed |
|---|---|---|---|---|---|---|---|---|---|
| 8 | Fluorouracil | C₄H₃FN₂O₂ | F | 3×4 | 8 | 9 | 11 | 6, Carnosine | 1 |
| 10 | Trichloroisocyanuric acid | C₃Cl₃N₃O₃ | Cl | 4×3 | 9 | 11 | 15 | 6, Tetraglycine | 1 |
| 14 | Halomon | C₁₀H₁₅Br₂Cl₃ | Br, Cl | 4×3 | 10 | 13 | 21 | 6, Glutamic acid | 1 |
| 16 | Pipobroman | C₁₀H₁₆Br₂N₂O₂ | Br | 6×4 | 14 | 18 | 26 | 9, Prostaglandin E2 | 1 |
| 19 | Idoxuridine | C₉H₁₁IN₂O₅ | I | 6×4 | 16 | 22 | 32 | 9, Prostaglandin E2 | 1 |
| 28 | Sucralose | C₁₂H₁₉Cl₃O₈ | Cl | 6×5 | 20 | 29 | 45 | 9, Sucrose | 3 |

The list then runs: 1 to 7 as now, 8 Fluorouracil, 9 Serine (was 8), 10 Trichloroisocyanuric acid, 11 to 13 (were 9 to 11), 14 Halomon, 15 Glucose (was 12), 16 Pipobroman, 17 and 18 (were 13 and 14), 19 Idoxuridine, 20 to 27 (were 15 to 22), 28 Sucralose, and 29 to 36 (were 23 to 30).

Their Bonds:

| Molecule | Bonds |
|---|---|
| Fluorouracil | `NH:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-CF:5 CF:5=CH:6 CH:6-NH:1` |
| Trichloroisocyanuric acid | `NCl:1-C:2 C:2=O:2 C:2-NCl:3 NCl:3-C:4 C:4=O:4 C:4-NCl:5 NCl:5-C:6 C:6=O:6 C:6-NCl:1` |
| Halomon | `CH2:1=CCl:2 CCl:2-CCl:3 CCl:3-CH2Br:m CCl:3-CH2:4 CH2:4-CH2:5 CH2:5-CHBr:6 CHBr:6-CCl:7 CCl:7-CH3:8 CCl:7-CH3:m` |
| Pipobroman | `CH2Br:a-CH2:b CH2:b-C:c C:c=O:c C:c-N:1 N:1-CH2:2 CH2:2-CH2:3 CH2:3-N:4 N:4-CH2:5 CH2:5-CH2:6 CH2:6-N:1 N:4-C:d C:d=O:d C:d-CH2:e CH2:e-CH2Br:f` |
| Idoxuridine | `N:1-C:2 C:2=O:2 C:2-NH:3 NH:3-C:4 C:4=O:4 C:4-CI:5 CI:5=CH:6 CH:6-N:1 N:1-CH:1p CH:1p-O:r CH:1p-CH2:2p CH2:2p-CH:3p CH:3p-OH:3 CH:3p-CH:4p CH:4p-O:r CH:4p-CH2:5 CH2:5-OH:5` |
| Sucralose | `CH:g1-O:g5 O:g5-CH:g5 CH:g5-CHCl:g4 CHCl:g4-CH:g3 CH:g3-OH:g3 CH:g3-CH:g2 CH:g2-OH:g2 CH:g2-CH:g1 CH:g5-CH2:g6 CH2:g6-OH:g6 CH:g1-O:x O:x-C:f2 C:f2-O:f5 O:f5-CH:f5 CH:f5-CH:f4 CH:f4-OH:f4 CH:f4-CH:f3 CH:f3-OH:f3 CH:f3-C:f2 C:f2-CH2Cl:f1 CH:f5-CH2Cl:f6` |

Their ids and facts (Panel.03). Step 4 checks each fact against a source before it goes in.

| Molecule | Id | Fact |
|---|---|---|
| Fluorouracil | `fluorouracil` | A cancer drug. Cells take it for uracil, a base of RNA. Its fluorine then blocks the making of thymine for DNA, so the cells can't divide. |
| Trichloroisocyanuric acid | `trichloroisocyanuric-acid` | The white tablets that keep swimming pools clean. In water they slowly give off the same germ killer as bleach. |
| Halomon | `halomon` | A red seaweed makes it. In tests on many kinds of tumour cells, it killed them in a pattern unlike that of any other drug. |
| Pipobroman | `pipobroman` | An old drug for blood diseases in which the bone marrow makes too many blood cells. |
| Idoxuridine | `idoxuridine` | The first antiviral drug, from 1962: eye drops against the herpes virus. The iodine sits where thymine has a methyl group, and it jams the virus's DNA. |
| Sucralose | `sucralose` | A sweetener about 600 times as sweet as sugar. It is sucrose with three chlorines in place of three OH groups, and the body hardly takes it up. |

Left out after trying: Perfluorooctanoic acid, Carbromal, Bromacil, Captan and Iodopropynyl butylcarbamate, as each halogen already has a Puzzle at their difficulty; and Gemcitabine, with no layout of one solution.

## Steps

1. **Halogens on their Atoms.** Puzzle.07, Valence.01, Puzzle.01 (its bullet on the formula); the schema.
   - (a) Spec and tests. Puzzle.07 becomes "Bonded from the start (Puzzle.07): An Element with a valence of 1 is never on the Grid. Its Atoms are bonded to an Atom on the Grid from the start, as that Atom's hydrogens and halogens. No change touches them ([decisions 0023](../decisions.md#0023) and [0036](../decisions.md#0036))." Its example adds a Grid that isn't a Puzzle's: Halothane, CF₃ at 1,1 and CHBrCl at 1,2. Valence.01 and the text under the table of valences subtract the halogens too. Puzzle.01's bullet becomes "its Atoms with their hydrogens and halogens are those of its formula". The text says that H, F, Cl, Br and I are only ever on an Atom. `schemas.md` and `puzzle.schema.json` as in Design, and the spec's README for the label. Tests: `game.test.ts` (Halothane's CF₃ and CHBrCl each need 1, and one single Bond solves it), `solver.test.ts` (Halothane has one solution), the schema tests (an Atom with `["Br", "Cl"]` is valid, while one with `F` as its Element, an empty list or `["I", "I", "I", "I"]` is not), `puzzles.test.ts` (every Puzzle's halogens are in alphabetical order and leave room for a Bond), and the helpers `draw.ts` (Halothane draws as `CF₃─CHBrCl`) and `formula.ts`.
   - (b) Implementation: `api.ts`, `elements.ts`, `game.ts`, `solver.ts` and `puzzle.schema.json` as in Design. `generate.ts` only uses `room`.
2. **The generator reads halogens.** Generate.01, Generate.02.
   - (a) Spec and tests. Generate.01: a label is the Element, its hydrogens and then its halogens, such as `CH3`, `OH`, `CF3` or `CHBrCl`. Its new example: `"CF3-CHBrCl"`, 2000 tries, at most 3 by 3, seed 1, prints a layout of one row and two columns with `["C",0,0,0,["F","F","F"]]` and `["C",0,1,1,["Br","Cl"]]`, in the order the script gives them. Generate.02: its first bullet on H becomes "the Bond has an Atom whose Element has a valence of 1", and its last bullet subtracts the halogens too. Its new examples: `"Cl-CH3"` stops with "can't read Cl-CH3", and `"CCl4-CH3"` with "can't read CCl4-CH3". Tests: `generate.test.ts` and `generate-script.test.ts` for these examples, `CHClBr`, whose halogens the layout lists as `["Br","Cl"]`, and each of the six prints the layout of the table in Design.
   - (b) Implementation: `generate.ts` and the comment in `scripts/generate.ts`.
3. **The Board draws halogens.** Board.01, Board.04, Panel.04, Solution.02.
   - (a) Spec and tests. Board.01: the Atoms are C, N, O and S. Its hydrogens and then its halogens are small balls on the diagonals. A halogen has its Element's colour and symbol, and it is a little larger than a hydrogen. Board.04: the Atom names are Oxygen, Nitrogen, Carbon and Sulfur, and the end of the name is as in Design. Panel.04: the rule's new text. Solution.02: "the Atoms with their hydrogens and halogens". Tests: `board.test.ts` (Halothane's Grid: three light green F balls on CF₃ and Br and Cl balls after the H of CHBrCl, none clickable, and the names "Carbon 1,1, with 3 fluorines" and "Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine"), `solution.test.ts` (the drawing has the halogens), `panel.test.ts` (the rule's text), and the ARIA snapshots and screenshots that show the rule.
   - (b) Implementation: `ui/api.ts`, `board.ts`, `panel.ts` and `docs/architecture.md`. Remake the screenshots that show the rules (`page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png`, `panel-solved.png`) and look at each.
4. **Six Puzzles with halogens.** Puzzle.01, Puzzle.04, Puzzle.05, Help.01, Board.01 (a screenshot of Halomon), Panel.01, List.02, Solution.01; the narrative.
   - (a) Spec and tests. The spec: Puzzle.01's table with the 36, the new numbers in the examples of Puzzle.04 (Glucose 15, Citric acid 17, N-Acetylglucosamine 20, N-Acetylneuraminic acid 29), Help.01 and Solution.01 (Serine is Puzzle 9), Panel.01 ("Puzzle 36 of 36", "Difficulty 67"), List.02 ("of 36") and the narrative. Board.01 gets the example "Puzzle 14, Halomon, with no Bonds" and the screenshot `board-halomon.png`, and Board.01's Glucose example becomes Puzzle 15. Tests: `puzzles.test.ts` (the 36 with their difficulty and the new indexes), `ui.test.ts`, `solution.test.ts` and the end-to-end tests that read "of 30", open a Puzzle past 7 by number, or use `PUZZLES[7]` or later: `puzzle.spec.ts`, `check.spec.ts`, `narrative.spec.ts`, `global-progress.spec.ts`, `phone.spec.ts` and `screenshots.spec.ts` (the new screenshot). Search the tests for the old numbers, as this list may miss some.
   - (b) Implementation: the six in `puzzles.ts`, each after those of the same difficulty, with its fact. Make `board-halomon.png`, and check on it that "Cl" and "Br" fit in their balls. Remake the screenshots that show the count, the list or Serine's number (`page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png`, `panel-solved.png`, `list.png`, `solution.png`) and look at each.
5. **Finish.** No rule ids. The spec is written in steps 1 to 4, and the decision with this plan. Check that they still say what was done. Set `Status: Done` in the plan and the table.

Each step writes its spec changes first, in its (a) commit. It also changes the end-to-end tests that its change breaks, so `npm run check` passes after it.
