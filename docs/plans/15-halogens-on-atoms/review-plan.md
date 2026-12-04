# Review of plan 15: Halogens on their Atoms, and six Puzzles with them

Commits reviewed: `026a80b` (docs: plan 15, halogens on their Atoms and six Puzzles with them). It covers the plan in `docs/plans/15-halogens-on-atoms/README.md`, the new decision 0036 in `docs/decisions.md`, and the backlog and table in `docs/plans/README.md`.

What I verified:
- I ran today's generator (`node scripts/generate.ts "<bonds>" 2000 6 5 <seed>`) for all six Puzzles, with each halogen written as an H. Every Grid, Atom count, Slot count and difficulty in the table at plan line 49–56 matches. Halomon needed one label renamed first (see the last note).
- The run times were Fluorouracil 0.3 s, Trichloroisocyanuric acid 0.3 s, Halomon 0.3 s, Pipobroman 0.6 s, Idoxuridine 2.1 s and Sucralose about 12 s.
- The Halothane example of step 2 (`"CH3:a-CH3:b"`, 2000, 3, 3, seed 1) gives one row of two columns, with the first label at column 0.
- I checked by hand that each formula matches its Bonds.
- The new places follow decision 0021. Each Puzzle goes after those of its difficulty, and the new numbers of Puzzle.04's example are 15, 17, 20 and 29.
- Panel.01's "Puzzle 36 of 36" and "Difficulty 67" are right.
- I did not check the "Most points shared" column. That needs a script outside the README's commands.

## Findings

1. **must fix**: `docs/plans/15-halogens-on-atoms/README.md:95` and `docs/spec/ui.md:273`. The example of Solution.04 and Solution.06 says "Given Puzzle 30, Prostaglandin E2 … there is no 'Next puzzle →'". After step 4, Puzzle 30 is Retinol (the old 24) and Prostaglandin E2 is Puzzle 36. Neither Solution.04 nor Solution.06 is in the Scope (line 15) or in any step. The spec would then be wrong. Its tests (`tests/unit/ui/solution.test.ts:37-38` and `tests/e2e/check.spec.ts:156`) are fixed only because step 4 names those files.

2. **should fix**: `docs/plans/15-halogens-on-atoms/README.md:87`. The step says "Halothane draws as `CF₃─CHBrCl`". The text format in `docs/spec/README.md:52-55` and `tests/helpers/draw.ts` doesn't allow that.
   - Every Grid point is as wide as the longest label, here `CHBrCl` with 6 characters.
   - A shorter label is padded with the Slot's character.
   - So the drawing is `CF₃····CHBrCl` with no Bonds and `CF₃────CHBrCl` with the Bond.

   If the Puzzle.07 example and `draw.test.ts` are written as the plan says, they contradict the format.

3. **should fix**: `docs/plans/15-halogens-on-atoms/README.md:47` and `:90`. Step 2 tests that "each of the six prints the layout of the table in Design". Line 47 says to stop "if step 2's generator gives another layout". But the plan records no layouts, meaning no `atoms` or `solution`. It records only Grid, Atoms, Slots, difficulty and seed. Either record the six layouts or say what the test compares.
   - There is also a cost. Sucralose's run takes about 12 s and the six take about 16 s together. That is well over Vitest's default 5 s per test (`vitest.config.ts` sets no timeout), and it adds to every `npm test`. The plan should say where these tests go and how long they may take.

4. **should fix**: `docs/plans/15-halogens-on-atoms/README.md:40` and `:91` say that "`scripts/generate.ts` changes only its top comment". But the script draws the layout from `[el, r, c, h]` only (`scripts/generate.ts:249-252`, `label(el, h)`).
   - So CF₃ would print as `C` and CHBrCl as `CH`.
   - The width of each Grid point would also be wrong.

   The drawing needs the halogens, and `generate-script.test.ts` needs a case for it.

5. **should fix**: `docs/spec/ui.md:184` and `docs/plans/15-halogens-on-atoms/README.md:22`. Panel.05 says the key shows "the Elements that the Puzzles use: C, N, O and S". After step 4, the Puzzles also use F, Cl, Br and I. The plan keeps the key as it is because "the key shows the Elements on the Grid", but Panel.05's text is not changed to say so. Add Panel.05 to step 3.

6. **should fix**: `docs/spec/ui.md:72`. Board.02 says "The Player counts its Bonds and hydrogens against the key". With halogens this is incomplete. Board.02 is not in the Scope or in step 3.

7. **should fix**: `docs/plans/15-halogens-on-atoms/README.md:42` and `:94`. `src/ui/style.css:67-68` sizes only `.atom .hydrogen` circles and text (9px). If the halogen balls get their own class, they need a CSS rule. Without one, "Cl" and "Br" fall back to the default font size and won't fit a ball of radius 10.5. If they reuse `.hydrogen`, other things change:
   - `tests/unit/ui/board.test.ts:90-121` counts `.hydrogen` elements against the hydrogens only.
   - `tests/e2e/screenshots.spec.ts:78-80` counts on the CH₃.

   The plan should name the class and add `style.css` to step 3 (b).

8. **should fix**: `docs/decisions.md:260` and `docs/decisions.md:452`. Decision 0036 changes 0020's "need" ("now also less its halogens"). But 0020's header still says "its 'Cl for H' no longer comes up". With 0036 that is untrue again: CH₃ and CH₂Cl are look-alikes. The decisions' rules ask for a note on 0020, such as "Partly superseded by 0036" or a correction in place. No step makes it.

9. **note**: `docs/plans/15-halogens-on-atoms/README.md:86-88`. `puzzle.schema.json` is listed in both (a) "as in Design" and (b). Step 1 should say which commit changes it. If the schema changes in (a), the new schema tests pass at the tests commit. Also, there is no separate "schema tests" file. The Puzzle schema is checked in `tests/unit/puzzle/puzzles.test.ts:64-66`, so say where the new valid and invalid cases go.

10. **note**: `docs/plans/15-halogens-on-atoms/README.md:37-39`. The plan doesn't give the type that `room(atom)` and `solve` take. `tests/unit/puzzle/solver.test.ts:5-33` puts H Atoms on the Grid: water, cyclobutadiene, and the "can't all be bonded" and "pieces" cases. If `solve` or `room` takes a `GridSymbol`, those tests no longer type-check and must be rewritten. If they take `ElementSymbol`, say so.

11. **note**: `tests/helpers/puzzles.ts:7`. `PUZZLE_SYMBOLS` is "every Element's but H", so it includes F, Cl, Br and I. `puzzles.test.ts:70` uses it. After Puzzle.07 that is wider than the spec. The plan doesn't mention this helper.
    - In the same file, `puzzles.test.ts:62` maps `[el, r, c, h]` and drops the halogens. In step 4 it must pass them on, or "has exactly one solution" would solve the six with the wrong needs.
    - Step 1's test that "every Puzzle's halogens are in alphabetical order and leave room for a Bond" is vacuous until step 4, so it doesn't fail at (a).

12. **note**: `docs/plans/15-halogens-on-atoms/README.md:96`. The step 4 list of end-to-end tests misses some, though line 96 says to search for old numbers:
    - `tests/e2e/layout.spec.ts:16` uses `openPuzzle(page, 30)` for the largest Puzzle. It would pass silently on Retinol.
    - `tests/e2e/screenshots.spec.ts:30` opens 12 for `board-glucose.png`. It must open 15.
    - `tests/e2e/screenshots.spec.ts:63` opens 8 for Serine's `solution.png`. It must open 9.

    `screenshots.spec.ts` is listed only for "(the new screenshot)".

13. **note**: `docs/plans/15-halogens-on-atoms/README.md:93`. Board.01 says now that "Hydrogens can't be clicked and don't pulse with their Atom". The plan's new text for Board.01 doesn't say the same of halogens.
    - The planned board test checks Halothane only.
    - The existing "on every Puzzle … outside every Slot's hit area" test (`board.test.ts:111-125`) should also cover the halogens of the six, at their larger radius. By my sums they fit, with 7 px to spare.

14. **note**: `docs/plans/15-halogens-on-atoms/README.md:94`. Step 3 mentions "the ARIA snapshots … that show the rule". No ARIA snapshot in `tests/e2e/` has the rule's text. Only `tests/unit/ui/panel.test.ts:100` has it.

15. **note**: `docs/plans/15-halogens-on-atoms/README.md:13` and `:95`. Puzzle.05 is listed for "the examples' Puzzle numbers". Its examples use Puzzles 3 and 4, which don't move. It is probably there for the test named "Puzzle.05 are the 30 …", but the Scope should say so.

16. **note**: `docs/plans/15-halogens-on-atoms/README.md:95-97`. Step 4 is large. It adds six Puzzles with facts, renumbers about ten spec examples and the narrative, adds one screenshot and remakes seven, and edits about ten test files. It could be split so that each part can be reviewed, for example three Puzzles at a time.

17. **note**: `docs/plans/15-halogens-on-atoms/README.md:47`. "With each halogen written as a hydrogen" isn't enough for Halomon. `CH2Br:m` becomes `CH3:m`, which is already a label, and the two Atoms would merge. I renamed it (`CH3:mb`) to reproduce the layout. The claim holds because only the order of the labels matters. The Design could say so.

18. **note**: style (CONTRIBUTING.md).
    - Plan line 82 has a semicolon ("…at their difficulty; and Gemcitabine…").
    - Plan line 42 has two commas in "Its radius is 10.5, a little more than a hydrogen's 8.5, so that…".
    - Plan line 5 and decision line 459 call the halogens "small Atoms". In the spec, hydrogens "aren't Atoms on the Grid", and Atom is a domain term.
    - Decision line 457 "Nor can those in which only the halogen's partner would be a question" is unclear. Say which Molecules it means.

19. **note**: `docs/decisions.md:452`. The first paragraph of 0036 is mostly what: the fifth field and the need. The review asks a decision for why, not what, and the what is in the spec. In the Why at line 454, "Their Atoms keep their indexes, so the saved Bonds still fit" holds for every alternative listed, so it doesn't argue for the fifth field.

20. **note**: two more files the plan doesn't name.
    - `src/puzzle/puzzles.ts:3` has a top comment that gives the format "row, column, hydrogens]".
    - `docs/architecture.md:87` labels `elements.ts` as "the Elements and their valence".

    Both go out of date with the fifth field and `room`.

## Outcome

All in `dd88f37` unless the line says kept.

1. Fixed: Solution.04 and Solution.06 are in the Scope and step 4, with Prostaglandin E2 as Puzzle 36.
2. Fixed: Halothane draws as `CF₃────CHBrCl`.
3. Fixed: step 2 tests the three fast Puzzles against the layout of their Bonds with each halogen written as a hydrogen. Step 4 runs the three slow ones by hand. The stop condition compares Grid, Slots and difficulty.
4. Fixed: `scripts/generate.ts` draws the halogens, with a test in `generate-script.test.ts`.
5. Fixed: Panel.05 is in step 3 and says the key shows the Elements on the Grid.
6. Fixed: Board.02 is in the Scope and step 3.
7. Fixed: the halogens are of class `halogen`, and `style.css` is in step 3 (b).
8. Fixed: 0020 is marked partly superseded by 0036.
9. Fixed: the schema changes in step 1 (a), as spec, and its cases go in `puzzles.test.ts`.
10. Fixed: `room` and `solve` take any `ElementSymbol`.
11. Fixed: `PUZZLE_SYMBOLS` and the solver call in `puzzles.test.ts` are in step 1. The test of the halogens' order is said to have nothing to check until step 4.
12. Fixed: `layout.spec.ts` and the Glucose and Serine screenshots are in step 4.
13. Fixed: Board.01 says halogens can't be clicked or pulse, and the hit-area test covers them.
14. Fixed: the ARIA snapshots are no longer named.
15. Fixed: Puzzle.05 is there for the test of the table's difficulties.
16. Kept: a split would renumber the same tests and spec examples twice. The plan says so.
17. Fixed: the Design says the labels must stay apart, with Halomon's `CH3:mb`.
18. Fixed: the semicolon, the two commas and "small Atoms" are gone. The unclear sentence of 0036 is removed.
19. Fixed: 0036's first paragraph is shorter. Its Why for the field of its own is that the 30 Puzzles' data doesn't change.
20. Fixed: `puzzles.ts`'s top comment and `architecture.md`'s label of `elements.ts` are in the plan.
