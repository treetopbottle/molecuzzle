# Review of step 1 of plan 15: Halogens on their Atoms

Commits reviewed: `74b3c9f` (test: halogens are bonded to their Atoms from the start, step 1 (a)) and `480d423` (feat: halogens are bonded to their Atoms from the start, step 1 (b)). The plan is `docs/plans/15-halogens-on-atoms/README.md`, with its review in `review-plan.md`.

What I verified:
- **The new tests fail at `74b3c9f`.** I ran them in a detached `git worktree`, with the main checkout's `node_modules` symlinked in.
  - `npm test`: 3 tests fail, 322 pass. All three fail for the reason the step expects:
    - `draw.test.ts` (Halothane): the drawing is `C··CH`, where `CF₃····CHBrCl` is expected.
    - `game.test.ts` (Puzzle.07 Halothane): `a.halogens` is undefined.
    - `solver.test.ts` (Halothane): it gets `[]`, where `[[1]]` is expected.
  - `npm run typecheck` fails with the expected errors: there is no `halogens` on `Atom` and no 5-item tuple.
  - The schema test in `puzzles.test.ts` passes at (a). The plan expects this, because the schema is spec and changes in (a) (outcome 9 of the plan review). The alphabetical-order test has nothing to check until step 4, as the plan says.
- **The checks pass at `480d423`.** I ran them in a second worktree:
  - `npm run typecheck` is clean.
  - `npm test`: 325 passed.
  - `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e`: 46 passed.
- **The screenshot tests did not run.** Podman works, but the run failed in the worktree with `Cannot find package '@playwright/test'`. The script mounts only `$PWD` into the container, so the symlinked `node_modules` is not there. I didn't run it in the main checkout, as I was asked not to touch its files. Step 1 changes no file in `src/ui/` or `style.css`, so the pixels can't have changed.
- **Each rule id of the step has a test.**
  - Puzzle.07: `game.test.ts`, `solver.test.ts` and `draw.test.ts`, plus the schema cases in `puzzles.test.ts`.
  - Valence.01: `remaining` is `[1, 1]` in the Halothane game test.
  - Puzzle.01's formula bullet: `atomCount` counts the halogens.
  - The schema: valid `["Br","Cl"]`. Invalid `F` as Element, `[]`, `["I","I","I","I"]` and `["H"]`.
- **The code follows the Design, with one exception.** `api.ts` (`GridSymbol`, `Halogen`, the Puzzle's tuple union, `Atom.halogens`), `room` in `elements.ts`, `game.ts`, `solver.ts`, the top comment of `puzzles.ts` and `architecture.md` are all as the Design says. The exception is the generator, in finding 1.
- I removed both worktrees afterwards. The main working tree is untouched and clean.

## Findings

1. **should fix**: `src/puzzle/generate.ts:18` and `:42`, against `docs/spec/puzzle.md:136-140` and `docs/plans/15-halogens-on-atoms/README.md:119` (step 1 (b)). This is the known deviation. `onGrid` makes the generator refuse every label whose Element has a valence of 1, so F, Cl, Br and I as well as H. The plan says that "`generate.ts` only uses `room`" in this step.
   - **The change itself is sound.** Step 1 (a) already narrowed the schema to C, N, O and S. Puzzle.07 already says that no Element with a valence of 1 is on the Grid. At `74b3c9f`, `node scripts/generate.ts "Cl-CH3"` prints `atoms: [["C",0,0,3],["Cl",0,1,0]]`, which the new schema rejects. The only other ways to make the generator's `Kind`/`Layout` type-check as `GridSymbol` are a cast or a separate type. A cast would be unsound. So refusing these labels in step 1 is a reasonable choice.
   - **The spec is behind the code.** At `480d423`, Generate.02 still lists only "an Atom whose Element is H". The code does more than the spec says, and no test covers it. I checked that `Cl-CH3`, `F-OH` and `CH3-I` all now stop with "can't read …".
   - **It affects step 2.** Step 2 (a)'s new example `"Cl-CH3"` → "can't read Cl-CH3" will already pass at its tests commit. So will `"CCl4-CH3"`, which has passed since before this plan, because the label pattern can't read `Cl4`. It passes for the wrong reason until step 2 (b). Step 2's review would flag both under "the new tests fail at the tests commit".
   - **Fix:** note the deviation in the plan's step 1 (b) and step 2 (a), and say there which of step 2's tests already pass at (a) and why. Alternatively, move the Generate.02 bullet into step 1's spec now. Either way, fix the stale comment in finding 2.

2. **should fix**: `src/puzzle/generate.ts:25`. The doc comment of `findLayout` says that a Bond that "names an Element the game doesn't have or H … throws". After this commit it also throws for F, Cl, Br and I. Line 10's `Kind` comment ("its Element and its hydrogens") also leaves out the new `halogens` field. In this step that field is always `[]`.

3. **note**: `docs/spec/puzzle.md:11`. Puzzle.01's bullet reads "has the Atoms of its formula and no more, counting the hydrogens and halogens of its Atoms". The plan's step 1 (a) gave "its Atoms with their hydrogens and halogens are those of its formula". The meaning is the same, but the text differs from the plan. It also says "Atoms" twice and puts the key condition after a comma.

4. **note**: `docs/spec/puzzle.md:117`. The example line "Then the C at 1,1 has 3 fluorines, the C at 1,2 has 1 hydrogen, 1 bromine and 1 chlorine, and each needs 1" has one list inside another, with three commas. CONTRIBUTING.md allows more than one comma only in a list of short items. It would read better split in two: "Then the C at 1,1 has 3 fluorines and the C at 1,2 has 1 hydrogen, 1 bromine and 1 chlorine", then "And each needs 1".

5. **note**: `docs/spec/schemas/puzzle.schema.json:31`. The description "Halogens bonded to it from the start, in alphabetical order; left out if it has none" uses a semicolon. The schema is spec, and the style asks for a full stop instead.

6. **note**: comment style in the new code.
   - `src/puzzle/elements.ts:21-22`: "Left out, it has none of them." is vague. A clearer version is "If h or halogens is left out, the Atom has none."
   - `src/puzzle/solver.ts:10`: "An Atom's h, its hydrogens, is 0 if left out, and its halogens are none." has three commas and puts the result before the condition.
   - `src/puzzle/api.ts:16`: "[symbol, row, column, hydrogens], with their halogens after them if they have any, in reading order" has two commas.
   - `src/puzzle/api.ts:34`: "its symbol, row, column, hydrogens and halogens, in alphabetical order" reads as if all the fields are in alphabetical order. Only the halogens are.

7. **note**: `tests/unit/draw.test.ts:29`, `tests/unit/puzzle/game.test.ts:84` and `tests/unit/puzzle/puzzles.test.ts:98`. The made-up Halothane Puzzle is written out three times, with the same fields. Steps 2 and 3 will use it again in `board.test.ts` and `generate.test.ts`. It could live in `tests/helpers/` so that the copies can't drift apart.

## Outcome

1. Fixed in `840fcdd`: Generate.02's first bullet and the example `"Cl-CH3"` moved into step 1, with tests. The plan says so in steps 1 and 2.
2. Fixed in `840fcdd`: the comments of `findLayout` and `Kind`. The comment of `atom` was fixed later, in `883af96`.
3. Fixed in `840fcdd`, and reworded again in `883af96` and the commit of this Outcome.
4. Fixed in `840fcdd`: the line is split in two.
5. Fixed in `840fcdd`: a full stop.
6. Fixed in `840fcdd`: the four comments are rewritten.
7. Fixed in `840fcdd`: `HALOTHANE` in `tests/helpers/puzzles.ts`.
