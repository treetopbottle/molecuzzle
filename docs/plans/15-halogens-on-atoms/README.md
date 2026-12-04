# 15: Halogens on their Atoms, and six Puzzles with them

Status: Done (2026-12-04)

F, Cl, Br and I have a valence of 1, just as H has. They are then bonded to an Atom on the Grid from the start and drawn beside it, as hydrogens are since [decision 0023](../../decisions.md#0023). No Element with a valence of 1 is then ever on the Grid ([decision 0036](../../decisions.md#0036)). With them, six Puzzles go into the list by difficulty: Fluorouracil, Trichloroisocyanuric acid, Halomon, Pipobroman, Idoxuridine and Sucralose. The list then has 36 Puzzles, and every halogen is in at least one of them.

This plan takes two backlog items. The first is the item it is named after. The second is "Puzzles with F, Cl, Br or I", which wanted the halogens back on the Grid. Decision 0036 puts them on their Atoms instead, and the six Puzzles are the Puzzles with halogens that the item asked for.

## Scope

Covers:

- Puzzle: Puzzle.07 (hydrogens and halogens are bonded from the start, and no Element with a valence of 1 is on the Grid), Valence.01 (an Atom needs its valence minus its hydrogens and halogens), the text under the table of valences, Puzzle.01 (36 Puzzles, and the Atoms with their hydrogens and halogens are those of the formula), Puzzle.04 (its example's Puzzle numbers), Puzzle.05 (the test of the table's difficulties), Help.01 (its example: Serine is Puzzle 9), Generate.01 (a label has halogens, with an example), Generate.02 (no label's Element has a valence of 1)
- Schemas: the Atom of a Puzzle gains an optional fifth field with its halogens. Its Element is one of C, N, O and S.
- UI: Board.01 (the halogens are small balls of their Element's colour, and a screenshot of Halomon), Board.02 (the Player counts the halogens too), Board.04 (the names of an Atom's halogens), Panel.04 (the rule on valence names the small atoms), Panel.05 (the key shows the Elements on the Grid), Solution.02 (the drawing has the halogens), Panel.01 and List.02 (36 Puzzles), Solution.01 (its example: Serine is Puzzle 9), Solution.04 and Solution.06 (their example: Prostaglandin E2 is Puzzle 36)
- The spec's README: the label in the text drawings has the halogens after the hydrogens
- The narrative: Puzzle 8 becomes Puzzle 9

Left out:

- Halogens on the Grid: [decision 0036](../../decisions.md#0036) keeps them off it.
- Halogens in the key of Panel.05. The key shows the Elements on the Grid, so it keeps C, N, O and S. Panel.05 says so, and the rule on valence says that the small atoms count.
- A test that no two layouts are alike. It stays in the backlog. The six were checked by a script that isn't kept, as for plans 07 and 09.
- Molecules with a halogen on a benzene ring, such as Thyroxine: they have two solutions ([decision 0008](../../decisions.md#0008)). Gemcitabine has no layout with one solution in 3 × 2000 tries.
- Global Progress keeps its key. The 30 Puzzles keep their Atoms and so their saved Bonds. The six are new ids ([decision 0016](../../decisions.md#0016)). A Player's open Puzzle stays open, under its new number.

## Design

The format of a Puzzle:

- An Atom is `[element, row, column, hydrogens]` or `[element, row, column, hydrogens, halogens]`. The halogens are a list such as `["Br", "Cl"]` or `["F", "F", "F"]`. It has 1 to 3 items, in alphabetical order. It is left out when the Atom has none. So the 30 Puzzles don't change.
- `puzzle.schema.json`: the Element is one of `C`, `N`, `O` and `S`. A fifth item is an array of `Br`, `Cl`, `F` and `I`, with 1 to 3 items. `puzzles.ts`'s top comment gives the new format. `schemas.md` adds two rules the schema can't say: the halogens are in alphabetical order, and the hydrogens and halogens together leave room for at least one Bond.

Interfaces that change:

- `puzzle/api.ts`: `GridSymbol` is `"C" | "N" | "O" | "S"` and `Halogen` is `"F" | "Cl" | "Br" | "I"`. A `Puzzle`'s Atoms use them, as in the format above. `Atom` gains `halogens: Halogen[]`, which is empty when the Atom has none. Its `el` is a `GridSymbol`.
- `puzzle/elements.ts`: a new `room(atom)` gives the Bonds an Atom takes from other Atoms. It is its valence minus its hydrogens and its halogens. It takes `{ el: ElementSymbol; h?: number; halogens?: Halogen[] }`, so the solver's tests can still put H on the Grid. `game.ts`, `solver.ts` and `generate.ts` use it instead of each working it out. `docs/architecture.md` names it in its label of `elements.ts`.
- `puzzle/game.ts`: `createGame` makes each Atom with its `halogens`.
- `puzzle/solver.ts`: `solve` takes Atoms of any `ElementSymbol`, with optional `h` and `halogens`, and works out their need with `room`.
- `puzzle/generate.ts`: a label is the Element, then its hydrogens, then its halogens, each with a count from 2 to 9 if there is more than one. Examples are `CF3`, `CH2Br`, `CHBrCl` and `NCl`. The halogens may be in any order in a label, and the layout lists them in alphabetical order. A label whose Element has a valence of 1, such as `Cl` or `H`, can't be read. Nor can a label whose hydrogens and halogens leave no room for a Bond, such as `CCl4`. The search itself doesn't change. It works with what each Atom needs and with the order of the labels, not with their names. So a layout with halogens is the layout of the same Bonds with each halogen written as a hydrogen, as long as the labels stay apart. For Halomon, `CH2Br:m` is then written `CH3:mb`, since `CH3:m` is another Atom. `scripts/generate.ts` draws each label with its halogens, such as `CHBrCl`, and its top comment says that a label has them.
- `ui/api.ts`: the `BoardModel`'s Atoms gain `halogens: LookSymbol[]`.
- `ui/board.ts`: after the hydrogens, it draws the halogens in their order, on the next free places of `HYDROGENS`. Each halogen is a group of class `halogen`, inside the Atom's group, as a hydrogen is. It is a small ball of its Element's colour, outline and text colour, with its symbol, on the same thin line. So it can't be clicked and doesn't pulse. Its radius is 10.5 and a hydrogen's is 8.5. The halogen is larger so that "Cl" and "Br" fit. The screenshot of step 4 checks this. `style.css` gives `.atom .halogen` the outline width and the 9 px bold text of `.atom .hydrogen`. Its Atom's name ends with ", with" and the counts of its hydrogens and of each halogen. Examples are "Carbon 1,2, with 3 fluorines" and "Carbon 2,2, with 1 hydrogen, 1 bromine and 1 chlorine". The counts are joined by ", " and the last one by " and ".
- `ui/panel.ts`: the rule on valence ends with "The small atoms beside it are already bonded and count."
- `tests/helpers/draw.ts` writes a label with its halogens, such as `CHBrCl` or `CF₃`. `tests/helpers/formula.ts` counts the halogens in a Puzzle's Atoms. `tests/helpers/puzzles.ts`'s `PUZZLE_SYMBOLS` becomes C, N, O and S.
- `docs/architecture.md`: the drawing of a solution has the Atoms with their hydrogens and halogens.

The six Puzzles come from `node scripts/generate.ts "<bonds>" 2000 6 5 <seed>`. They were found before this plan with today's generator, with each halogen written as a hydrogen. If step 2's generator gives another Grid, Slots or difficulty for any of them, stop. Its checks then have to be made again. Each has exactly one solution. None has more than 9 of its points on Atoms of the same need as another Puzzle, under any turn, flip or shift ([decision 0020](../../decisions.md#0020)). Among the six, the most is 7.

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
| Halomon | `halomon` | A red seaweed makes it. In tests on 60 lines of human tumour cells, it hit brain, kidney and colon cells hardest. No known drug had that pattern. |
| Pipobroman | `pipobroman` | An old drug for blood diseases in which the bone marrow makes too many blood cells. |
| Idoxuridine | `idoxuridine` | In 1962 it became the first drug shown to work against a virus, as eye drops against herpes. Its iodine sits where thymine has a methyl group, so the virus builds it into its DNA. That DNA then doesn't work. |
| Sucralose | `sucralose` | A sweetener about 600 times as sweet as sugar. It is sucrose with three chlorines in place of three OH groups, and most of it passes through the body unchanged. |

Left out after trying: Perfluorooctanoic acid, Carbromal, Bromacil, Captan and Iodopropynyl butylcarbamate. Each of their halogens already has a Puzzle near their difficulty. Gemcitabine is left out too, as it has no layout with one solution.

## Steps

1. **Halogens on their Atoms.** `[DONE]` ([review](review-step-1.md), [round 2](review-step-1-2.md)) Puzzle.07, Valence.01, Puzzle.01 (its bullet on the formula), Generate.02 (its first bullet); the schema.
   - (a) Spec and tests. Puzzle.07 becomes "Bonded from the start (Puzzle.07): An Element with a valence of 1 is never on the Grid. Its Atoms are bonded to an Atom on the Grid from the start, as that Atom's hydrogens and halogens. No change touches them ([decisions 0023](../decisions.md#0023) and [0036](../decisions.md#0036))." Its example adds a Grid that isn't a Puzzle's: Halothane, CF₃ at 1,1 and CHBrCl at 1,2. It draws as `CF₃────CHBrCl` once bonded, as every Grid point is as wide as `CHBrCl`. Valence.01 and the text under the table of valences subtract the halogens too. The text says that H, F, Cl, Br and I are only ever on an Atom. Puzzle.01's bullet becomes "its Atoms with their hydrogens and halogens are those of its formula". This commit also changes `schemas.md`, `puzzle.schema.json` and the spec's README for the label, as they are spec. Tests:
     - `game.test.ts`: Halothane's CF₃ and CHBrCl each need 1, and one single Bond solves it.
     - `solver.test.ts`: Halothane has one solution.
     - `puzzles.test.ts`: an Atom with `["Br", "Cl"]` is valid under the schema. One with `F` as its Element, an empty list or `["I", "I", "I", "I"]` is not. Every Puzzle's halogens are in alphabetical order and leave room for a Bond. This test has nothing to check until step 4, so it doesn't fail at (a). Its test of exactly one solution passes the halogens on to the solver.
     - the helpers `draw.ts` (with a test in `draw.test.ts` of Halothane), `formula.ts` and `puzzles.ts`.
   - (b) Implementation: `api.ts`, `elements.ts`, `game.ts` and `solver.ts` as in Design, and the top comment of `puzzles.ts`. `generate.ts` uses `room`. It also refuses a label whose Element has a valence of 1, so that its Atoms are of a `GridSymbol`. So the fix of its review moved Generate.02's bullet on such labels, with the example `"Cl-CH3"`, from step 2 into step 1.
2. **The generator reads halogens.** `[DONE]` ([review](review-step-2.md), [round 2](review-step-2-2.md)) Generate.01, Generate.02.
   - (a) Spec and tests. Generate.01: a label is the Element, its hydrogens and then its halogens, such as `CH3`, `OH`, `CF3` or `CHBrCl`. Its new example: `"CF3-CHBrCl"`, 2000 tries, at most 3 by 3, seed 1, prints a layout of one row and two columns with `["C",0,0,1,["Br","Cl"]]` and `["C",0,1,0,["F","F","F"]]`. The plan first had them the other way round. Written as hydrogens, the two Atoms look the same, so that run couldn't tell their order. Generate.02: its last bullet subtracts the halogens too. Its new example: `"CCl4-CH3"` stops with "can't read CCl4-CH3". This test already passes at (a), as today's labels can't have `Cl4`. So do `CH2Cl2-CH3`, `OHF-CH3` and `CH3-CClH2` in `generate.test.ts`, for the same reason. From (b) on they guard the room of an Atom and the order of a label. Its first bullet and the example `"Cl-CH3"` came in step 1. Tests:
     - `generate.test.ts`: these examples, and `CHClBr`, whose halogens the layout lists as `["Br","Cl"]`. Fluorouracil, Trichloroisocyanuric acid and Halomon each give the layout of the same Bonds with each halogen written as a hydrogen, plus the halogens, at their seed in the table. They take about 0.3 s each. The other three took up to 12 s here. The fix of step 2's review moved Pipobroman and Idoxuridine into this test. Each case runs the search twice, so they take about 1 s and 4 s, and the test has a timeout of 20 s. Sucralose takes up to 18 s, so step 4 runs it by hand.
     - `generate-script.test.ts`: the script draws `CF₃` and `CHBrCl` with their halogens, and the points are as wide as `CHBrCl`.
   - (b) Implementation: `generate.ts` and `scripts/generate.ts`.
3. **The Board draws halogens.** `[DONE]` ([review](review-step-3.md), [round 2](review-step-3-2.md)) Board.01, Board.02, Board.04, Panel.04, Panel.05, Solution.02.
   - (a) Spec and tests. Board.01: the Atoms are C, N, O and S. An Atom's hydrogens and then its halogens are small balls on the diagonals. A halogen has its Element's colour and symbol, and it is a little larger than a hydrogen. Like hydrogens, halogens can't be clicked and don't pulse with their Atom. Board.02: the Player counts its Bonds, hydrogens and halogens against the key. Board.04: the Atom names are Oxygen, Nitrogen, Carbon and Sulfur, and the end of the name is as in Design. Panel.04: the rule's new text. Panel.05: "a key of the Elements on the Grid: C, N, O and S". Solution.02: "the Atoms with their hydrogens and halogens". Tests:
     - `board.test.ts`: Halothane's Grid has three light green F balls on CF₃, and Br and Cl balls after the H of CHBrCl. They are `.halogen`, not `.hydrogen`, and none can be clicked. Their names are "Carbon 1,1, with 3 fluorines" and "Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine". The test on every Puzzle that the small balls are outside every Slot's hit area also covers the halogens, at their radius.
     - The `Solution` block of `board.test.ts`: the drawing has the halogens. The plan first named `solution.test.ts`, but that file tests only the card. The drawing is made by `board.ts`.
     - `panel.test.ts`: the rule's text.
   - (b) Implementation: `ui/api.ts`, `board.ts`, `panel.ts`, `style.css` and `docs/architecture.md`. Remake the screenshots that show the rules (`page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png`, `panel-solved.png`) and look at each.
4. **Six Puzzles with halogens.** `[DONE]` ([review](review-step-4.md)) Puzzle.01, Puzzle.04, Puzzle.05, Help.01, Board.01 (a screenshot of Halomon), Panel.01, List.02, Solution.01, Solution.04, Solution.06; the narrative.
   - (a) Spec and tests. The spec:
     - Puzzle.01's table with the 36.
     - The new numbers in the examples of Puzzle.04 (Glucose 15, Citric acid 17, N-Acetylglucosamine 20, N-Acetylneuraminic acid 29), Help.01 and Solution.01 (Serine is Puzzle 9), Solution.04 and Solution.06 (Prostaglandin E2 is Puzzle 36), Panel.01 ("Puzzle 36 of 36", "Difficulty 67"), List.02 ("of 36") and the narrative.
     - Board.01 gets the example "Puzzle 14, Halomon, with no Bonds" and the screenshot `board-halomon.png`. Its Glucose example becomes Puzzle 15.

     Tests: `puzzles.test.ts` (the 36 with their difficulty and the new indexes), `ui.test.ts`, `solution.test.ts` and these end-to-end tests:
     - `puzzle.spec.ts`, `check.spec.ts`, `narrative.spec.ts`, `global-progress.spec.ts` and `phone.spec.ts`, which read "of 30", open a Puzzle past 7 by number, or use `PUZZLES[7]` or later.
     - `layout.spec.ts`, which opens Puzzle 30 as the largest. It opens 36.
     - `screenshots.spec.ts`: Glucose is opened as 15 and Serine as 9, and the new screenshot of Halomon. A test of its own checks that Halomon's halogens don't pulse when it is solved (review of step 3). It runs without reduced motion, where a pulse would show.

     Search the tests for the old numbers, as this list may miss some.
   - (b) Implementation: the six in `puzzles.ts`, each after those of the same difficulty, with its fact. Check each fact against a source first. Run `node scripts/generate.ts` for Sucralose, and check its Grid, Slots and difficulty against the table. Make `board-halomon.png`, and check on it that "Cl" and "Br" fit in their balls. Remake the screenshots that show the count, the list or Serine's number (`page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png`, `panel-solved.png`, `list.png`, `solution.png`) and look at each.

   This step stays whole. If it were split, the second half would renumber the same tests and spec examples again.
5. **Finish.** `[DONE]` ([review of the decisions](review-decisions.md)) No rule ids. The spec is written in steps 1 to 4, and the decision with this plan. Check that they still say what was done. Set `Status: Done` in the plan and the table.

Each step writes its spec changes first, in its (a) commit. It also changes the end-to-end tests that its change breaks, so `npm run check` passes after it.
